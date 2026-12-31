import json
import os
import urllib.request

LITELLM_URL = os.getenv("LITELLM_URL", "http://localhost:4000")
LITELLM_API_KEY = os.getenv("LITELLM_MASTER_KEY", "sk-1234-master-key")
MODEL_NAME = os.getenv("LITELLM_MODEL", "local-llm")

payload = json.dumps({
    "model": MODEL_NAME,
    "messages": [
        {"role": "system", "content": "You are a concise assistant."},
        {"role": "user", "content": "Explain why local LLMs are great for privacy in two sentences."}
    ],
    "metadata": {
        "trace_name": "local-ollama-chat",
        "trace_user_id": "yogesh-local",
        "tags": ["ollama", "self-hosted-langfuse"]
    }
}).encode("utf-8")

req = urllib.request.Request(
    f"{LITELLM_URL}/v1/chat/completions",
    data=payload,
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {LITELLM_API_KEY}",
    },
    method="POST",
)

with urllib.request.urlopen(req, timeout=120) as resp:
    result = json.loads(resp.read().decode("utf-8"))
    print("Reply:", result["choices"][0]["message"]["content"])
    print("Usage:", result.get("usage"))