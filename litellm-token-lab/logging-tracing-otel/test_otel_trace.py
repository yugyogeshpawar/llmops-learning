import json, os, time, urllib.request
from opentelemetry import propagate, trace
from opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor

LITELLM_URL = os.getenv("LITELLM_URL", "http://localhost:4001")
LITELLM_API_KEY = os.getenv("LITELLM_MASTER_KEY", "sk-1234-master-key")
OTEL_ENDPOINT = os.getenv("OTEL_EXPORTER_OTLP_TRACES_ENDPOINT", "http://localhost:4318/v1/traces")
MODEL_NAME = os.getenv("LITELLM_MODEL", "qwen3.5-9b")

provider = TracerProvider(resource=Resource.create({"service.name": "genai-test-client"}))
provider.add_span_processor(BatchSpanProcessor(OTLPSpanExporter(endpoint=OTEL_ENDPOINT)))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("genai-test-client")


def stream_chat(headers: dict[str, str], parent_tracer: trace.Tracer) -> dict:
    payload = json.dumps({
        "model": MODEL_NAME,
        "max_tokens": 512,
        "stream": True,
        "stream_options": {"include_usage": True},
        "messages": [{"role": "user", "content": "Explain OpenTelemetry GenAI spans in one short sentence."}],
    }).encode("utf-8")
    req = urllib.request.Request(f"{LITELLM_URL}/v1/chat/completions", data=payload, headers=headers, method="POST")

    t_start = time.perf_counter()
    ttft_span = parent_tracer.start_span("llm.ttft (prefill + first token)")
    decode_span = None
    t_first_token = None
    chunks_text = []
    usage = {}
    cost_raw = None

    with urllib.request.urlopen(req, timeout=120) as resp:
        cost_raw = resp.headers.get("x-litellm-response-cost")
        for raw_line in resp:
            line = raw_line.decode("utf-8", errors="replace").strip()
            if not line.startswith("data: "):
                continue
            data_str = line[6:]
            if data_str == "[DONE]":
                break
            event = json.loads(data_str)
            if event.get("usage"):
                usage = event["usage"]
            choices = event.get("choices") or []
            if not choices:
                continue
            delta = choices[0].get("delta") or {}
            piece = delta.get("content") or delta.get("reasoning_content") or ""
            if piece and t_first_token is None:
                t_first_token = time.perf_counter()
                ttft_ms = round((t_first_token - t_start) * 1000, 2)
                ttft_span.set_attribute("llm.ttft_ms", ttft_ms)
                ttft_span.end()
                decode_span = parent_tracer.start_span("llm.decode (token generation)")
            if piece:
                chunks_text.append(piece)

    if t_first_token is None:
        ttft_span.end()
        t_first_token = time.perf_counter()
    if decode_span is not None:
        decode_ms = round((time.perf_counter() - t_first_token) * 1000, 2)
        decode_span.set_attribute("llm.decode_ms", decode_ms)
        decode_span.end()
    else:
        decode_ms = 0.0

    total_ms = round((time.perf_counter() - t_start) * 1000, 2)
    ttft_ms = round((t_first_token - t_start) * 1000, 2)
    return {
        "reply": "".join(chunks_text).strip(),
        "usage": usage,
        "cost_raw": cost_raw,
        "ttft_ms": ttft_ms,
        "decode_ms": decode_ms,
        "total_ms": total_ms,
    }


try:
    with tracer.start_as_current_span("POST /chat") as root_span:
        root_span.set_attribute("http.route", "/chat")
        trace_id = format(root_span.get_span_context().trace_id, "032x")

        headers = {"Authorization": f"Bearer {LITELLM_API_KEY}", "Content-Type": "application/json"}
        propagate.inject(headers)

        with tracer.start_as_current_span("gen_ai.chat") as llm_span:
            res = stream_chat(headers, tracer)
            usage = res["usage"]
            prompt_tokens = usage.get("prompt_tokens", 0)
            completion_tokens = usage.get("completion_tokens", 0)

            llm_span.set_attribute("gen_ai.system", "litellm")
            llm_span.set_attribute("gen_ai.request.model", MODEL_NAME)
            llm_span.set_attribute("gen_ai.usage.input_tokens", prompt_tokens)
            llm_span.set_attribute("gen_ai.usage.output_tokens", completion_tokens)
            llm_span.set_attribute("llm.ttft_ms", res["ttft_ms"])
            llm_span.set_attribute("llm.decode_ms", res["decode_ms"])
            llm_span.set_attribute("llm.latency_ms", res["total_ms"])
            if res["cost_raw"] is not None:
                llm_span.set_attribute("llm.cost_usd", float(res["cost_raw"]))

            assert res["reply"], "Expected non-empty reply from LiteLLM"
            print(f"Test Passed! Trace ID: {trace_id}")
            print(f"  TTFT (prefill):    {res['ttft_ms']} ms")
            print(f"  Decode (tokens):   {res['decode_ms']} ms")
            print(f"  Total latency:     {res['total_ms']} ms")
            print(f"  Tokens (in/out):   {prompt_tokens} / {completion_tokens}")
            print(f"  Jaeger Trace URL:  http://localhost:16686/trace/{trace_id}")
finally:
    provider.force_flush()
    provider.shutdown()
