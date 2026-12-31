const MODULES = [
  {
    id: "mod-1",
    number: "Module 1",
    title: "LLM Mechanics for Platform Engineers",
    env: "Local CPU + API",
    why: "Understand how LLMs behave in production—tokenization, streaming, structured outputs, and latency/cost math—before operating them at scale.",
    tools: ["Python", "FastAPI", "Asyncio", "SSE", "JSON Schema"],
    topics: [
      { id: "m1-t1", label: "Tokens, tokenization, and context window limits", tutorialUrl: "tutorials/m1-t1-tokens-and-context.html" },
      { id: "m1-t2", label: "Streaming responses with Server-Sent Events (SSE)", tutorialUrl: "tutorials/m1-t2-streaming-sse.html" },
      { id: "m1-t3", label: "Structured JSON outputs & function/tool calling contracts", tutorialUrl: "tutorials/m1-t3-structured-json-tools.html" },
      { id: "m1-t4", label: "Latency & FinOps math: TTFT, TPOT, throughput (tok/s), input vs. output pricing", tutorialUrl: "tutorials/m1-t4-latency-finops-math.html" }
    ],
    milestone: {
      id: "m1-ms",
      label: "Build an async Python (FastAPI) service that streams LLM responses via SSE, enforces structured JSON output, and logs TTFT + token usage."
    }
  },
  {
    id: "mod-2",
    number: "Module 2",
    title: "AI Gateway, Routing & FinOps",
    env: "Local K8s (Kind/k3s)",
    why: "The front door of every enterprise AI platform. Maps directly to API gateway and FinOps skills.",
    tools: ["LiteLLM Proxy", "Envoy AI Gateway", "Kong AI", "Redis", "PostgreSQL", "Helm"],
    topics: [
      { id: "m2-t1", label: "Unified multi-provider API (OpenAI, Anthropic, Gemini, self-hosted vLLM)", tutorialUrl: "tutorials/m2-t1-unified-gateway-api.html" },
      { id: "m2-t2", label: "Virtual API keys, per-team budgets, and hard spend caps", tutorialUrl: "tutorials/m2-t2-virtual-keys-budgets.html" },
      { id: "m2-t3", label: "Token-based rate limiting (TPM / RPM) with Redis", tutorialUrl: "tutorials/m2-t3-rate-limiting-redis.html" },
      { id: "m2-t4", label: "Fallback routing, retries, and circuit breakers across providers", tutorialUrl: "tutorials/m2-t4-fallback-routing-circuit-breakers.html" },
      { id: "m2-t5", label: "Prompt caching vs. semantic caching for cost & latency reduction", tutorialUrl: "tutorials/m2-t5-prompt-vs-semantic-caching.html" }
    ],
    milestone: {
      id: "m2-ms",
      label: "Deploy LiteLLM + Redis + Postgres on Kubernetes via Helm with virtual keys, budget caps, semantic caching, and automatic provider failover."
    }
  },
  {
    id: "mod-3",
    number: "Module 3",
    title: "Observability, Tracing & CI/CD Evals",
    env: "Local K8s + GitHub Actions",
    why: "Monitoring and release gates for non-deterministic AI systems—preventing silent prompt or model regressions.",
    tools: ["Langfuse", "Arize Phoenix", "OpenTelemetry", "Prometheus", "Grafana", "Promptfoo", "Ragas", "GitHub Actions"],
    topics: [
      { id: "m3-t1", label: "OpenTelemetry GenAI spans: prompts, retrieved chunks, tool calls, cost", tutorialUrl: "tutorials/m3-t1-otel-genai-spans.html" },
      { id: "m3-t2", label: "Self-hosting Langfuse for trace analytics, prompt versioning, and compliance", tutorialUrl: "tutorials/m3-t2-langfuse-self-hosting.html" },
      { id: "m3-t3", label: "Eval engineering: golden datasets, faithfulness, relevance, LLM-as-a-judge", tutorialUrl: "tutorials/m3-t3-eval-engineering.html" },
      { id: "m3-t4", label: "Automated CI/CD eval gates that block regressions before deploy", tutorialUrl: "tutorials/m3-t4-cicd-eval-gates.html" }
    ],
    milestone: {
      id: "m3-ms",
      label: "Self-host Langfuse on K8s, wire LiteLLM/FastAPI traces into it, and add a GitHub Actions gate running Promptfoo or Ragas on PRs."
    }
  },
  {
    id: "mod-4",
    number: "Module 4",
    title: "Self-Hosted Inference & GPU Kubernetes",
    env: "Spot / On-Demand GPU",
    why: "Where your 5+ years of DevOps & Kubernetes experience multiplies your compensation ceiling.",
    tools: ["vLLM", "Ray Serve", "NVIDIA Triton", "NVIDIA GPU Operator", "DCGM Exporter", "Karpenter", "KEDA"],
    topics: [
      { id: "m4-t1", label: "Prefill vs. decode phases and memory-bandwidth bottlenecks" },
      { id: "m4-t2", label: "KV-cache management, PagedAttention, and continuous batching" },
      { id: "m4-t3", label: "Quantization (FP8, AWQ, GPTQ) & VRAM sizing math" },
      { id: "m4-t4", label: "GPU scheduling on K8s: NVIDIA GPU Operator, time-slicing, and MIG" },
      { id: "m4-t5", label: "Fast GPU node provisioning (Karpenter) & queue/KV-cache autoscaling (KEDA)" }
    ],
    milestone: {
      id: "m4-ms",
      label: "Deploy vLLM on a GPU node, export DCGM + vLLM metrics to Grafana, benchmark TTFT/throughput under load, and configure KEDA autoscaling."
    }
  },
  {
    id: "mod-5",
    number: "Module 5",
    title: "Security, Guardrails & Production RAG / Agents",
    env: "Local K8s + API",
    why: "Hardening AI apps for enterprise compliance, multi-tenant data isolation, and safe agent tool execution.",
    tools: ["NeMo Guardrails", "LLM Guard", "Microsoft Presidio", "Qdrant", "pgvector", "LangGraph", "MCP"],
    topics: [
      { id: "m5-t1", label: "Input/output guardrails: prompt injection, jailbreaks, and toxicity filtering" },
      { id: "m5-t2", label: "PII detection and redaction before data leaves your network (Presidio)" },
      { id: "m5-t3", label: "Production RAG: hybrid search (dense + BM25), reranking, async ingestion, ACLs" },
      { id: "m5-t4", label: "Agent runtime infra: MCP servers, sandboxed tool execution, timeouts & loop caps" }
    ],
    milestone: {
      id: "m5-ms",
      label: "Add PII masking + prompt-injection guardrails in front of your gateway, deploy Qdrant with hybrid search, and run an MCP agent traced in Langfuse."
    }
  },
  {
    id: "mod-6",
    number: "Module 6",
    title: "Fine-Tuning & Model Lifecycle (MLOps Bridge)",
    env: "Spot GPU (Optional)",
    why: "Bridges into MLOps for teams customizing open-weight models—learn after Modules 1–5 are solid.",
    tools: ["Hugging Face", "Unsloth", "Axolotl", "Ray", "MLflow", "vLLM LoRA"],
    topics: [
      { id: "m6-t1", label: "Decision framework: prompting vs. RAG vs. fine-tuning" },
      { id: "m6-t2", label: "LoRA & QLoRA mechanics and dataset curation/versioning" },
      { id: "m6-t3", label: "Containerized training jobs on K8s / Ray + MLflow model registry" },
      { id: "m6-t4", label: "Hot-loading multiple LoRA adapters dynamically in vLLM" }
    ],
    milestone: {
      id: "m6-ms",
      label: "Run a containerized QLoRA fine-tune job, register the adapter, and serve it dynamically alongside the base model in vLLM."
    }
  }
];

const STORAGE_KEY = "llmops_roadmap_progress_v1";
const THEME_KEY = "llmops_roadmap_theme_v2";

let progressState = loadProgress();
let activeFilter = "all";
let searchQuery = "";

const modulesContainer = document.getElementById("modules-container");
const overallCountEl = document.getElementById("overall-count");
const overallFillEl = document.getElementById("overall-fill");
const overallBarEl = document.getElementById("overall-progressbar");
const searchInput = document.getElementById("search-input");
const filterTabs = document.querySelectorAll(".tab");
const archNodes = document.querySelectorAll(".arch-node");
const clearFilterBtn = document.getElementById("clear-filter");
const resetBtn = document.getElementById("reset-progress");
const themeToggleBtn = document.getElementById("theme-toggle");

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent = theme === "dark" ? "W3Schools Light" : "Dark mode";
  localStorage.setItem(THEME_KEY, theme);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
}

function getAllCheckIds() {
  const ids = [];
  for (const mod of MODULES) {
    for (const t of mod.topics) ids.push(t.id);
    ids.push(mod.milestone.id);
  }
  return ids;
}

function updateOverallProgress() {
  const allIds = getAllCheckIds();
  const done = allIds.filter((id) => Boolean(progressState[id])).length;
  const pct = allIds.length ? Math.round((done / allIds.length) * 100) : 0;
  overallCountEl.textContent = `${done} / ${allIds.length} completed (${pct}%)`;
  overallFillEl.style.width = `${pct}%`;
  overallBarEl.setAttribute("aria-valuenow", String(pct));
}

function setFilter(filterId) {
  activeFilter = filterId;
  filterTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === filterId);
  });
  archNodes.forEach((node) => {
    node.classList.toggle("active", node.dataset.module === filterId);
  });
  renderModules();
}

function matchesSearch(mod, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  const haystack = [
    mod.title,
    mod.why,
    mod.env,
    ...mod.tools,
    ...mod.topics.map((t) => t.label),
    mod.milestone.label
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function renderModules() {
  const filtered = MODULES.filter((mod) => {
    const filterMatch = activeFilter === "all" || mod.id === activeFilter;
    return filterMatch && matchesSearch(mod, searchQuery);
  });

  if (filtered.length === 0) {
    modulesContainer.innerHTML = `<div class="card empty-state">No modules or tools matched "${escapeHtml(searchQuery)}". Try clearing your search or filter.</div>`;
    return;
  }

  modulesContainer.innerHTML = filtered
    .map((mod) => {
      const modIds = [...mod.topics.map((t) => t.id), mod.milestone.id];
      const modDone = modIds.filter((id) => Boolean(progressState[id])).length;

      const topicsHtml = mod.topics
        .map((t) => {
          const checked = Boolean(progressState[t.id]);
          const linkHtml = t.tutorialUrl
            ? `<a class="tutorial-link" href="${escapeHtml(t.tutorialUrl)}">Open Tutorial &rarr;</a>`
            : "";
          return `
            <div class="check-row">
              <label class="check-item ${checked ? "checked" : ""}">
                <input type="checkbox" data-check-id="${t.id}" ${checked ? "checked" : ""} />
                <span>${escapeHtml(t.label)}</span>
              </label>
              ${linkHtml}
            </div>
          `;
        })
        .join("");

      const msChecked = Boolean(progressState[mod.milestone.id]);
      const toolsHtml = mod.tools
        .map((tool) => `<span class="pill pill-tool">${escapeHtml(tool)}</span>`)
        .join("");

      return `
        <article class="module-card" id="${mod.id}">
          <div class="module-top">
            <div>
              <div class="module-meta">
                <span class="mono">${escapeHtml(mod.number)}</span>
                <span class="pill pill-cost">${escapeHtml(mod.env)}</span>
              </div>
              <h3>${escapeHtml(mod.title)}</h3>
            </div>
            <span class="mono">${modDone} / ${modIds.length}</span>
          </div>

          <p class="module-why">${escapeHtml(mod.why)}</p>

          <div class="module-columns">
            <div>
              <h4 class="subhead" style="margin-bottom: 8px;">Core Topics</h4>
              <div class="checklist">${topicsHtml}</div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <h4 class="subhead" style="margin-bottom: 8px;">Market Tools</h4>
                <div class="pill-group">${toolsHtml}</div>
              </div>

              <div class="milestone-box">
                <h4>Hands-On Milestone</h4>
                <label class="check-item ${msChecked ? "checked" : ""}">
                  <input type="checkbox" data-check-id="${mod.milestone.id}" ${msChecked ? "checked" : ""} />
                  <span>${escapeHtml(mod.milestone.label)}</span>
                </label>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

modulesContainer.addEventListener("change", (e) => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement) || !input.dataset.checkId) return;
  progressState[input.dataset.checkId] = input.checked;
  saveProgress();
  updateOverallProgress();
  renderModules();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderModules();
});

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setFilter(tab.dataset.filter));
});

archNodes.forEach((node) => {
  node.addEventListener("click", () => {
    const target = node.dataset.module;
    setFilter(activeFilter === target ? "all" : target);
  });
});

clearFilterBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  setFilter("all");
});

resetBtn.addEventListener("click", () => {
  progressState = {};
  saveProgress();
  updateOverallProgress();
  renderModules();
});

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

initTheme();
updateOverallProgress();
renderModules();
