# 💻 CLI Reference (`mate-sdt`)

The `mate-sdt` command-line interface provides complete lifecycle tooling for Spec-Driven Testing (SDT), Day-2 QA operations, and containerized quality gates.

---

## Global Usage

```bash
npx mate-sdt <command> [options]
```

Once installed locally or globally (`npm install -D mate-sdt` or `npm install -g mate-sdt`), you can also use the short alias `mate`:

```bash
npx mate status
```

---

## Commands

### 1. `install` (Default Command)
Launches the interactive installer to scaffold directories, templates, ready-to-run Playwright/TypeScript harness files (`playwright.config.ts`, `tsconfig.json`, `.env.example`, `.gitignore`, `.github/workflows/mate-qa.yml`), **16 core synergistic AI agent skills** (including `mate-party` Council of Experts and `mate-help`), and **7 core E2E workflows** (expandable to 20 skills and 8 workflows via `setup-ai`), with optional automatic installation of `@playwright/cli` and `@playwright/test`.

> 💡 **Smart Upgrade Detection:** If executed inside an existing M.A.T.E. project, `install` automatically recognizes the existing configuration, prompts to update skills and workflows to the latest framework version, and **guarantees 100% preservation** of your existing specs, Page Objects, and test files.

```bash
npx mate-sdt install [options]
```

**Options:**
*   `-y, --yes`: Skip interactive prompts and use defaults.
*   `--mode <standalone-qa|greenfield|brownfield|skills-only>`: Specify lifecycle mode.
*   `--ide <list>`: Comma-separated list of IDEs (`antigravity` [aliases: `antigravity-ide`, `antigravity-cli`, `agy`], `claude` [alias: `claude-code`], `cursor`, `windsurf` [alias: `cascade`], `copilot` [alias: `github-copilot`], `codex` [aliases: `openai-codex`, `universal`, `agents`], `opencode`, or `all`).
    *   *Google Antigravity Note:* Installs skills into `.agents/skills/<name>/SKILL.md` and installs all E2E workflows as first-class skills into `.agents/skills/<workflow>/SKILL.md`, enabling native slash commands (e.g., `/mate-flow-user-story`, `/mate-flow-triage`, `/mate-flow-zero-to-one`) in both Antigravity IDE and the `agy` CLI (with legacy fallback preserved in `.agent/workflows/mate/`).
    *   *OpenCode Note:* Installs Agent Skills into `.opencode/skills/<name>/SKILL.md` and slash commands into `.opencode/commands/<name>.md` (e.g., `/mate-flow-user-story`, `/mate-core`, `/mate-help`). OpenCode discovers both natively alongside the universal `AGENTS.md`, so no `opencode.json` configuration file is required. OpenCode is part of the default install targets (`--yes` without `--ide`), matching the other agents.
*   `--dir <path>`: Target directory (defaults to `.`).
*   `--container <podman|docker|none>` (or `--runtime`): Select container runner runtime for k6 performance and load testing (`podman` [recommended], `docker`, or `none` [native host]).
*   `--with-playwright-cli`: Automatically install `@playwright/cli@latest` and `@playwright/test@latest` via npm.
*   `--with-ai-evals`: Install the on-demand **AI Agent, Chatbot & RAG Quality Pack** (4 AI Skills, `/mate-flow-ai-agent`, Promptfoo, DeepEval & OTel Trace Auditor).
*   `--no-starter`: Do not copy starter Playwright/API/k6 templates or sample spec.

---

### 2. `init [target-dir]`
Quickly scaffolds the standard M.A.T.E. folders, `MATE-PROJECT-MAP.md`, `docs/TEST-STRATEGY.md`, and `specs/TEMPLATE_MATE_SPEC.md` without prompting for IDE rules.

```bash
npx mate-sdt init
```

---

### 2b. `setup-playwright [target-dir]` (Alias: `playwright`)
Installs `@playwright/cli@latest`, `@playwright/test@latest`, `@types/node@latest`, and `typescript@latest` into the target project and configures `.gitignore` with `.playwright-cli/`, `playwright/.auth/`, and `*.auth-state.json`.

```bash
npx mate-sdt setup-playwright
```

---

### 2bb. `setup-ai [target-dir]` (Aliases: `setup-ai-evals`, `ai`)
Installs the on-demand **M.A.T.E. AI Agent, Chatbot & RAG Quality Pack**:
*   4 Synergistic AI Skills (`mate-ai-dataset`, `mate-ai-evals`, `mate-ai-redteam`, `mate-ai-observability`)
*   1 E2E AI Workflow (`/mate-flow-ai-agent`)
*   Starter configurations for **Promptfoo** (`tests/ai-evals/promptfoo/promptfooconfig.yaml`), **Promptfoo Red Team** (`redteam.promptfoo.yaml`), **DeepEval** (`tests/ai-evals/deepeval/test_agent_deepeval.py`), and **OpenTelemetry / OpenInference Trace Auditing** (`tests/ai-evals/traces/otel_trace_auditor.js`).

```bash
npx mate-sdt setup-ai
```

---

### 2bc. `dataset <module-name>` (Alias: `ai-dataset`)
Generates a 5-Dimension Socratic AI Dataset Discovery Sheet (`tests/ai-evals/datasets/DS-<module>-discovery.md` with the 5-Seed Approval Gate) and a Promptfoo + DeepEval compatible Golden & Adversarial Dataset (`tests/ai-evals/datasets/DS-<module>.json`).

```bash
npx mate-sdt dataset support-agent
```

---

### 2c. `strategy [project-name]`
Generates the Master Test Strategy & Business Risk Matrix (`docs/TEST-STRATEGY.md`).

```bash
npx mate-sdt strategy "Acme E-Commerce"
```

---

### 2d. `plan <release-or-sprint-scope>` (Alias: `testplan`)
Generates a dated Release / Sprint Test Plan in `docs/test-plans/TP-YYYYMMDD-<scope>.md`.

```bash
npx mate-sdt plan q4-checkout-release
```

---

### 3. `validate [path]` (Alias: `lint`)
Validates a single `*.mate-spec.md` file or recursively validates all `*.mate-spec.md` files inside a directory (defaults to `./specs`).

```bash
npx mate-sdt validate
npx mate-sdt validate specs/laundry-orders.mate-spec.md
```

---

### 3a. `context [module-name]`
Executes the **Context Engineering Analyzer & Just-In-Time (JIT) Context Pack Assembler**. Verifies that `MATE-PROJECT-MAP.md` stays within the `< 3,000 token` Tier-1 RAM budget, checks for unindexed Page/Component Objects (Context Drift), counts epistemic provenance tags (`[OBSERVED]`, `[INFERRED]`, `[TBD]`), and optionally writes `.mate/context-pack-<module>.md`. Supports `--json`.

```bash
npx mate-sdt context
npx mate-sdt context checkout-flow
```

---

### 3aa. `gate [target-dir]` (Aliases: `verify`, `harness`)
Executes the **5-Gate Harness Engineering Closed Verification Loop**:
1. `GATE-01-CONTEXT`: Living Map existence & Tier-1 token budget (`< 3,000 tokens`).
2. `GATE-02-SPEC-MODEL`: Pillar M spec determinism & Explicit Forbidden Transitions.
3. `GATE-03-ANTI-GREENWASHING`: Verifies every `test.fail()` / `test.fixme()` annotation has a corresponding Bug Report in `docs/bugs/`.
4. `GATE-04-SOLID-AUDIT`: Pillar A SOLID/DIP and zero-sleep guardrail (`Grade A/B`).
5. `GATE-05`: Persists verification state to `.mate/harness-state.json` and emits `[SELF-CORRECTION]` prompts if any gate fails. Supports `--json`.

```bash
npx mate-sdt gate
npx mate-sdt gate --json
```

---

### 3b. `cases <module-name>` (Aliases: `testcases`, `tc`)
Generates a 4-Quadrant Test Case Matrix (`HAPPY_PATH`, `BORDER_CASE`, `NEGATIVE_PATH`, `STATE_TRANSITION`) in both Markdown (`docs/test-cases/TC-<module>.md`) and CSV (`docs/test-cases/TC-<module>.csv`) ready for Jira/Xray/Zephyr, TestRail, Notion, or Excel import.

```bash
npx mate-sdt cases checkout-flow
```

---

### 4. `audit [target-dir]`
Scans `tests/` and `src/` for M.A.T.E. anti-patterns (`waitForTimeout` sleeps, `.only` focus locks, direct `new *Page()` DIP violations, weak `toBeDefined()` assertions, raw XPath selectors, permissive discrepancy regexes, and bloated single-case assertions in Page Objects) and calculates a deterministic **Health Score (`A` to `F`)**.

```bash
npx mate-sdt audit
```

Returns exit code `1` if any `CRITICAL` anti-pattern (`MATE-ANTI-01` arbitrary sleep or `MATE-ANTI-02` `.only` lock) is detected.

---

### 5. `k6 [script-path]`
Executes a **Grafana k6** performance test script using a container runner (**Podman** or **Docker**) or natively on host, validating `<performance_oracles>` SLAs. Supports `--runtime <podman|docker|none>`.

```bash
npx mate-sdt k6 tests/nfr/order-load.k6.js
npx mate-sdt k6 tests/nfr/order-load.k6.js --runtime docker
```

---

### 7. `charter <module-name>`
Generates a dated Exploratory Testing Charter (SBTM) in `tests/charters/CHR-YYYYMMDD-<module-name>.md`.

```bash
npx mate-sdt charter checkout-flow
```

---

### 8. `bug <module-name>`
Generates a Structured Bug Report in `docs/bugs/BUG-YYYYMMDD-<module-name>.md` explicitly linked to the violated M.A.T.E. specification clause (`INV-XX`, Forbidden Transition, or `THR-XX`).

```bash
npx mate-sdt bug checkout-flow
```

---

### 9. `waiver <module-name>`
Generates a Formal Release Waiver in `specs/waivers/WVR-YYYY-<module-name>.md` required whenever a release verdict is `[CONCERNS]`.

```bash
npx mate-sdt waiver checkout-flow
```

---

### 10. `status [target-dir]` (Alias: `doctor`)
Audits the repository and prints a full report of M.A.T.E. artifacts, installed AI IDE integrations, specification health, Test Suite Health Score (`A`–`F`), and container runtime availability (Podman, Docker, or native host).

```bash
npx mate-sdt status
```

---

### 11. `context [module]` (Context Engineering, Sub-Agent Scoping, Compaction & Consolidation)
Audits Tier-1 (`MATE-PROJECT-MAP.md <= 3,000 tokens`), checks the 4 Context Failure Modes, compacts stale sessions (`--compact`), consolidates verified `[OBSERVED]` facts into canonical memory (`--consolidate`), builds the **3-Bucket / 7-Layer JIT Context Pack** in `.mate/context-pack-<module>.md`, and generates isolated sub-agent prompts via `--subagent <skill-name>` in `.mate/subagent-prompt-<module>-<skill>.md`.

```bash
npx mate-sdt context checkout --phase=model --task="Define INV-01"
npx mate-sdt context checkout --subagent mate-pw-codegen
npx mate-sdt context checkout --compact
npx mate-sdt context checkout --consolidate --fact="[OBSERVED | 2026-11-13T12:00:00Z] checkout: INV-01 requires total > 0"
npx mate-sdt context checkout --consolidate --dry-run --json
```

---

### 12. `session <start|event|advance|show|list|prune>` (Session Workbench & Black-Box Handoffs)
Manages ephemeral per-flow sessions in `.mate/sessions/<flow-id>.json` (24h TTL, $K=5$ raw event window) and emits `mate.handoff/v1` Black-Box Handoffs on stage transitions.

```bash
npx mate-sdt session start flow-checkout --module=checkout --stage=recon
npx mate-sdt session event flow-checkout "[OBSERVED | 2026-11-13T12:00:00Z] Submit button disabled until email valid"
npx mate-sdt session advance flow-checkout --stage=model --to=mate-model --digest="Recon complete for checkout"
npx mate-sdt session list
npx mate-sdt session prune
```

---

### 13. `gc [dir]` (Continuous Entropy & Doc-Gardening Garbage Collection)
Runs Doc-Gardening & Cross-Link linting, AI Slop & Entropy scanning (bloated Page Objects `> 300` lines, duplicated test helpers, untyped boundary `any`, stale `test.fail()` markers, expired sessions), generates `docs/QUALITY_SCORE.md`, and updates `.mate/exec-plans/tech-debt-tracker.md`.

```bash
npx mate-sdt gc
npx mate-sdt audit --gc
```

---

### 14. `gate [dir] [--loop]` (Closed-Loop Verification Harness & Safety Guard)
Runs all 5 deterministic gates: `GATE-01-CONTEXT` (token budget & hygiene), `GATE-02-SPEC-MODEL` (spec determinism & Test-Design-First mandate requiring `docs/test-cases/TC-*.md` before code automation), `GATE-03-ANTI-GREENWASHING` (`test.fail` traceability to bug reports), `GATE-04-SOLID-AUDIT` (zero sleeps, DIP & layer graph), and `GATE-05-CONTAINER-ISOLATION` (rootless Podman). With `--loop`, executes up to `--max-iterations=5` persisting `[SELF-CORRECTION]` payloads to `.mate/harness-state.json`. If any specification contains unresolved `[TBD]` or `[INFERRED]` tags inside `<invariants>` or `<intent_model>`, returns `STATUS: BLOCKED_ON_USER_INPUT` and immediately halts `--loop` on iteration 1 so the agent asks the human QA/PO instead of guessing. Also supports `--check-command="<cmd>"` to validate against `blockDestructiveCommands`.

```bash
npx mate-sdt gate --loop
npx mate-sdt gate --check-command="git push --force"
```

---

### 15. `heal [target]` (Stack-Trace Compressor & Spec-Guarded Self-Healing)
Compresses noisy stack traces or CI logs into an `<error_digest>` (`<= 400` tokens), maps the governing `specs/<module>.mate-spec.md`, writes `.mate/scratchpad-heal-<module>.md`, and guides the **5-Class "Heal vs. Quarantine" Decision Matrix**.

```bash
npx mate-sdt heal tests/e2e/checkout.spec.ts
npx mate-sdt heal --last
npx mate-sdt heal tests/e2e/checkout.spec.ts --verify --consolidate
```
