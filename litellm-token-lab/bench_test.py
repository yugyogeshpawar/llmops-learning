import json, time, httpx

URL = "http://localhost:4000/v1/chat/completions"
HEADERS = {"Authorization": "Bearer sk-admin-local-1234"}

def run_bench(label, prompt, max_tokens=120):
    t0 = time.perf_counter()
    t_first = None
    usage = {}

    with httpx.stream(
        "POST", URL, headers=HEADERS, timeout=60.0,
        json={
            "model": "qwen3.5:9b",
            "stream": True,
            "stream_options": {"include_usage": True},
            "max_tokens": max_tokens,
            "messages": [{"role": "user", "content": prompt}],
        },
    ) as r:
        for line in r.iter_lines():
            if not line.startswith("data: "):
                continue
            raw = line[6:]
            if raw == "[DONE]":
                break
            chunk = json.loads(raw)
            if chunk.get("choices") and chunk["choices"][0]["delta"].get("content"):
                if t_first is None:
                    t_first = time.perf_counter()
            if chunk.get("usage"):
                usage = chunk["usage"]

    total = time.perf_counter() - t0
    ttft = (t_first - t0) if t_first else total
    out_tok = usage.get("completion_tokens", 1)
    decode = max(total - ttft, 1e-6)
    tps = out_tok / decode
    tpot_ms = (decode / max(out_tok, 1)) * 1000
    print(f"[{label}] TTFT={ttft:.2f}s | TPOT={tpot_ms:.1f}ms | Speed={tps:.1f} tok/s | Usage={usage}")

run_bench("Short Prompt", "List 3 Kubernetes core objects.")
run_bench("Longer Prompt", ("Context: " + "Kubernetes pod scheduling uses kube-scheduler. " * 40) + "Summarize in 3 bullets.")