# AI Platform & LLMOps Learning Workspace

> **Handoff & Progress Summary:** Use this file to resume in any new chat session with full context on what we built, our teaching/UI standards, and what comes next.

---

## 1. Learner Profile & Goal
* **Background:** 5+ years DevOps Engineer (experienced with **Python, Docker, Kubernetes, CI/CD**, and **basic RAG**).
* **Target Role:** **AI Platform / LLMOps Engineer** (production gateways, observability, evals, GPU Kubernetes, guardrails, and inference serving).
* **Local Environment:** macOS, Docker Desktop, local **Ollama** (for free local LLM testing), `gh` CLI installed (not using GitHub right now).

---

## 2. Agreed Teaching & Tutorial Standards
Follow these rules in every session:
1. **Check Baseline First:** Before teaching any new topic, ask what the learner already understands, calibrate to that level, and build from there.
2. **Pace & Tone:** Go slowly, **one concept at a time**, using simple, beginner-friendly language—no walls of text or jargon dumps.
3. **W3Schools-Style Tutorial Format:**
   * **Theme:** Classic **W3Schools light theme** by default (`#ffffff` background, `#e7e9eb` sidebar/cards, `#04AA6D` green accents/buttons, `#fff4a3` yellow note boxes; dark mode toggle available).
   * **Structure:** Left sidebar with short, numbered lessons + **Previous / Next** buttons.
   * **Hands-On Elements:** Interactive simulators/calculators, SVG architecture/scaling diagrams, **Copy** buttons on every code block, **Expected Output** notes, and **Common Issues & Quick Fixes**.
   * **Progress Sync:** Every tutorial has a **Mark Completed** button synced via `localStorage` (`llmops_roadmap_progress_v1`) with `index.html`.
4. **Local-First Workflow:** Always edit and preview **locally first** (`python3 -m http.server 8080`). Deploy to **Vercel** only when the user explicitly confirms.

---

## 3. Workspace Files & Deployment Status

| File | Purpose | Status |
| :--- | :--- | :--- |
| `index.html` | Main 6-module AI Platform & LLMOps roadmap UI | Updated locally (W3Schools light theme) |
| `styles.css` | Shared W3Schools light theme + dark mode toggle | Updated locally |
| `app.js` | Module data, search/filter, `localStorage` progress | Updated locally |
| `vercel.json` | Static Vercel config (`cleanUrls: true`) | Ready |
| `tutorials/m1-t1-tokens-and-context.html` | 6-lesson W3Schools tutorial for Module 1, Topic 1 | Updated locally (not yet pushed to Vercel) |
| `tutorials/m1-t2-streaming-sse.html` | 6-lesson W3Schools tutorial for Module 1, Topic 2 | Created locally (not yet pushed to Vercel) |
| `tutorials/m1-t3-structured-json-tools.html` | 6-lesson W3Schools tutorial for Module 1, Topic 3 | Created locally (not yet pushed to Vercel) |
| `tutorials/m1-t4-latency-finops-math.html` | 6-lesson W3Schools tutorial for Module 1, Topic 4 | Created locally (not yet pushed to Vercel) |
| `tutorials/m2-t1-unified-gateway-api.html` | 7-lesson W3Schools tutorial for Module 2, Topic 1 | Created locally (not yet pushed to Vercel) |
| `tutorials/m2-t2-virtual-keys-budgets.html` | 6-lesson W3Schools tutorial for Module 2, Topic 2 | Created locally (not yet pushed to Vercel) |
| `tutorials/m2-t3-rate-limiting-redis.html` | 6-lesson W3Schools tutorial for Module 2, Topic 3 | Created locally (not yet pushed to Vercel) |
| `tutorials/m2-t4-fallback-routing-circuit-breakers.html` | 6-lesson W3Schools tutorial for Module 2, Topic 4 | Created locally (not yet pushed to Vercel) |
| `tutorials/m2-t5-prompt-vs-semantic-caching.html` | 6-lesson W3Schools tutorial for Module 2, Topic 5 | Created locally (not yet pushed to Vercel) |
| `tutorials/m3-t1-otel-genai-spans.html` | 6-lesson W3Schools tutorial for Module 3, Topic 1 | Created locally (not yet pushed to Vercel) |
| `tutorials/m3-t2-langfuse-self-hosting.html` | 6-lesson W3Schools tutorial for Module 3, Topic 2 | Created locally (not yet pushed to Vercel) |
| `tutorials/m3-t3-eval-engineering.html` | 6-lesson W3Schools tutorial for Module 3, Topic 3 | Created locally (not yet pushed to Vercel) |
| `tutorials/m3-t4-cicd-eval-gates.html` | 6-lesson W3Schools tutorial for Module 3, Topic 4 | Created locally (not yet pushed to Vercel) |
| `README.md` | This handoff & progress documentation | Updated locally |

* **Vercel Project:** `llmops-roadmap` (`https://llmops-roadmap.vercel.app`)
  * *Status:* Live on production (`dpl_kSD35XE8MtDPvzPN6vw95Lhu9YYQ`), including Module 1 (`m1-t1` through `m1-t4`), W3Schools light theme, and all interactive calculators/simulators.
* **Local Preview Command:**
  ```bash
  python3 -m http.server 8080
  # Open http://localhost:8080/
  ```

---

## 4. Where We Are Right Now

### Completed
* **6-Module Roadmap** created and structured:
  1. LLM Mechanics for Platform Engineers
  2. AI Gateway, Routing & FinOps
  3. Observability, Tracing & CI/CD Evals
  4. Self-Hosted Inference & GPU Kubernetes
  5. Security, Guardrails & Production RAG / Agents
  6. Fine-Tuning & Model Lifecycle (MLOps Bridge)
* **Module 1, Topic 1 (`m1-t1`): Tokens, Tokenization & Context Window Limits**
  * Discussed and completed: **Tokens & Tokenization**, **Send/Receive Cost Math**, **Context Window** (`System + RAG + History + Output <= Limit`), **Sliding Window**, **Summarization**, **Token Budgeting**, and **TTFT / KV Cache** overview.
  * Built full interactive W3Schools-style tutorial (`tutorials/m1-t1-tokens-and-context.html`) including the **Local Ollama + LiteLLM + Postgres** Docker Compose lab and LiteLLM Web UI (`http://localhost:4000/ui`) spend check.

### Up Next (Resume Here)
1. **Rate Limiting (Step-by-Step):**
   * Clarify **RPM vs. TPM**, **Model-level (`config.yaml`) vs. Team Virtual Key (`/key/generate`) limits**, and **Redis** for multi-pod Kubernetes rate limiting.
2. **Module 1, Topic 2 (`m1-t2`): Streaming Responses with Server-Sent Events (SSE)**
   * Check user's baseline first, teach step-by-step, and build `tutorials/m1-t2-streaming-sse.html` linked from `app.js`.
3. **Module 1, Topics 3 & 4:** Structured JSON / Tool Calling, and Latency/FinOps Math (`TTFT`, `TPOT`, `tok/s`).
4. **Deploy to Vercel** once the user confirms local updates look good.
