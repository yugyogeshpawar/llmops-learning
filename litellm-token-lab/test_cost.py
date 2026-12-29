#!/usr/bin/env python3
"""
LiteLLM Token Costing Lab Script
1. Creates a virtual API key with a $0.05 budget.
2. Sends a chat completion request to local Ollama via LiteLLM.
3. Prints token usage, response cost, and cumulative virtual key spend.
"""
from __future__ import annotations

import json
import os
import time
import urllib.request
import urllib.error

BASE_URL = os.getenv("LITELLM_URL", "http://localhost:4001")
MASTER_KEY = os.getenv("LITELLM_MASTER_KEY", "sk-1234-master-key")


def request_json(method: str, path: str, api_key: str, payload: dict | None = None) -> tuple[dict, dict]:
    url = f"{BASE_URL}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=120) as resp:
        body = json.loads(resp.read().decode("utf-8"))
        resp_headers = {k.lower(): v for k, v in resp.headers.items()}
        return body, resp_headers


def main() -> None:
    print("1. Creating a virtual key with a $0.05 budget...")
    key_resp, _ = request_json(
        "POST",
        "/key/generate",
        MASTER_KEY,
        {
            "key_alias": f"ollama-practice-{int(time.time())}",
            "max_budget": 0.05,
            "models": ["qwen3.5-9b"],
        },
    )
    virtual_key = key_resp["key"]
    print(f"   Created virtual key: {virtual_key[:12]}...")

    print("\n2. Sending fast prompt (max_tokens=150) to qwen3.5-9b via LiteLLM...")
    chat_resp, headers = request_json(
        "POST",
        "/v1/chat/completions",
        virtual_key,
        {
            "model": "qwen3.5-9b",
            "max_tokens": 150,
            "messages": [
                {"role": "user", "content": "Explain token-based LLM pricing in one short sentence."}
            ],
        },
    )

    reply = chat_resp["choices"][0]["message"].get("content") or ""
    usage = chat_resp.get("usage", {})
    cost = headers.get("x-litellm-response-cost", "N/A")

    print(f"   Model reply: {reply.strip()}")
    print(f"   Prompt tokens:     {usage.get('prompt_tokens')}")
    print(f"   Completion tokens: {usage.get('completion_tokens')}")
    print(f"   Total tokens:      {usage.get('total_tokens')}")
    print(f"   Response cost ($): {cost}  (rate: $0.05/10K input, $0.15/10K output)")

    print("\n3. Checking virtual key spend in LiteLLM (waiting 3s for DB flush)...")
    time.sleep(3)
    info_resp, _ = request_json("GET", f"/key/info?key={virtual_key}", MASTER_KEY)
    info = info_resp.get("info", info_resp)
    print(f"   Recorded spend ($): {info.get('spend')}")
    print(f"   Max budget ($):     {info.get('max_budget')}")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as e:
        print(f"HTTP {e.code}: {e.read().decode('utf-8', errors='replace')}")
        raise SystemExit(1)
