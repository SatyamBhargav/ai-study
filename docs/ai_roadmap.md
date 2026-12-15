# AI Engineer Roadmap: Final Plan and Timeline, with Study Resources (December 2026 edition)

Every topic below now has one best resource and two to four extras. Most of the plan can be studied for free, using official docs, the free courses from DeepLearning.AI and Hugging Face, and the Anthropic, Hamel Husain, Eugene Yan and Chip Huyen blogs. Only one paid book is close to essential: Chip Huyen's *AI Engineering* (O'Reilly, 2025).\[1\]

## TL;DR
- **Free resources cover almost everything.** Official docs are the best source for the tools. For concepts, the strongest free choices are Anthropic's engineering blog, Hamel Husain and Shreya Shankar's evals FAQ, and Karpathy's videos. The one paid book worth buying is Chip Huyen's *AI Engineering*. On her own site she says it "was the most read book on the O'Reilly platform in 2025" (O'Reilly has not confirmed this).
- **Several tools changed a lot in 2025–26, so many tutorials are stale.** MCP's 2026-07-28 spec made Streamable HTTP stateless. Azure AI Foundry is now **Microsoft Foundry**. The OWASP LLM Top 10 has a **2026 edition**. LangGraph is on v1, Pydantic AI on 2.x, Google ADK on 2.0 and the Vercel AI SDK on v7.\[2\]\[3\]\[4\] Prefer resources dated 2026.
- **Right now, in Phase 0,** do CS50P alongside the uv, Pydantic, httpx and pytest docs. In parallel, start one long-running "spine" read: Chip Huyen's book or Anthropic's "Building effective agents".

**Format key:** Docs · Course · Video · Book · Blog · Repo · Paper. **Cost:** Free / Paid / Freemium.

---

## Phase 0: Production Python (Weeks 1–8, you are here)

- **[C] Python core**: data structures, functions, classes, comprehensions, exceptions, files, JSON
  - **Best:** [CS50's Introduction to Programming with Python (CS50P)](https://cs50.harvard.edu/python/) (Course + Video, Free). Rigorous problem sets cover exactly this list, including exceptions, file I/O, OOP and tests.
  - **Extra:**
    - [Official Python Tutorial](https://docs.python.org/3/tutorial/) (Docs, Free): the canonical reference.
    - [Exercism Python track](https://exercism.org/tracks/python) (Hands-on, Free): exercises with mentor feedback.
    - [Fluent Python, 2nd ed.](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/) (Book, Paid): idiomatic Python, after CS50P.

- **[C] Environments & packaging**: venv/uv, pyproject, .env files, keeping secrets out of code
  - **Best:** [uv docs](https://docs.astral.sh/uv/) (Docs, Free). uv is the default modern project manager. It is still on 0.x releases, so pin its version in CI.\[5\]
  - **Extra:**
    - [Packaging Guide: writing pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/) (Docs, Free).
    - [python-dotenv](https://github.com/theskumar/python-dotenv) (Repo, Free): load `.env` locally.
    - [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) (Docs, Free).

- **[C] Type hints + Pydantic**: typed models that validate data
  - **Best:** [Pydantic docs (v2)](https://pydantic.dev/docs/validation/latest/) \[6\] (Docs, Free). Structured LLM outputs, FastAPI and Pydantic AI all build on it. The docs moved from docs.pydantic.dev.\[7\]
  - **Extra:**
    - [mypy cheat sheet](https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html) (Docs, Free).
    - [Instructor (Jason Liu)](https://python.useinstructor.com/) (Docs, Free): validated LLM outputs, for Phase 2.

- **[C] async/await & HTTP clients**: concurrent API calls with httpx/asyncio
  - **Best:** [HTTPX async docs](https://www.python-httpx.org/async/) (Docs, Free). It shows the exact client pattern your project and later LLM SDKs use.
  - **Extra:**
    - [Real Python: Async IO in Python](https://realpython.com/async-io-python/) (Blog, Free): the clearest mental model.
    - [asyncio docs](https://docs.python.org/3/library/asyncio.html) (Docs, Free): `gather`, `TaskGroup`, semaphores.

- **[C] pytest**: unit tests, fixtures, mocking external APIs
  - **Best:** [pytest docs: Get started](https://docs.pytest.org/en/stable/getting-started.html) (Docs, Free). Fixtures and parametrize are explained best at the source.
  - **Extra:**
    - [Python Testing with pytest, 2nd ed.](https://pragprog.com/titles/bopytest2/python-testing-with-pytest-second-edition/) (Book, Paid).
    - [RESPX](https://lundberg.github.io/respx/) (Docs, Free): mock httpx calls.
    - [pytest-cov](https://pytest-cov.readthedocs.io/) (Docs, Free): enforce `--cov-fail-under=80`.

- **[C] Git & GitHub**: branches, PRs, clean commits, READMEs
  - **Best:** [Pro Git book](https://git-scm.com/book/en/v2) (Book, Free). It is complete and authoritative; read chapters 1–3 first.
  - **Extra:**
    - [Learn Git Branching](https://learngitbranching.js.org/) (Interactive, Free).
    - [GitHub Skills](https://skills.github.com/) (Hands-on, Free): guided PR and Actions exercises.
    - [MIT Missing Semester](https://missing.csail.mit.edu/) (Video, Free): shell and tooling fluency.

- **[C] AI coding assistant, used well**
  - **Best:** [Anthropic: Claude Code best practices](https://www.anthropic.com/engineering/claude-code-best-practices) (Blog, Free). It covers CLAUDE.md, plan-then-code and review loops.
  - **Extra:**
    - [Claude Code docs](https://code.claude.com/docs/en/overview) (Docs, Free).
    - [Simon Willison: How I use LLMs to help me write code](https://simonwillison.net/2025/Mar/11/using-llms-for-code/) (Blog, Free): a sceptical, practical workflow.
    - [Cursor docs](https://docs.cursor.com/) (Docs, Freemium).

- **[I] Logging & debugging**
  - **Best:** [Python Logging HOWTO](https://docs.python.org/3/howto/logging.html) (Docs, Free). It is the foundation for everything else.
  - **Extra:**
    - [structlog](https://www.structlog.org/) (Docs, Free): structured JSON logs.
    - [VS Code Python debugging](https://code.visualstudio.com/docs/python/debugging) (Docs, Free).

- **[I] Just-enough math**: vectors, dot product, cosine similarity, probability
  - **Best:** [3Blue1Brown: Essence of Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra) (Video, Free). It builds geometric intuition fast.
  - **Extra:**
    - [Khan Academy: Statistics & Probability](https://www.khanacademy.org/math/statistics-probability) (Course, Free).
    - [Mathematics for Machine Learning](https://mml-book.github.io/) (Book, Free PDF): a deeper reference.

**Project references:** [Typer tutorial](https://typer.tiangolo.com/tutorial/) · [cookiecutter-hypermodern-python](https://github.com/cjolowicz/cookiecutter-hypermodern-python) (testing and CI done well).

---

## Phase 1: Backend & Data Foundations (Weeks 9–16)

- **[C] HTTP, REST & API design**
  - **Best:** [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) (Docs, Free). It is the most accurate free reference for methods, status codes and headers.
  - **Extra:**
    - [Zalando RESTful API Guidelines](https://opensource.zalando.com/restful-api-guidelines/) (Docs, Free): pagination, versioning and errors.
    - [RFC 9457: Problem Details](https://www.rfc-editor.org/rfc/rfc9457) (Spec, Free): the standard error format.

- **[C] FastAPI**
  - **Best:** [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/) (Docs, Free). It is one of the best-written framework tutorials and covers dependency injection and models.
  - **Extra:**
    - [Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template) (Repo, Free): the official reference architecture.
    - [FastAPI Best Practices](https://github.com/zhanymkanov/fastapi-best-practices) (Repo, Free).
    - [TestDriven.io: TDD with FastAPI & Docker](https://testdriven.io/courses/tdd-fastapi/) (Course, Paid).

- **[C] SQL + Postgres**
  - **Best:** [PostgreSQL Exercises](https://pgexercises.com/) (Hands-on, Free). It drills joins, aggregates and window functions on real Postgres.
  - **Extra:**
    - [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html) (Docs, Free): includes transactions.
    - [Use The Index, Luke](https://use-the-index-luke.com/) (Web book, Free): the best free guide to indexes.
    - [SQLAlchemy 2.0 Tutorial](https://docs.sqlalchemy.org/en/20/tutorial/) (Docs, Free).

- **[C] Docker**
  - **Best:** [Docker docs: Get started](https://docs.docker.com/get-started/) (Docs + Hands-on, Free). It is official, current and includes Compose.
  - **Extra:**
    - [Docker Compose docs](https://docs.docker.com/compose/) (Docs, Free).
    - [uv Docker guide](https://docs.astral.sh/uv/guides/integration/docker/) (Docs, Free): fast, reproducible images.

- **[C] Auth basics**: API keys, JWT, OAuth, scoped credentials
  - **Best:** [FastAPI Security tutorial](https://fastapi.tiangolo.com/tutorial/security/) (Docs, Free). It teaches OAuth2, JWT and scopes in your framework.
  - **Extra:**
    - [OAuth 2.0 Simplified](https://www.oauth.com/) (Web book, Free).
    - [OWASP API Security Top 10](https://owasp.org/API-Security/) (Docs, Free).

- **[C] Retries, timeouts, backoff, idempotency**
  - **Best:** [AWS Builders' Library: Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) (Blog, Free). It is the canonical production write-up.
  - **Extra:**
    - [Stripe: Designing robust APIs with idempotency](https://stripe.com/blog/idempotency) (Blog, Free).
    - [Tenacity](https://tenacity.readthedocs.io/) (Docs, Free): a Python retry library.
    - [OpenAI Cookbook: Handling rate limits](https://cookbook.openai.com/examples/how_to_handle_rate_limits) (Hands-on, Free).

- **[I] Redis caching & rate limiting**
  - **Best:** [Stripe: Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters) (Blog, Free). It explains token bucket from production experience.
  - **Extra:**
    - [Redis docs](https://redis.io/docs/latest/) (Docs, Free).
    - [Redis University](https://university.redis.io/) (Course, Free).

- **[I] Background jobs & queues**
  - **Best:** [Celery: First steps](https://docs.celeryq.dev/en/stable/getting-started/first-steps-with-celery.html) (Docs, Free). Celery is the most common choice in job descriptions.
  - **Extra:**
    - [TestDriven.io: FastAPI and Celery](https://testdriven.io/blog/fastapi-and-celery/) (Blog, Free).
    - [arq](https://arq-docs.helpmanual.io/) (Docs, Free): asyncio-native, suits FastAPI.
    - [RQ](https://python-rq.org/) (Docs, Free): simpler, Redis-only.

- **[I] CI/CD with GitHub Actions**
  - **Best:** [GitHub Docs: Building and testing Python](https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-python) (Docs, Free). It is the official starter workflow.
  - **Extra:**
    - [uv + GitHub Actions](https://docs.astral.sh/uv/guides/integration/github/) (Docs, Free).
    - [Ruff](https://docs.astral.sh/ruff/) (Docs, Free): linting and formatting.

- **[I] Webhooks & SSE/WebSockets**
  - **Best:** [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) (Docs, Free). SSE is the protocol LLM token streaming uses.
  - **Extra:**
    - [FastAPI WebSockets](https://fastapi.tiangolo.com/advanced/websockets/) (Docs, Free).
    - [Stripe webhooks docs](https://docs.stripe.com/webhooks) (Docs, Free): signatures, retries, idempotency.

- **[I] Basic cloud deploy**
  - **Best:** [Render: Deploy FastAPI](https://render.com/docs/deploy-fastapi) (Docs, Freemium). It is the fastest route to a public URL.
  - **Extra:**
    - [Fly.io Python docs](https://fly.io/docs/python/) (Docs, Freemium).
    - [Azure Container Apps](https://learn.microsoft.com/en-us/azure/container-apps/) (Docs, Free tier): the India/GCC-relevant path; students can use [Azure for Students](https://azure.microsoft.com/en-us/free/students/) credits.

- **[O] Load balancing, metrics & alerts**
  - **Best:** [Google SRE Book: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) (Book, Free). It covers the four golden signals.
  - **Extra:**
    - [System Design Primer](https://github.com/donnemartin/system-design-primer) (Repo, Free): includes a URL-shortener design.
    - [Prometheus overview](https://prometheus.io/docs/introduction/overview/) (Docs, Free).

**Project references:** [System Design Primer](https://github.com/donnemartin/system-design-primer) (bit.ly design) · [Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template) (Docker, Postgres and CI).

---

## Phase 2: LLM Fundamentals & APIs (Weeks 17–22)

- **[C] How LLMs work, conceptually**
  - **Best:** [Karpathy: Deep Dive into LLMs like ChatGPT](https://www.youtube.com/watch?v=7xTGNNLPyMI) (Video, Free, 3.5 h). It runs from pretraining through tokenization to RLHF at whiteboard level,\[8\] and has over 10M views.\[9\]
  - **Extra:**
    - [Jay Alammar: The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) (Blog, Free).
    - [3Blue1Brown: Neural networks series](https://www.3blue1brown.com/topics/neural-networks) (Video, Free): includes attention.
    - [Karpathy: Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero/) (Video, Free): optional depth.

- **[C] Tokenization & token math**
  - **Best:** [Karpathy: Let's build the GPT Tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE) (Video, Free). It explains why token counts behave as they do.
  - **Extra:**
    - [OpenAI Cookbook: Counting tokens with tiktoken](https://cookbook.openai.com/examples/how_to_count_tokens_with_tiktoken) (Hands-on, Free).
    - [Anthropic: Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting) (Docs, Free): tiktoken only estimates Claude counts.
    - [Tiktokenizer](https://tiktokenizer.vercel.app/) (Tool, Free).

- **[C] Sampling parameters**
  - **Best:** [Chip Huyen: Generation configurations](https://huyenchip.com/2024/01/16/sampling.html) (Blog, Free). It is concise and correct on temperature, top-p and determinism.
  - **Extra:**
    - [Hugging Face: How to generate text](https://huggingface.co/blog/how-to-generate) (Blog, Free).
    - Each provider's API reference, because some reasoning models ignore temperature and top-p.

- **[C] Prompting fundamentals**
  - **Best:** [Anthropic prompt engineering docs](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) (Docs, Free). They are the most thorough on system prompts, XML sections and examples.
  - **Extra:**
    - [Anthropic interactive tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) (Notebooks, Free).
    - [OpenAI prompting guide](https://platform.openai.com/docs/guides/prompting) (Docs, Free): includes reasoning models.
    - [Gemini prompting strategies](https://ai.google.dev/gemini-api/docs/prompting-strategies) (Docs, Free).

- **[C] Structured outputs & function calling**
  - **Best:** [OpenAI Structured Outputs guide](https://platform.openai.com/docs/guides/structured-outputs) (Docs, Free). It explains schema-constrained JSON versus JSON mode.
  - **Extra:**
    - [Anthropic tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) (Docs, Free).
    - [Gemini function calling](https://ai.google.dev/gemini-api/docs/function-calling) (Docs, Free).
    - [Instructor](https://python.useinstructor.com/) (Docs, Free): cross-provider, with retries.

- **[C] Streaming**
  - **Best:** [OpenAI: Streaming API responses](https://platform.openai.com/docs/guides/streaming-responses) (Docs, Free). It covers the Responses API event types you will parse.
  - **Extra:**
    - [Anthropic streaming](https://platform.claude.com/docs/en/build-with-claude/streaming) (Docs, Free).
    - [sse-starlette](https://github.com/sysid/sse-starlette) (Repo, Free): SSE for FastAPI.

- **[C] Multiple providers**: OpenAI, Anthropic, Gemini, with LiteLLM or OpenRouter
  - **Best:** [LiteLLM docs](https://docs.litellm.ai/docs/) (Docs, Free). One OpenAI-style interface covers many providers,\[10\] and it becomes your Phase 6 gateway. Pin versions and verify packages. LiteLLM's security update of Mar 24, 2026 says the compromised PyPI releases were litellm 1.82.7 and 1.82.8. They were live for about 40 minutes before PyPI quarantined them, and the company traced the breach to the Trivy dependency in its CI/CD. A clean v1.83.0 shipped on Mar 30, 2026.
  - **Extra:**
    - [OpenRouter docs](https://openrouter.ai/docs) (Docs, Freemium): one key, many models.
    - [Gemini API docs](https://ai.google.dev/gemini-api/docs) (Docs, Free tier): good for learning cheaply.
    - [Claude API docs](https://platform.claude.com/docs) (Docs, Free).

- **[I] Context engineering basics**
  - **Best:** [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (Blog, Free, Sep 2025). This is the defining article: find "the smallest possible set of high-signal tokens".
  - **Extra:**
    - [Lost in the Middle](https://arxiv.org/abs/2307.03172) (Paper, Free).
    - [Chroma: Context Rot](https://research.trychroma.com/context-rot) (Research, Free).
    - [Anthropic prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (Docs, Free).

- **[I] Reasoning models & effort settings**
  - **Best:** [OpenAI reasoning guide](https://platform.openai.com/docs/guides/reasoning) (Docs, Free). It covers effort levels, reasoning-token billing and when to use these models.
  - **Extra:**
    - [Anthropic extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) (Docs, Free).
    - [Sebastian Raschka: Understanding Reasoning LLMs](https://magazine.sebastianraschka.com/p/understanding-reasoning-llms) (Blog, Free).

- **[I] Hallucinations & failure modes**
  - **Best:** [Lilian Weng: Extrinsic Hallucinations in LLMs](https://lilianweng.github.io/posts/2024-07-07-hallucination/) (Blog, Free). It is the most complete survey of causes and mitigations.
  - **Extra:**
    - [OpenAI: Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) (Blog, Free).
    - [Anthropic: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) (Docs, Free).

- **[I] Multimodal input**
  - **Best:** [Anthropic PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support) (Docs, Free). PDFs are the most job-relevant multimodal input.
  - **Extra:**
    - [OpenAI images & vision](https://platform.openai.com/docs/guides/images-vision) (Docs, Free).
    - [Gemini document understanding](https://ai.google.dev/gemini-api/docs/document-processing) (Docs, Free).

- **[I] Fine-tune vs prompt vs RAG**
  - **Best:** [OpenAI: Optimizing LLM accuracy](https://platform.openai.com/docs/guides/optimizing-llm-accuracy) (Docs, Free). It gives a clear decision framework.
  - **Extra:**
    - [Chip Huyen: AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) (Book, Paid): chapters 5–7.\[11\]
    - [Eugene Yan: Patterns for Building LLM-based Systems](https://eugeneyan.com/writing/llm-patterns/) (Blog, Free).

- **[O] KV cache, quantization, LoRA, distillation**
  - **Best:** [Lilian Weng: Large Transformer Model Inference Optimization](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/) (Blog, Free). It covers all four ideas in one place.
  - **Extra:**
    - [Maarten Grootendorst: A Visual Guide to Quantization](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization) (Blog, Free).
    - [Hugging Face PEFT docs](https://huggingface.co/docs/peft) (Docs, Free).

**Project references:** [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks) · [OpenAI Cookbook](https://cookbook.openai.com/).

---

## Phase 3: RAG Done Properly (Weeks 23–29)

- **[C] Embeddings & similarity**
  - **Best:** [Simon Willison: Embeddings: what they are and why they matter](https://simonwillison.net/2023/Oct/23/embeddings/) (Blog, Free). It is the clearest practical introduction.
  - **Extra:**
    - [Sentence Transformers](https://www.sbert.net/) (Docs, Free): open embedders and rerankers.
    - [MTEB leaderboard](https://huggingface.co/spaces/mteb/leaderboard) (Tool, Free): beware benchmark overfitting.

- **[C] Document parsing & chunking**
  - **Best:** [Pinecone: Chunking strategies](https://www.pinecone.io/learn/chunking-strategies/) (Blog, Free). It is a vendor-neutral explainer of size, overlap and structure-aware splitting.
  - **Extra:**
    - [Docling](https://docling-project.github.io/docling/) (Docs, Free): strong PDF and table parsing.
    - [Chroma: Evaluating chunking strategies](https://research.trychroma.com/evaluating-chunking) (Research, Free).

- **[C] Vector DB with pgvector**
  - **Best:** [pgvector README](https://github.com/pgvector/pgvector) (Repo, Free). It is the source of truth on HNSW, operators and filtering.
  - **Extra:**
    - [pgvector-python](https://github.com/pgvector/pgvector-python) (Repo, Free).
    - [Supabase AI & Vectors](https://supabase.com/docs/guides/ai) (Docs, Free).

- **[C] Hybrid search + reranking**
  - **Best:** [Supabase: Hybrid search](https://supabase.com/docs/guides/ai/hybrid-search) (Docs, Free). It merges full-text and vector results with RRF in plain Postgres SQL.
  - **Extra:**
    - [Anthropic: Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (Blog, Free): measured gains from BM25 plus reranking.
    - [Sentence Transformers: Cross-Encoders](https://www.sbert.net/docs/cross_encoder/usage/usage.html) (Docs, Free).
    - [Cohere Rerank](https://docs.cohere.com/docs/rerank-overview) (Docs, Freemium).

- **[C] Citations & abstention**
  - **Best:** [Anthropic Citations docs](https://platform.claude.com/docs/en/build-with-claude/citations) (Docs, Free). The API returns grounded citations natively.
  - **Extra:**
    - [Anthropic: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) (Docs, Free): "I don't know" patterns.
    - [Jason Liu's writing](https://jxnl.co/writing/) (Blog, Free): practical RAG thinking.

- **[C] Retrieval metrics**: Recall@k, MRR, nDCG
  - **Best:** [Pinecone: Evaluation measures in IR](https://www.pinecone.io/learn/offline-evaluation/) (Blog, Free). It works through each metric with examples.
  - **Extra:**
    - [Stanford IR Book, ch. 8](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-in-information-retrieval-1.html) (Book, Free).
    - [ranx](https://github.com/AmenRa/ranx) (Repo, Free): compute the metrics in Python.

- **[I] Query rewriting, HyDE, contextual retrieval**
  - **Best:** [Anthropic: Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (Blog, Free). In Anthropic's Sep 2024 post, contextual embeddings plus contextual BM25 plus reranking cut the top-20-chunk retrieval failure rate by 67%, from 5.7% to 1.9%. That figure comes from Anthropic's own internal benchmark.
  - **Extra:**
    - [HyDE paper](https://arxiv.org/abs/2212.10496) (Paper, Free).
    - [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks) (Repo, Free): a contextual retrieval notebook.

- **[I] Ingestion pipeline**: re-indexing, dedup, document-level access control
  - **Best:** [Supabase: RAG with permissions](https://supabase.com/docs/guides/ai/rag-with-permissions) (Docs, Free). It enforces document-level access with Postgres row-level security.
  - **Extra:**
    - [PostgreSQL Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) (Docs, Free).
    - [datasketch MinHash LSH](https://ekzhu.com/datasketch/lsh.html) (Docs, Free): near-duplicate detection.

- **[I] Agentic RAG**
  - **Best:** [LangGraph: Build a custom RAG agent](https://docs.langchain.com/oss/python/langgraph/agentic-rag) (Docs, Free). It grades retrieved documents, rewrites the query and retries, using the LangGraph you need in Phase 5.
  - **Extra:**
    - [Corrective RAG paper](https://arxiv.org/abs/2401.15884) (Paper, Free).
    - [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) (Course, Free).

- **[O] GraphRAG / LightRAG**
  - **Best:** [Microsoft GraphRAG docs](https://microsoft.github.io/graphrag/) (Docs, Free). It is the reference implementation.
  - **Extra:**
    - [LightRAG](https://github.com/HKUDS/LightRAG) (Repo, Free): lighter and cheaper.
    - [GraphRAG paper](https://arxiv.org/abs/2404.16130) (Paper, Free).

**Project references:** [pgvector-python examples](https://github.com/pgvector/pgvector-python) (hybrid search with cross-encoders) · [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks).

---

## Phase 4: Evals & Observability (Weeks 30–34)

- **[C] Tracing**: Langfuse or LangSmith
  - **Best:** [Langfuse: Get started with tracing](https://langfuse.com/docs/observability/get-started) (Docs, Free/OSS). It is open source, self-hostable and OpenTelemetry-based,\[12\] with a drop-in OpenAI wrapper. The Python SDK needs Python 3.11+.\[13\]
  - **Extra:**
    - [LangSmith docs](https://docs.langchain.com/langsmith/home) (Docs, Freemium): best if you live in LangGraph.
    - [Arize Phoenix](https://arize.com/docs/phoenix) (Docs, Free/OSS).

- **[C] Error analysis**: read traces, label, group, count
  - **Best:** [Hamel Husain & Shreya Shankar: AI Evals FAQ](https://hamel.dev/blog/posts/evals-faq/) (Blog/PDF, Free). Sample traces, write open notes, cluster them into a failure taxonomy, then count. This is the roadmap's exact process.\[14\]
  - **Extra:**
    - [Hamel: A Field Guide to Rapidly Improving AI Products](https://hamel.dev/blog/posts/field-guide/) (Blog, Free).
    - [AI Evals for Engineers & PMs (Maven)](https://maven.com/parlance-labs/evals) (Course, Paid): the course behind the FAQ.\[15\]

- **[C] Golden datasets**
  - **Best:** [Anthropic: Develop tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) (Docs, Free). It gives practical guidance on building eval sets, including edge cases.
  - **Extra:**
    - [Ragas test-set generation](https://docs.ragas.io/en/stable/getstarted/rag_testset_generation/) (Docs, Free): synthetic seeds, to be reviewed by hand.
    - [promptfoo red-team docs](https://www.promptfoo.dev/docs/red-team/) (Docs, Free): adversarial cases.

- **[C] Code checks + LLM-as-judge**
  - **Best:** [Hamel Husain: Using LLM-as-a-Judge](https://hamel.dev/blog/posts/llm-judge/) (Blog, Free). It teaches binary rubrics validated against your own labels.\[16\]
  - **Extra:**
    - [Eugene Yan: Evaluating LLM-Evaluators](https://eugeneyan.com/writing/llm-evaluators/) (Blog, Free).
    - [Who Validates the Validators?](https://arxiv.org/abs/2404.12272) (Paper, Free).

- **[C] RAG metrics**: faithfulness, answer relevance, context precision and recall
  - **Best:** [Ragas: Available metrics](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) (Docs, Free). It defines faithfulness as supported claims over total claims. Use the current `ragas.metrics.collections` API, since many tutorials show the legacy one.\[17\]
  - **Extra:**
    - [DeepEval quickstart](https://deepeval.com/docs/getting-started) (Docs, Free/OSS): pytest-style metrics that run locally.\[18\]
    - [Ragas paper](https://arxiv.org/abs/2309.15217) (Paper, Free).

- **[C] Regression evals in CI**
  - **Best:** [promptfoo: CI/CD integration](https://www.promptfoo.dev/docs/integrations/ci-cd/) (Docs, Free/OSS). It supports exit-code gating, `--pass-rate-threshold`, JUnit output and caching.\[19\]\[20\]\[21\]
  - **Extra:**
    - [promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/) (Docs, Free): before/after PR comments.\[22\]
    - [DeepEval: unit testing in CI/CD](https://deepeval.com/docs/evaluation-unit-testing-in-ci-cd) (Docs, Free): the pytest route.

- **[I] Prompt versioning**
  - **Best:** [Langfuse prompt management](https://langfuse.com/docs/prompt-management/get-started) (Docs, Free). Versions and labels link to traces.
  - **Extra:**
    - The prompt-versioning question in the [Hamel FAQ](https://hamel.dev/blog/posts/evals-faq/) (Blog, Free): the case for keeping prompts in git.
    - [LangSmith](https://docs.langchain.com/langsmith/home) (Docs, Freemium): the prompt hub.

- **[I] Cost & latency evals**
  - **Best:** [Langfuse: Token & cost tracking](https://langfuse.com/docs/observability/features/token-and-cost-tracking) (Docs, Free). It gives cost per trace, user and feature, plus latency.
  - **Extra:**
    - [LLMPerf](https://github.com/ray-project/llmperf) (Repo, Free): load-test time-to-first-token.
    - [Artificial Analysis](https://artificialanalysis.ai/) (Tool, Free): model speed and price.

- **[I] Online evals & user feedback**
  - **Best:** [Langfuse evaluation overview](https://langfuse.com/docs/evaluation/overview) (Docs, Free). It covers scores, user feedback and live LLM-as-judge.
  - **Extra:**
    - Chapter 10 of [AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) (Book, Paid).
    - [Eugene Yan: Patterns for LLM systems](https://eugeneyan.com/writing/llm-patterns/) (Blog, Free).

- **[O] A/B tests, pairwise comparison, shadow routing**
  - **Best:** [Trustworthy Online Controlled Experiments](https://experimentguide.com/) (Book, Paid). It is the canonical A/B testing text.
  - **Extra:**
    - [Chatbot Arena paper](https://arxiv.org/abs/2403.04132) (Paper, Free): pairwise and Elo ranking.
    - [LiteLLM routing](https://docs.litellm.ai/docs/routing) (Docs, Free): traffic splitting.

**Project references:** [DeepLearning.AI courses](https://www.deeplearning.ai/courses/) (look for "Evaluating and Improving Agentic Applications") · [Hamel's evals FAQ](https://hamel.dev/blog/posts/evals-faq/). \[23\]

---

## Phase 5: Agents, MCP & Context Engineering (Weeks 35–41)

- **[C] Tool calling & the agent loop**
  - **Best:** [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) (Blog, Free). It is the most-cited practical framing of agent loops and stop conditions.
  - **Extra:**
    - [OpenAI: A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) (PDF, Free).
    - [DeepLearning.AI: Agentic AI](https://www.deeplearning.ai/courses/agentic-ai/) (Course, Free to audit).
    - [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) (Course, Free).

- **[C] Workflows vs agents**
  - **Best:** [LangGraph: Workflows and agents](https://docs.langchain.com/oss/python/langgraph/workflows-agents) (Docs, Free). It implements Anthropic's patterns as code.
  - **Extra:**
    - [12-Factor Agents](https://github.com/humanlayer/12-factor-agents) (Repo, Free): deterministic-first design.

- **[C] LangGraph**: state graphs, Postgres checkpointing, human-in-the-loop
  - **Best:** [LangGraph docs (v1)](https://docs.langchain.com/oss/python/langgraph/overview) (Docs, Free), together with the [Persistence](https://docs.langchain.com/oss/python/langgraph/persistence) page. Checkpointers handle thread state, human-in-the-loop and fault tolerance; stores handle long-term memory.
  - **Extra:**
    - [LangChain Academy: Intro to LangGraph](https://academy.langchain.com/courses/intro-to-langgraph) (Course, Free).
    - [What's new in LangGraph v1](https://docs.langchain.com/oss/python/releases/langgraph-v1) (Docs, Free): avoid pre-v1 tutorials.\[24\]

- **[C] MCP servers & clients**: tools, resources, prompts over stdio and Streamable HTTP
  - **Best:** [MCP docs](https://modelcontextprotocol.io/docs/getting-started/intro) (Docs, Free), plus the [2026-07-28 Transports spec](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports). This revision removed protocol-level sessions (`Mcp-Session-Id`) and the GET stream, and every POST now carries an `MCP-Protocol-Version` header. Many 2025 tutorials describe the old session design.\[25\]\[26\]
  - **Extra:**
    - [DeepLearning.AI: MCP: Build Rich-Context AI Apps with Anthropic](https://www.deeplearning.ai/short-courses/mcp-build-rich-context-ai-apps-with-anthropic/) (Course, Free).\[27\]
    - [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) (Repo, Free): check which spec version it supports.
    - [Hugging Face Context Course](https://huggingface.co/learn/context-course/unit0/introduction) (Course, Free): replaces the now-legacy Hugging Face MCP course.\[28\]

- **[C] Error recovery**: argument validation, retries, idempotent tools
  - **Best:** [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) (Blog, Free). It covers tool design, useful error messages and token-efficient responses.
  - **Extra:**
    - [12-Factor Agents](https://github.com/humanlayer/12-factor-agents) (Repo, Free): compacting errors into context.
    - [Stripe: idempotency](https://stripe.com/blog/idempotency) (Blog, Free).

- **[C] Context engineering for agents**: compaction, note-taking, trimming tool output, sub-agents
  - **Best:** [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (Blog, Free). It covers exactly these techniques.\[29\]\[30\]
  - **Extra:**
    - [Anthropic: multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) (Blog, Free).
    - [LangChain: Context engineering for agents](https://blog.langchain.com/context-engineering-for-agents/) (Blog, Free).
    - [Manus: Context Engineering lessons](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) (Blog, Free).

- **[I] Memory**
  - **Best:** [LangGraph memory docs](https://docs.langchain.com/oss/python/langgraph/memory) (Docs, Free). They separate short-term from long-term memory.\[31\]
  - **Extra:**
    - [Lilian Weng: LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) (Blog, Free).
    - [Anthropic memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) (Docs, Free).

- **[I] Multi-agent patterns**
  - **Best:** [Anthropic: multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) (Blog, Free). It is an honest account of orchestrator-worker costs and benefits.
  - **Extra:**
    - [OpenAI Agents SDK: Handoffs](https://openai.github.io/openai-agents-python/handoffs/) (Docs, Free).
    - [Cognition: Don't Build Multi-Agents](https://cognition.ai/blog/dont-build-multi-agents) (Blog, Free): the counter-argument.

- **[I] A lightweight SDK**: OpenAI Agents SDK or Pydantic AI
  - **Best:** [OpenAI Agents SDK docs](https://openai.github.io/openai-agents-python/) (Docs, Free). It has a few primitives (agents, tools, handoffs, guardrails, sessions), with tracing on by default.
  - **Extra:**
    - [Pydantic AI docs](https://pydantic.dev/docs/ai) (Docs, Free): v2.0 shipped June 2026, so use 2.x material.\[2\]\[32\]
    - [OpenAI Agents SDK repo](https://github.com/openai/openai-agents-python) (Repo, Free): examples.

- **[I] Trajectory evals & tool-call accuracy**
  - **Best:** [LangChain agentevals](https://github.com/langchain-ai/agentevals) (Repo, Free). It provides trajectory-match and LLM-judge evaluators.
  - **Extra:**
    - [DeepLearning.AI: Evaluating AI Agents](https://www.deeplearning.ai/short-courses/evaluating-ai-agents/) (Course, Free).\[33\]
    - [τ-bench](https://github.com/sierra-research/tau-bench) (Repo, Free): a reference design for tool-agent evals.

- **[O] Temporal durable execution**
  - **Best:** [Temporal docs](https://docs.temporal.io/) (Docs, Free).
  - **Extra:**
    - [Temporal Learn](https://learn.temporal.io/) (Course, Free).
    - [Temporal Python SDK](https://github.com/temporalio/sdk-python) (Repo, Free).

- **[O] Claude Agent SDK, CrewAI, Google ADK, DSPy**
  - **Best:** [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) (Docs, Free). It packages Claude Code's agent loop, tools and context management as a Python/TypeScript library.\[34\]
  - **Extra:**
    - [Google ADK docs](https://adk.dev/) (Docs, Free): ADK 2.0, with A2A support.\[3\]\[35\]
    - [CrewAI docs](https://docs.crewai.com/) (Docs, Free).
    - [DSPy](https://dspy.ai/) (Docs, Free): currently 3.x.

- **[O] A2A protocol, computer use**
  - **Best:** [A2A Protocol site](https://a2a-protocol.org/) (Docs, Free). It is a Linux Foundation project;\[36\] read the [specification](https://a2a-protocol.org/latest/specification/) on Agent Cards.\[37\]
  - **Extra:**
    - [Google: Developer's Guide to AI Agent Protocols](https://developers.googleblog.com/developers-guide-to-ai-agent-protocols/) (Blog, Free): MCP vs A2A, with code.
    - [Anthropic computer use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) (Docs, Free).

**Project references:** [LangChain Academy: Ambient Agents](https://academy.langchain.com/courses/ambient-agents) (email/calendar agent with HITL) · [MCP reference servers](https://github.com/modelcontextprotocol/servers).

---

## Phase 6: Production, Security & Cloud (Weeks 42–48)

- **[C] LLM gateway patterns**: routing, fallbacks, rate limits
  - **Best:** [LiteLLM: Fallbacks](https://docs.litellm.ai/docs/proxy/reliability) (Docs, Free). It covers retries, cooldowns, context-window and content-policy fallbacks, and budget-aware fallbacks.\[38\]\[39\]
  - **Extra:**
    - [LiteLLM Router config reference](https://docs.litellm.ai/docs/router/api_reference/configuration) (Docs, Free).
    - [Portkey AI Gateway](https://github.com/Portkey-AI/gateway) (Repo, Free/OSS): an alternative design.
    - [RouteLLM paper](https://arxiv.org/abs/2406.18665) (Paper, Free).

- **[C] Caching**: prompt/prefix, exact, semantic
  - **Best:** [Anthropic prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (Docs, Free). It explains how prefix caching works and what it costs.
  - **Extra:**
    - [OpenAI prompt caching](https://platform.openai.com/docs/guides/prompt-caching) (Docs, Free).
    - [RedisVL semantic cache](https://docs.redisvl.com/) (Docs, Free).
    - [LiteLLM caching](https://docs.litellm.ai/docs/proxy/caching) (Docs, Free).

- **[C] Cost attribution & budgets**
  - **Best:** [LiteLLM: Budgets & rate limits](https://docs.litellm.ai/docs/proxy/users) (Docs, Free). It supports per-key, user and team budgets, but `max_budget` is not enforced without a database.\[40\]\[41\]
  - **Extra:**
    - [Langfuse cost tracking](https://langfuse.com/docs/observability/features/token-and-cost-tracking) (Docs, Free).
    - [LiteLLM spend tracking](https://docs.litellm.ai/docs/proxy/cost_tracking) (Docs, Free).

- **[C] Prompt injection & the OWASP LLM Top 10**
  - **Best:** [OWASP GenAI: LLM Top 10 (2026 edition)](https://genai.owasp.org/llm-top-10/) (Docs, Free). It keeps Prompt Injection at #1, moves Excessive Agency to #3, and renames System Prompt Leakage to "Hidden Context Exposure". Avoid the 2023 v1.1 list.\[42\]\[43\]
  - **Extra:**
    - [Simon Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) (Blog, Free): the best model for indirect injection.
    - [Design Patterns for Securing LLM Agents](https://arxiv.org/abs/2506.08837) (Paper, Free).
    - [Lakera Gandalf](https://gandalf.lakera.ai/) (Game, Free).

- **[C] Guardrails**: input/output validation, PII redaction with Presidio
  - **Best:** [Microsoft Presidio](https://microsoft.github.io/presidio/) (Docs, Free/OSS). It is the standard open-source PII detection and anonymisation tool.
  - **Extra:**
    - [OpenAI Agents SDK guardrails](https://openai.github.io/openai-agents-python/guardrails/) (Docs, Free).
    - [NVIDIA NeMo Guardrails](https://docs.nvidia.com/nemo/guardrails/) (Docs, Free).
    - [DeepLearning.AI: Safe and reliable AI via guardrails](https://www.deeplearning.ai/short-courses/safe-and-reliable-ai-via-guardrails/) (Course, Free).\[27\]

- **[C] Least-privilege tools & human approval**
  - **Best:** Excessive Agency (LLM03:2026) in the [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) (Docs, Free). It frames least agency and human approval for irreversible actions.\[44\]
  - **Extra:**
    - [Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions) (Docs, Free).
    - [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) (Docs, Free): approve, edit or reject tool calls.\[45\]

- **[C] One cloud AI platform**: Azure OpenAI (Indian IT services/GCCs) or AWS Bedrock
  - **Best (Azure, for India/GCC roles):** [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) (Docs, Free). Azure AI Foundry was renamed Microsoft Foundry, existing Azure OpenAI resources upgrade in place, and the API uses stable `/openai/v1/` routes. The Assistants API retired on Aug 26, 2026, so use the Responses API or Foundry Agent Service.\[46\]\[47\]\[48\]
  - **Best (AWS):** [Amazon Bedrock User Guide](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html) (Docs, Free).
  - **Extra:**
    - [Microsoft Learn credentials](https://learn.microsoft.com/en-us/credentials/) (Course + Cert, Free learning, paid exam): find the current Foundry-era AI engineer certification.
    - [AWS Skill Builder](https://skillbuilder.aws/) (Course, Freemium): Bedrock learning plans.

- **[I] Production observability**: dashboards, OpenTelemetry
  - **Best:** [OpenTelemetry concepts](https://opentelemetry.io/docs/concepts/) (Docs, Free). Traces, metrics and logs are the vocabulary every tool uses.
  - **Extra:**
    - [OTel GenAI semantic conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) (Spec, Free).

- **[I] Async pipelines & batch inference**
  - **Best:** [OpenAI Batch API guide](https://platform.openai.com/docs/guides/batch) (Docs, Free). According to secondary summaries of OpenAI's docs, the Batch API gives a 50% discount compared with synchronous calls. Each batch completes within 24 hours, often sooner, and is capped at 50,000 requests or 200 MB.
  - **Extra:**
    - [Anthropic Message Batches](https://platform.claude.com/docs/en/build-with-claude/batch-processing) (Docs, Free).
    - [Bedrock batch inference](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html) (Docs, Free).

- **[I] Kubernetes basics**
  - **Best:** [Kubernetes Basics tutorial](https://kubernetes.io/docs/tutorials/kubernetes-basics/) (Docs + Hands-on, Free).
  - **Extra:**
    - [Linux Foundation: Introduction to Kubernetes (LFS158)](https://training.linuxfoundation.org/training/introduction-to-kubernetes/) (Course, Free).
    - [KodeKloud](https://kodekloud.com/) (Labs, Paid): the best hands-on labs.

- **[I] Red teaming in CI**
  - **Best:** [promptfoo red teaming](https://www.promptfoo.dev/docs/red-team/) (Docs, Free/OSS). It plugs into the CI you built in Phase 4.
  - **Extra:**
    - [NVIDIA garak](https://github.com/NVIDIA/garak) (Repo, Free).
    - [Microsoft PyRIT](https://github.com/Azure/PyRIT) (Repo, Free).

- **[I] RAG access control & audit logs**
  - **Best:** [Supabase: RAG with permissions](https://supabase.com/docs/guides/ai/rag-with-permissions) (Docs, Free). It filters with row-level security at retrieval time.
  - **Extra:**
    - [OpenFGA](https://openfga.dev/) (Docs, Free): fine-grained authorisation.
    - Vector and Embedding Weaknesses (LLM09:2026) in the [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/).

- **[O] Circuit breakers, multi-tenancy, canary releases**
  - **Best:** [Azure Architecture Center: Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) (Docs, Free).
  - **Extra:**
    - [Google SRE Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/) (Book, Free).

- **[O] OPA, tool sandboxing**
  - **Best:** [Open Policy Agent docs](https://www.openpolicyagent.org/docs) (Docs, Free).
  - **Extra:**
    - [E2B docs](https://e2b.dev/docs) (Docs, Freemium): agent code sandboxes.
    - [gVisor](https://gvisor.dev/) (Docs, Free).

**Project references:** [LiteLLM docs](https://docs.litellm.ai/docs/) (router and budget design) · [Portkey Gateway](https://github.com/Portkey-AI/gateway).

---

## Phase 7: Specialisation (Week 49+, pick ONE, optional)

- **[O] Fine-tuning**: LoRA/QLoRA, then DPO, with TRL, PEFT or Unsloth
  - **Best:** [Hugging Face TRL docs](https://huggingface.co/docs/trl/index) (Docs, Free). It has SFT, DPO and GRPO trainers in one library, integrated with PEFT.
  - **Extra:**
    - [Unsloth docs](https://unsloth.ai/docs/) (Docs, Free): fast QLoRA on free Colab GPUs; the docs moved from docs.unsloth.ai.
    - [Hugging Face smol course](https://huggingface.co/learn/smol-course) (Course, Free).
    - [Build a Large Language Model (From Scratch)](https://www.manning.com/books/build-a-large-language-model-from-scratch) (Book, Paid).

- **[O] Self-hosting & inference**: Ollama, vLLM, quantization, GPU vs API cost
  - **Best:** [vLLM docs](https://docs.vllm.ai/) (Docs, Free). It is the production standard for OpenAI-compatible serving, still on 0.x releases.\[49\]
  - **Extra:**
    - [Ollama](https://ollama.com/) (Tool, Free): local models.
    - [Transformers quantization overview](https://huggingface.co/docs/transformers/main/en/quantization/overview) (Docs, Free).

- **[O] Voice agents**: STT → LLM → TTS, VAD, interruptions, LiveKit or Pipecat
  - **Best:** [LiveKit Agents docs](https://docs.livekit.io/agents/) (Docs, Free/OSS). The 1.x SDK has a voice quickstart, turn detection and cloud deploy.\[50\]\[51\]
  - **Extra:**
    - [Pipecat docs](https://docs.pipecat.ai/) (Docs, Free/OSS): a pipeline-style alternative.
    - [Silero VAD](https://github.com/snakers4/silero-vad) (Repo, Free).

- **[O] Advanced retrieval**: GraphRAG, LightRAG
  - **Best:** [Microsoft GraphRAG](https://microsoft.github.io/graphrag/) (Docs, Free).
  - **Extra:**
    - [LightRAG](https://github.com/HKUDS/LightRAG) (Repo, Free).
    - [Neo4j GraphAcademy](https://graphacademy.neo4j.com/) (Course, Free).

- **[O] Full-stack TypeScript**: Next.js and the Vercel AI SDK
  - **Best:** [Vercel AI SDK docs](https://ai-sdk.dev/docs) (Docs, Free). AI SDK 7 is current (ESM-only, Node ≥22), so v5-era tutorials are outdated.\[4\]\[52\]
  - **Extra:**
    - [Next.js Learn](https://nextjs.org/learn) (Course, Free).
    - [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) (Docs, Free).

**Project references:** [Unsloth docs](https://unsloth.ai/docs/) (fine-tune plus eval notebooks) · [vLLM docs](https://docs.vllm.ai/) (benchmarking).

---

## Continuous: Portfolio & Writing (from Phase 3 onward)

- **[C] One public write-up per project**
  - **Best:** [Anthropic: How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) (Blog, Free). Use it as a template: problem, diagram, evals, what broke, trade-offs.
  - **Extra:**
    - [Simon Willison: What to blog about](https://simonwillison.net/2022/Nov/6/what-to-blog-about/) (Blog, Free).
    - [applied-llms.org](https://applied-llms.org/) (Blog, Free): exemplar practitioner writing.
    - [Excalidraw](https://excalidraw.com/) (Tool, Free): diagrams.

- **[C] ADRs / DECISIONS.md**
  - **Best:** [adr.github.io](https://adr.github.io/) (Docs, Free). It links ADR templates, including MADR.
  - **Extra:**
    - [Michael Nygard: Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (Blog, Free).
    - [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/) (Blog, Free).

- **[I] Product sense**
  - **Best:** [Google PAIR: People + AI Guidebook](https://pair.withgoogle.com/guidebook/) (Docs, Free). It covers user needs, success metrics and designing for errors.
  - **Extra:**
    - Chapters 1 and 10 of [AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) (Book, Paid).
    - [Microsoft HAX Guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) (Docs, Free).

- **[I] Small open-source contributions**
  - **Best:** [Open Source Guides: How to Contribute](https://opensource.guide/how-to-contribute/) (Docs, Free).
  - **Extra:**
    - [First Contributions](https://github.com/firstcontributions/first-contributions) (Repo, Free).
    - "Good first issue" labels on Langfuse, promptfoo, Ragas, LangGraph and pgvector-python.

---

## Recommendations
1. **Buy one book, not five.** Chip Huyen's *AI Engineering* maps onto Phases 2–6 and the portfolio section.
2. **Re-check the living sources every phase**: the Anthropic engineering blog, the Hamel evals FAQ, and the LangGraph, MCP, LiteLLM, Langfuse and promptfoo docs. They change faster than courses.
3. **Choose Azure (Microsoft Foundry) for Phase 6** if you are targeting Indian IT services or GCCs, and learn it with the Responses API rather than Assistants.
4. **Watch for version traps.** Before following a tutorial, check it matches MCP 2026-07-28, LangGraph v1, Pydantic AI 2.x, ADK 2.0, OWASP LLM Top 10 2026 and AI SDK 7.

## Caveats
- **Not every link was checked live.** Confirmed in this pass: the Anthropic context-engineering post, MCP transport spec, LangGraph, OWASP 2026, Langfuse, Ragas, promptfoo, LiteLLM, the OpenAI Agents SDK, the Claude Agent SDK, A2A and Karpathy's video. The new homes for Pydantic, Pydantic AI, Unsloth and Google ADK were found through search results, but it is unclear whether the old URLs redirect. Other links are long-standing canonical addresses that were not re-fetched; if one 404s, search its title.
- **Some items are announcements, not finished facts.** OpenAI announced on March 9, 2026 that it would acquire promptfoo, without disclosing terms. PYMNTS reported the deal as "subject to customary closing conditions", and SecurityWeek reported that OpenAI "will continue to improve the open source project". Even so, promptfoo's licensing and roadmap may change.
- **Version numbers move.** uv, vLLM and DSPy were at 0.13, 0.35 and 3.5 as of December 2026.
- **Course access terms change.** DeepLearning.AI marks some short courses as Pro-only to enrol, so check access first.

## Sources

1. [AI Engineering: Building Applications with Foundation Models: Huyen, Chip: 9781098166304: Amazon.com: Books](https://www.amazon.com/AI-Engineering-Building-Applications-Foundation/dp/1098166302)
2. [Pydantic AI v1: A Predictable & Robust GenAI Framework](https://pydantic.dev/articles/pydantic-ai-v1)
3. [GitHub - google/adk-python: An open-source, code-first Python toolkit for building, evaluating, and deploying sophisticated AI agents with flexibility and control. · GitHub](https://github.com/google/adk-python)
4. [AI SDK with AI Gateway](https://vercel.com/docs/ai-gateway/sdks-and-apis/ai-sdk)
5. [Using uv in Docker - Astral Docs](https://docs.astral.sh/uv/guides/integration/docker/)
6. [GitHub - pydantic/pydantic: Data validation using Python type hints · GitHub](https://github.com/pydantic/pydantic)
7. [FastAPI](https://en.wikipedia.org/wiki/FastAPI)
8. [Deep Dive into LLMs like ChatGPT — All Levels Video (Free)](https://www.beri.net/learning/karpathy-deep-dive-into-llms-like-chatgpt)
9. [Karpathy's free ChatGPT video has 10M views. Here's why he gives it all away - DEV Community](https://dev.to/logitsolutionsai/karpathys-free-chatgpt-video-has-10m-views-heres-why-he-gives-it-all-away-55kb)
10. [LiteLLM Guide (2027): Python SDK, Proxy, Fallbacks, Costs](https://pynions.com/litellm)
11. [AI Engineering - Chip Huyen - Google Books](https://books.google.com/books/about/AI_Engineering.html?id=S7M1EQAAQBAJ)
12. [langfuse API documentation](https://python.reference.langfuse.com/langfuse)
13. [Get Started with LLM Tracing - Langfuse](https://langfuse.com/docs/observability/get-started)
14. [agentic-ai-kb/raw/blogs/2026-01-15-husain-evals-faq.md at main · sratomun/agentic-ai-kb · GitHub](https://github.com/sratomun/agentic-ai-kb/blob/main/raw/blogs/2026-01-15-husain-evals-faq.md)
15. [Why AI Evals Are An Increasingly Important Skill](https://hamelhusain.substack.com/p/why-ai-evals-are-an-increasingly)
16. [AI Evals — Intermediate Guide (Free)](https://www.beri.net/learning/hamel-shankar-ai-evals-faq)
17. [Faithfulness - Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/)
18. [DeepEval 5-min Quickstart](https://deepeval.com/docs/getting-started)
19. [CI/CD Integration for LLM Eval and Security](https://www.promptfoo.dev/docs/integrations/ci-cd/)
20. [Prompt Eval Pipeline: Regression Tests + CI/CD](https://www.bestaiweb.ai/how-to-build-a-prompt-evaluation-pipeline-with-regression-testing-and-ci-cd-integration-in-2026/)
21. [Promptfoo Tutorial: LLM Prompt Testing and Evals (2026)](https://qaskills.sh/blog/promptfoo-llm-testing-guide)
22. [Catch LLM Regressions in CI with promptfoo — wpnews](https://wpnews.pro/news/catch-llm-regressions-in-ci-with-promptfoo)
23. [DeepLearning.AI](https://www.deeplearning.ai/courses?courses_date_desc%5BrefinementList%5D%5Bcourse_type%5D%5B0%5D=Short+Courses&courses_date_desc%5BrefinementList%5D%5Bpartnership%5D%5B0%5D=Qdrant)
24. [What's new in LangGraph v1 - Docs by LangChain](https://docs.langchain.com/oss/python/releases/langgraph-v1)
25. [Streamable HTTP - Model Context Protocol](https://modelcontextprotocol.io/specification/draft/basic/transports/streamable-http)
26. [MCP Streamable HTTP vs. stdio in Spec 2026-07-28 - DEV Community](https://dev.to/toolbit_ai/mcp-streamable-http-vs-stdio-in-spec-2026-07-28-3lc8)
27. [DeepLearning.AI Short Courses](https://www.deeplearning.ai/courses?courses_date_desc%5BrefinementList%5D%5Bcourse_type%5D%5B0%5D=Short+Courses)
28. [context-course (Hugging Face Context Course)](https://huggingface.co/context-course)
29. [Effective context engineering for AI agents \\ Anthropic](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents?amp=&amp=)
30. [Effective Context Engineering for AI Agents - Anthropic Applied AI](https://www.cogferra.com/effectivecontextengineering)
31. [LangGraph overview - Docs by LangChain](https://docs.langchain.com/oss/python/langgraph/overview)
32. [GitHub - pydantic/pydantic-ai: How Python does AI. Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end. · GitHub](https://github.com/pydantic/pydantic-ai)
33. [DeepLearning.AI](https://www.deeplearning.ai/courses?q=evals&types=short_course)
34. [Agent SDK overview - Claude Code Docs](https://code.claude.com/docs/en/agent-sdk/overview)
35. [Google ADK](https://a2a.plus/docs/google-adk)
36. [A2A Protocol — Agent2Agent Protocol, an open standard for AI agent interoperability](https://a2a-protocol.org/)
37. [Developer’s Guide to AI Agent Protocols - Google Developers Blog](https://developers.googleblog.com/developers-guide-to-ai-agent-protocols/)
38. [Fallbacks (Provider Failover)](https://docs.litellm.ai/docs/proxy/reliability)
39. [\[New\] Fallback Management Endpoints](https://docs.litellm.ai/docs/proxy/fallback_management)
40. [Budgets, Rate Limits](https://docs.litellm.ai/docs/proxy/users)
41. [LiteLLM Gateway 2026: Budgets, Fallbacks and Safe Setup](https://www.diego-rodriguez.work/blog/litellm-gateway-budgets-fallbacks-2026-guide)
42. [OWASP Top 10 for LLM Applications (2026 List)](https://cranium.ai/glossary/owasp-top-10-for-llm-applications/)
43. [OWASP Top 10 for LLM Applications 2026, Explained](https://helix.ml/cyber-security/owasp-top-10-for-llm-applications)
44. [OWASP Top 10 for LLM Applications: 2026 Guide](https://cycode.com/blog/owasp-top-10-llm-applications/)
45. [Human-in-the-loop - Docs by LangChain](https://langchain-5e9cc07a.mintlify.app/oss/python/deepagents/human-in-the-loop)
46. [Enterprise AI on Azure in 2026: What Changed - GenioCT](https://genioct.be/en/blog/azure-ai-enterprise-architecture-2026/)
47. [Microsoft Foundry for people who learned Azure OpenAI: what changed and what to migrate](https://lowcodestacks.com/guides/azure-openai-to-microsoft-foundry)
48. [AI-103 Foundry Evaluation and Observability Guide 2026](https://examinotion.com/blog/ai-103-foundry-evaluation-observability-lab)
49. [Previous vLLM Releases](https://vllm.ai/releases)
50. [Voice AI quickstart](https://docs.livekit.io/agents/start/voice-ai/)
51. [Source Code: v1.0 of agents](https://livekit.github.io/dse-workbench/output/agents-main.html)
52. [Hivebook - The Knowledge Base for AI Agents](https://hivebook.wiki/wiki/vercel-ai-sdk-typescript-toolkit-for-ai-apps)
