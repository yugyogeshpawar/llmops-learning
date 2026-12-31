import time
import httpx

BASE = "http://localhost:4001"
MASTER = "sk-admin-local-1234"

# 1. Create a virtual key limited to 2 requests per minute
key_resp = httpx.post(
    f"{BASE}/key/generate",
    headers={"Authorization": f"Bearer {MASTER}"},
    json={"key_alias": f"rpm-test-py-{int(time.time())}", "rpm_limit": 2, "tpm_limit": 50000},
    timeout=15.0,
)
key_resp.raise_for_status()
vkey = key_resp.json()["key"]
print("Generated Virtual Key:", vkey)

# 2. Send 3 requests back-to-back
for i in range(1, 4):
    r = httpx.post(
        f"{BASE}/v1/chat/completions",
        headers={"Authorization": f"Bearer {vkey}"},
        json={
            "model": "my-local-llm",
            "max_tokens": 20,
            "messages": [{"role": "user", "content": "Hi"}],
        },
        timeout=60.0,
    )
    print(f"Request {i} -> HTTP {r.status_code}")
    if r.status_code == 429:
        print("Rate limited! Body:", r.text)