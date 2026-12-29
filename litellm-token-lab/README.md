# LiteLLM + Ollama Token Costing Lab

Standard enterprise-style LiteLLM Proxy setup backed by PostgreSQL and connected to your local Ollama (`qwen3.5:9b`).

## Files
- `docker-compose.yml` — Runs PostgreSQL + LiteLLM Proxy on port `4001`.
- `litellm_config.yaml` — Routes `qwen3.5-9b` to `http://host.docker.internal:11434` with simulated token rates (`$0.50 / 1M` input, `$1.50 / 1M` output).
- `.env` — Master key, salt key, and Postgres connection string.
- `test_cost.py` — Creates a virtual key with a `$0.05` budget, sends a prompt, and prints token counts & calculated cost.

## Quick Commands
```bash
# Start the stack
docker compose up -d

# Run the token cost test
python3 test_cost.py

# Open the Admin UI
# http://localhost:4001/ui (login with master key: sk-1234-master-key)
```
