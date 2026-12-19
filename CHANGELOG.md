## [0.5.40] - 2026-12-19

- DSH 0.3 Desktop (#367): one-click updater honors admitted owner Peer from DSH 0.3 WebServer for shell-forwarded requests; legacy checks remain.
- Hygiene (#368): replaced silent client catch blocks with debug logs.

## [0.5.39] - 2026-12-17

### Fixed
- **HTTP contracts**: Ollama routes pass `{ model }`; `/probe/provider` passes one options object; route-level regression tests added. (#353, #354)
- **Command Code rollback**: rollback writes `visibleModels` to `llm-commandcode` and never touches `llm-pi-ai`. (#355)
- **Client API**: methods aligned with the real HTTP route table, including policy field flattening and import body; contract test added. (#356)
- **Client source**: missing helper imports restored; build parity remains enforced. (#357)
- **Status security**: `/status` now requires normal read authorization and no longer exposes provider refs/baseURL from LAN. (#358)
- **Ollama Hub**: loads `/ollama/ps` and `/ollama/tags` on open, renders installed models, and fixes pull/unload/delete/info argument shapes. (#359)
- **Capabilities**: explicit `capability=false` suppresses synthesized reasoning config and tags. (#234)
- **TTFT**: batch fallback no longer synthesizes TTFT and marks provider-health latency. (#322)

### Changed
- **Declarations**: `ProviderService`, `ModelSynchronizer`, and client exports match runtime. (#361)
- **Module layout**: credential diagnostics moved to `lib/synchronizer-diagnostics.js`; `lib/synchronizer.js` is 592 lines. (#177)
- **Compat**: `dshReleases` includes verified DSH `0.3.0-rc.2`; README and DESIGN updated. (#362)
- **Docs**: README claims (balance, SiliconFlow, Ollama endpoints, pricing route), DESIGN compatibility/versions, and release notes updated. (#307, #360, #362, #363, #164)

## [0.5.38] - 2026-12-14

- Fix (#349): предыдущий range `<0.4.0-0` не пропускал `0.3.0-rc.1` установочным гейтом semver без includePrerelease (правило prerelease для другого tuple), поэтому установка на rc1 оставалась заблокирована. Добавлен явный arm `>=0.3.0-alpha.1 <0.4.0-0` в `engines.dsh`, `dsh.compatibility.dsh` и все DSH peer-диапазоны.
- Test: `test/engines-gate.test.js` воспроизводит установочный гейт на default semver и требует, чтобы `0.3.0-rc.1` удовлетворял engine и каждому DSH peer без includePrerelease.

## [0.5.37] - 2026-12-14

- Compat: `engines.dsh` и `dsh.compatibility.dsh` теперь принимают 0.3-line (`0.2.0-rc.2 || >=0.2.1-rc.2 <0.4.0-0`), а `0.3.0-rc.1` отмечен совместимым. Раньше `engines.dsh` заканчивался на `<0.3.0-0`, поэтому DSH Desktop 0.3.0-rc.1 навсегда отключал плагин (GitHub #3).
- Verified on rc1: используемые API `settings.configure/describe`, `credentials.resolve/describe`, `webServer.register` и `llm.stream/listProviders` присутствуют и не изменились.

## [0.5.36] - 2026-12-04

- UI: добавлена нативная ссылка `⭐ Star on GitHub` в нижнюю часть `ModelSyncSection` (`starCta`, `en`/`zh`). (Refs: #347)

## [0.5.35]

### Fixed
- Матрица совместимости подтверждает прод-ядро: `dshReleases["0.2.3-alpha.2"] = compatible`, README обновлён на «verified on 0.2.3-alpha.2» (#342).

### Added
- `scripts/check-core-parity.mjs`: сверяет установленное ядро (`DSH_HOME`/`--core`) с `dshReleases`; без ядра пропускает проверку, с расхождением падает. Подключён в 
pm run check` как `core:parity`.
- `test/core-parity-342.test.js`: чтение версии из профиля, отказ для неизвестного ядра, отказ при статусе, отличном от `compatible`.

## [0.5.34] - 2026-11-27

### Fixed
- **Preserve DSH `reasoningEfforts` (#340 / github#2)**: 
ormalizeModel`, `reconcileModels`, and `history.js:cloneModel` now preserve per-model `reasoningEfforts` maps (including `off: null` and custom wire values) and explicit `false` values via `structuredClone`. Local `reasoningEfforts` declarations take precedence over conflicting discovery metadata without unioning levels, and survive both `settings.replace` syncs and history rollbacks.

## [0.5.33] - 2026-11-21

### Fixed
- **Doctor-readable host range (#337)**: The Requirements section in all three READMEs now contains the literal `engines.dsh` range (`0.2.0-rc.2 || >=0.2.1-rc.2 <0.3.0-0`). `dsh-plugin doctor` reports 0 problems on the installed candidate. The manifest contract test now also asserts that every README states the exact range.

## [0.5.32] - 2026-11-21

### Fixed
- **Doctor-readable requirements heading (#337)**: `README.md` now uses the exact `## Requirements` heading the toolkit expects (`/^#{1,3}\s*Requirements/im`); the emoji moved out of the heading. `dsh-plugin doctor` reports 0 problems on the installed candidate.

### Notes
- **v0.5.31 errata**: the npm upload of 0.5.31 returned metadata, but its tarball never became available (persistent 404). Do not install 0.5.31; 0.5.32 supersedes it with identical code plus the heading fix.

## [0.5.31] - 2026-11-21

### Added
- **Declared Host Requirements (#334)**: Added `engines.node` (20+) and `engines.dsh` (`0.2.0-rc.2 || >=0.2.1-rc.2 <0.3.0-0`) plus a Requirements section in all three READMEs. A manifest contract test keeps `engines.dsh` equal to `dsh.compatibility.dsh` and verifies the tested `0.2.2-rc.5` entry.

### Changed
- **Honest Pricing Sources (#335)**: README no longer claims LiteLLM snapshots; the pricing bullet names the OpenRouter catalog, the persistent disk cache and the reference database, matching `fetchPricingUpdates`.

## [0.5.30] - 2026-11-21

### Fixed
- **Dry-run Is Read-Only Again (#305)**: `POST /run` with `{dryRun:true}` no longer applies the catalog when `autoApply` is enabled. Apply and persist decisions depend only on `dryRun`; the scheduler computes the mode per provider from its `autoApply` override.
- **Webhook Secret Only via Credentials (#204)**: Removed `diffWebhookSecret` from `Config`, the UI and dispatch. The secret is resolved exclusively through `diffWebhookSecretRef`; a legacy literal is reported once and never copied into settings.
- **Empty Provider Catalogs Stay Empty (#311)**: Removed the hardcoded `defaultModels` fallback and the `CLINEPASS_MODELS` fallback for empty plans; an empty 200 response now yields zero models.
- **Fail-Closed Cookie Check (#310)**: A `dsh-auth-*` cookie authenticates a forwarded client only when its name matches the current Host authority; the hardcoded port list is gone.
- **Honest TTFT (#322)**: `ttftMs` is emitted only when a probe measures it; error and health-fallback paths no longer synthesize 45% of latency.
- **Visible Probe Failures (#323)**: A missing `llm.stream` raises `llm-unavailable` instead of returning a canned success that marked capabilities verified.
- **State in the DSH Data Directory (#320)**: Default state path is `~/.dsh/data/dsh-model-sync/state.json`; legacy `~/.deepseek-agent/data` state migrates once.
- **Verified Capabilities Location (#321)**: Probe results use the same data directory, write atomically and report persistence failures.
- **Scheduler Logging (#325)**: Scheduled-run warnings go through `ctx.logger`, not the process console.

### Changed
- **Real Declarations Gate (#283)**: 
pm run typecheck` is replaced by 
pm run dts-check`: runtime exports must be declared, declarations must not be stale, and package types/exports must resolve. The unused `tsdown.config.ts` is removed.
- **Reproducible Client Bundle (#309)**: The builder keeps `//` inside strings, normalizes output to LF and supports `--check`; 
pm run check` fails on a stale bundle.
- **AST Dead-Export Gate (#308)**: `scripts/check-dead-exports.mjs` parses `lib/` with acorn; comments and strings no longer count as references. The stricter gate removed the unused `trusted` export.
- **Documentation (#307, #312, #326)**: README no longer advertises unimplemented balance monitoring; `index.md`/`DESIGN.md` follow the package version via 
pm run docs-check`; the update-cache TTL matches the code.
- **Anonymized Fixtures (#324)**: Tests use RFC 5737 ranges instead of real LAN addresses.
- **DSH Compatibility (#332)**: Declared compatibility now covers DSH `0.2.2-rc.5` and the `<0.3.0-0` line.
- **Dependencies (#327)**: Removed the unused `semver` dev dependency.

## [0.5.29] - 2026-11-14

### Changed
- **Tracked Documentation & Deploy (#300)**: Returned `AGENTS.md`, `index.md`, and `deploy.sh` to Git tracking while guarding archive distributions with `.gitattributes` (`export-ignore`). Updated status to active production plugin.
- **Dead Export & Catch Cleanup (#301)**: Removed dead `isLoopbackAddress` from `lib/http.js` and unused `sendEnvelope` from `lib/routes/envelope.js`. Eliminated empty `.catch(() => {})` in the client.
- **Automated Dead-Export Check (#301)**: Added `scripts/check-dead-exports.mjs` to 
pm run check` to mechanically block unused exports from entering production code.

## [0.5.28] - 2026-11-05

### Added
- **Display Name Badges (#295)**: Formats model names in the DSH model selector with compact context window and capability indicators (`Claude 3.7 Sonnet [200k, 🧠, 👁️, 💻]`) via `displayNameBadges: { enabled, showContext, showCapabilities }`. Cleanly strips badges upon disable to preserve exact model names.
- **1-Click Model Presets (#296)**: Quick selection buttons in the settings UI (🌟 Flagships, 💻 Coding & Logic, 📜 Long Context, 👁️ Vision) with multi-preset stacking and smart capability scoring.
- **Bulk Selection & Price Threshold Filter (#297)**: Mass select, deselect, invert selection, and price ceiling filter (`filterSelectionByMaxPrice`) to immediately exclude models exceeding a specified $/M token price.

## [0.5.27] - 2026-11-05

### Added
- **Chat-First Filter ()**: Automatic classification () of provider models (, , , , , ) and default exclusion of non-chat utility models via . Supported granular opt-in via  and .
- **Date Snapshots Collapse ()**: Automatic detection () and collapsing () of dated snapshot revisions (, , , , etc.) into their canonical base model () when canonical alias is available in catalog.
- **Deep Metadata Extraction ()**: Expanded  to extract context and completion token limits from non-standard provider APIs (Groq, OpenRouter, Mistral, vLLM, LM Studio). Supported string token limits with multipliers (, , ), and automatic reasoning capability detection from  and .
- **Auto-Stale & Deprecation Management ()**: Automatic soft-hiding of models marked as  or missing across  (default: 2), preventing selector errors in DSH while guaranteeing seamless auto-recovery if the model reappears.

## [0.5.26] - 2026-11-01

### Changed
- **Client Localization Module & `ctx.locale` Translator (`#284`)**: Extracted `lib/client/locales.js` (`en`, `zh`, `LOCALE_DICTIONARIES`, `CAPABILITY_LABELS`, 
ormalizeLocaleCode`, `resolveLocaleDictionary`, `createTranslator`, `registerClientLocales`) with 100% key parity and native resolution of external locales (`ru`) via `ctx.locale.bind('dsh-model-sync')`.
- **Modular Client Architecture (`#279`)**: Decomposed the monolithic `lib/client.js` into modular client units (`lib/client/locales.js`, `lib/client/styles.js`, `lib/client/helpers.js`, `lib/client/api.js`) and `src/client/index.js` built deterministically via `scripts/build-client.mjs` (
pm run build`).

## [0.5.25] - 2026-10-31

### Changed
- **Runtime State Store (`#278`)**: Extracted `lib/state-store.js` (`createRuntimeStateStore`, `splitConfigAndRuntimePatch`, `RUNTIME_STATE_KEYS`) so operational runtime telemetry (
otifications`, `history`, `modelLifecycle`, `lifecycleRevision`, `modelCatalogs`) is persisted to `stateStore` without invoking `settings.update('dsh-model-sync', ...)` during background synchronization runs.
- **TypeScript Declarations & Dual-Target `tsdown` Config (`#283`)**: Added `lib/index.d.ts` (including Cordis `Context` service augmentation for `modelSync` and `modelSyncRunner`), `lib/client.d.ts`, `tsconfig.json`, and dual-target `tsdown.config.ts` (Node ESM + Browser CJS), and updated `package.json` `types` and `exports`.

## 0.5.24 — 2026-10-31

### Provider Parser Modularization (#277)
- **Modular Protocol Parsers (`lib/parsers/*`)**:
  - Extracted field/capability/pricing/reasoning normalizers into `lib/parsers/normalizers.js`, smart curation and tagging into `lib/parsers/curation.js`, and ClinePass/ClineBot subscription parser into `lib/parsers/clinepass.js`.
  - Reduced `lib/models.js` from 756 to 144 lines while preserving all public exports.

### Synchronizer Domain Service Decomposition (#280)
- **Domain Services (`lib/services/*`)**:
  - Extracted `createPricingService` (`lib/services/pricing-service.js`), `createOllamaService` (`lib/services/ollama-service.js`), `createProbingService` (`lib/services/probing-service.js`), and `createPolicyService` (`lib/services/policy-service.js`).
  - Reduced `lib/synchronizer.js` from 734 to 556 lines and exposed the domain service container `synchronizer.services`.

## 0.5.23 — 2026-10-31

### Domain Route Modularization (#276)
- **Modular HTTP Controllers (`lib/routes/*`)**:
  - Decomposed 33 HTTP endpoints from `lib/http.js` into 5 domain modules: `lib/routes/catalog.js`, `lib/routes/probing.js`, `lib/routes/ollama.js`, `lib/routes/diagnostics.js`, and `lib/routes/config.js`.
  - Reduced `lib/http.js` from 415 to 109 lines, acting as a declarative route mounter while preserving exact route registration order and security guards.

### Unified API Response & Error Envelope (#281)
- **Transport Envelope (`lib/routes/envelope.js`)**:
  - Added `sendJson`, `sendEnvelope`, `sendError`, `sendMethodNotAllowed`, `statusForErrorCode`, and `sendCaughtError`.
  - Standardized all error responses across routes and `lib/access.js` to `{ ok: false, error: { code, message, details } }` with deterministic HTTP status mapping (`400`, `405`, `409`, `503`, `500`).

## 0.5.22 — 2026-10-31

### Cordis Lifecycle Isolation & DSH Compatibility Matrix (#285)
- **Compatibility Matrix (`dsh.compatibility`)**:
  - Declared explicit compatibility matrix in `package.json` (`0.2.0-rc.2`, `0.2.1-rc.2`, `0.2.1-rc.3`, `0.2.1-rc.4` -> `compatible`, range `0.2.0-rc.2 || >=0.2.1-rc.2 <0.2.2-0`) for automated DSH profile verification.
- **Scoped Scheduler Lifecycle**:
  - Wrapped `scheduler.start()` and `scheduler.stop()` inside a unified Cordis effect (`dsh-model-sync: scheduler lifecycle`), preventing orphan timers on hot reload or fiber disposal.

### Repository Sanitation & Release Notes Structure (#282)
- **Structured Release Documentation**:
  - Consolidated historical release notes (`v0.5.11` through `v0.5.22`) into `docs/releases/` and added `release_notes_*.md` to `.gitignore` to keep the repository root clean.

## 0.5.21 — 2026-10-23

### Security Hardening & Network Boundary Protection (#218)
- **Reverse Proxy Bridge Client Authentication**:
  - Implemented standalone `lib/access.js` following the canonical `dsh-moa` security pattern.
  - Inspects `X-Forwarded-For` on reverse-proxy traffic (`dsh-lanmode`): callers forwarded from non-loopback addresses must provide authentic client credentials (`dsh_token`, `dsh_lan_pin`, `dsh_auth_session`, or client authority cookies) to access sensitive endpoints (`/history`, `/export`, `/credentials`, `/aliases`) and all POST routes. Returns HTTP 401 if credentials are missing; direct socket non-loopback requests fail closed with HTTP 403.
  - Genuine loopback connections without proxy headers are admitted without browser cookies.
  - Public monitoring endpoint `GET /status` remains accessible from LAN without credentials, guarded by strict anti-CSRF (`sec-fetch-site`, Origin & Referer) and core connection service approval.

### Build & CI Hardening (#273)
- **Explicit devDependencies**:
  - Added aligned devDependencies (`@deepseek-ai/*@0.2.1-rc.2`, `yaml@^2.7.0`, `semver@^7.7.1`, `@deepseek-ai/schemastery@^3.18.4`).
  - Ensures clean clone 
pm install` completes reliably without `ERESOLVE`.

### UI Theme Conformance & Architecture Modularization (#274)
- **CSS Theme Conformance**:
  - Replaced all 18 hardcoded hex and rgba color values in `lib/client.js` with semantic CSS variables (`var(--dsw-alias-brand-*)`, `var(--dsw-alias-state-*)`).
  - Added `.dms-badge-verified` class for capability badges conforming to dark and light themes.
- **Export Cleanup**:
  - Integrated `setDynamicPricing` into live pricing parsing and disk cache restore.
  - Integrated `clearDynamicPricing` into synchronizer cache invalidation, leaving 0 unreferenced dead exports in production codebase.
- **HTTP API Modularization**:
  - Extracted 14 request body and query normalizers plus `readJson` into `lib/http-normalizers.js`.
  - Reduced `lib/http.js` from 633 to 373 lines (< 600 lines threshold).

## 0.5.20 — 2026-10-20

### Runtime Hardening & Safe Storage
- **Safe Capability Ledger Storage**:
  - Replaced un-injected Cordis context getter `ctx.dsh` with `path.join(process.cwd(), 'verified-capabilities.json')`, preventing `cannot get property "dsh" without inject` during profile startup in Cordis v4.
- **Test Environment Isolation**:
  - Isolated test disk cache in `os.tmpdir()` to prevent workspace directory permission boundary issues during multi-user runs.

## 0.5.18 — 2026-10-20

### Active Capability Probing & Ollama Local Engine Hub (#263, #268, PR #272)
- **Active Hardware Capability Probing (#263)**:
  - Added micro-probes engine (`lib/capability-prober.js`) testing real runtime execution:
    - Structured output JSON Schema verification (`response_format: { type: "json_schema" }`).
    - Tool call & function calling execution (`ping_tool`).
    - Multimodal visual understanding with 1x1 data URI payload.
    - System / developer prompt role verification for advanced reasoning models.
  - Per-provider probing with concurrency control and global catalog verification ("Verify All" & "Verify New Only").
  - Persistent verified capabilities ledger (`.verified-capabilities.json`).
  - Web UI verification badges (`✔ Tools`, `✔ Vision`, `✔ JSON`, `✔ DevRole`) in model selection cards.
  - HTTP endpoints: `POST /dsh-model-sync/probe/provider`, `POST /dsh-model-sync/probe/all`, `GET /dsh-model-sync/probe/status`, `GET /dsh-model-sync/probe/verified`.
- **Ollama & Local Engine Hub (#268)**:
  - Integrated local model manager (`lib/ollama-manager.js`) querying `/api/ps`, `/api/tags`, `/api/show`, `/api/generate`, `/api/delete`, `/api/pull`.
  - Added Web UI model pulling with streaming download layer progress bar.
  - Added GPU VRAM management with live active model inspection and instant "⏏ Unload from VRAM" (`keep_alive: 0`).
  - Added model quantization inspection (`Q4_K_M`, `Q8_0`), architecture parameters, and model deletion.
  - Added `ollama` provider to `PROVIDER_ADAPTERS` and `API_KEY_PROVIDER_IDS`.
  - HTTP endpoints: `GET /dsh-model-sync/ollama/ps`, `GET /dsh-model-sync/ollama/tags`, `GET /dsh-model-sync/ollama/info`, `POST /dsh-model-sync/ollama/pull`, `GET /dsh-model-sync/ollama/pull/status`, `POST /dsh-model-sync/ollama/unload`, `POST /dsh-model-sync/ollama/delete`.

## 0.5.17 — 2026-10-20

### Curation, Latency Radar & Dynamic Pricing (#264, #265, #266, PR #271)
- **Smart Model Collections & Auto-Tagging (#265)**:
  - Added semantic model categorization (`coding`, `reasoning`, `fast`, `vision`, `long-context`) via `deriveModelTags`.
  - Added `isCuratedModel` filter to highlight flagship recommendations and eliminate obsolete snapshot clutter.
  - Interactive UI tag pills (`All`, `⭐ Curated`, `🧠 Reasoning`, `💻 Coding`, `⚡ Fast`, `👁️ Vision`, `📜 128k+`) with instant search and one-click "⭐ Curated Best" selection.
- **Latency TTFT Radar & Sparklines (#264)**:
  - Added latency history tracking (ring buffer of last 10 TTFT probes per model).
  - Generated live 8-level Unicode sparklines (` ▂▃▄▅▆▇█`) for ping trends.
  - Added speed tier badges (`⚡ lightning` <300ms, `🟢 fast` <1.2s, `🟡 moderate`, `🔴 slow`) with interactive tooltip showing min/avg/max TTFT and sample count.
  - Exposed HTTP endpoint `GET /dsh-model-sync/health/latency` and attached radar summary to plugin status.
- **Dynamic Live Pricing & Prompt Caching (#266)**:
  - Integrated dynamic pricing sync from OpenRouter models API with fallback to disk cache and reference database.
  - Added prompt caching cost tracking (`cacheReadPerToken`, `cacheWritePerToken`).
  - Added periodic 24-hour background sync scheduler and HTTP endpoints `GET /dsh-model-sync/pricing` & `POST /dsh-model-sync/pricing/sync`.

## 0.5.16 — 2026-10-20

### Context Limits & Reasoning Normalization (#267, #269, PR #270)
- **Dynamic Context Limits Discovery & Safety Clamping (#269)**:
  - Extracted real `contextWindow` and `maxOutputTokens` from upstream providers (OpenRouter `top_provider.max_completion_tokens`, Google Gemini `outputTokenLimit`, CommandCode `max_tokens`).
  - Added `lib/specs-database.js` containing reference limits fallback catalog (`REFERENCE_SPECS`) and `clampOutputTokens` utility.
  - Prevents 400 Bad Request completion errors by automatically detecting hardware limits and clamping token bounds.
- **Unified Reasoning & Thinking Configuration (#267)**:
  - Added `reasoningConfig` specification mapping `effort` (OpenAI o1/o3-mini), `budget_tokens` (Claude 3.7 Sonnet, Gemini thinking), and `boolean` (DeepSeek-R1).
  - Enforced compat rules for reasoning models (suppressing unsupported `temperature` for OpenAI o1/o3-mini).
  - Added `adaptReasoningPayload` helper to normalize user options into provider-specific payloads.
- **Web UI & Service Methods**:
  - Added `In: 128k | Out: 8k` and `🧠 reasoning` badges in model selection UI.
  - Exposed `getLimits`, `clampCompletionTokens`, `getReasoningConfig`, and `adaptReasoningPayload` on `modelSync` Cordis service.

## 0.5.15 — 2026-10-13

### Core & Runtime Hardening
- **Safe Optional Service Access in Cordis (#259, PR #261)**:
  - Guarded connection and pluginNotify service property access across lib/http.js, lib/updater.js, and lib/diff-notifier.js using getOptionalService(ctx, name).
  - Avoids Cordis v4 unhandled getter exceptions (cannot get property "<service>" without inject) when optional services are queried outside plugin inject declarations.

## 0.5.11 — 2026-10-08

### Reliability & Transport
- **Native Fetch Error Classification (#239, PR #254)**:
  - Traversed error cause chain up to 6 levels to detect transient Undici socket errors (`UND_ERR_SOCKET`, `UND_ERR_HEADERS_TIMEOUT`, `UND_ERR_BODY_TIMEOUT`, `UND_ERR_CLOSED`, `UND_ERR_DESTROYED`, nested `ECONNRESET`, `ETIMEDOUT`, `EHOSTUNREACH`, `ENETUNREACH`, `EPIPE`).
  - Correctly differentiated user/caller cancellation (`AbortError` without timeout) from genuine timeouts (`TimeoutError`), ensuring caller abort cancels immediately without retrying or opening circuit breakers.
  - Guaranteed permanent 4xx errors (400, 401, 403, 404, etc.) are never retried.
- **Server Retry-After Delay Decoupling (#240, PR #254)**:
  - Decoupled server `Retry-After` delay from the local exponential backoff `maxDelayMs` cap (4 seconds), fully respecting server-mandated rate limit windows per RFC 9110.
  - Implemented a 5-minute safety ceiling (`maxRetryAfterMs`): server delays exceeding the ceiling fail-closed immediately with `error.retryAt` attached instead of busy-waiting.
- **HTTP Response Body Cleanup (#241, PR #254)**:
  - Ensured `response.body?.cancel()` is awaited on all non-2xx and 304 HTTP responses in `generic-adapter` and `adapter-registry`.
  - In `sendWebhookNotification`, ensured response body is consumed/cancelled within the webhook timeout before clearing the abort timer, preventing socket leakage and slow-body hanging.
  - Safely closed response body on failed update checks in `lib/updater.js`.
- **Health-Aware Smart Strategy Aliases (#233, PR #254)**:
  - Implemented unified provider eligibility filtering across strategy aliases (`@cheap`, `@fast`, `@best-code`, and custom strategies), excluding providers that recently failed health checks (`status === 'error'` / `unhealthy` / `circuit-open`).
  - Returns explicit `{ error: 'NO_HEALTHY_MODELS', resolved: null }` when all candidate providers fail health checks.
  - Attached `health_failed` warning to static explicit aliases when target provider health is degraded.
- **Preservation of Explicit Capability Flags (#234, PR #254)**:
  - Changed heuristic capability checks in `lib/models.js` to `result[capability] === undefined`, preserving explicit `false` flags (`code: false`, `reasoning: false`, `vision: false`) without being overwritten by model ID name patterns.
- **Standalone llm-commandcode Provider Detection (#236, PR #254)**:
  - Fixed inventory provider inspection to recognize standalone `llm-commandcode` sections in DSH settings with credentials, endpoints, or visible models as `configured: true`.
- **Model Inference Probing & Concurrency (#195, PR #254)**:
  - Implemented genuine model inference probing in `tryModel` passing the exact target model to inference runtime or adapter probe instead of echoing provider catalog health.
  - Accurately reports model-level failures when provider catalog returns 200 but inference returns 403 (quota) or 404.
  - Implemented bounded concurrency in `batchTryModels` measuring true per-model latency.

## 0.5.10 — 2026-10-08

### Security
- **ReDoS Protection in Model Policy (#202, PR #252)**:
  - Extended `isDangerousPattern` regex guard to block overlapping alternations (e.g. `^(a|aa)+$`, `(a|b)+`, `(a|aa){2,}`) and quantified alternation groups, preventing catastrophic backtracking during model filtering.
- **Fail-Closed Webhook Signing (#204, PR #252)**:
  - Enhanced `dispatchDiffNotifications` to fail closed if `diffWebhookSecretRef` is configured but fails to resolve via DSH credentials service, preventing unsigned webhook dispatch.
  - Added support for `diffWebhookSecretRef` with `role('credential-ref')`.
- **SSRF Hardening for Webhook URL Guard (#205, PR #252)**:
  - Expanded webhook URL validator to reject IPv4-mapped metadata (`[::ffff:169.254.169.254]`, `[::ffff:a9fe:a9fe]`), cloud metadata DNS names (`instance-data`, `metadata.google.internal`, `metadata`), Alibaba metadata (`100.100.100.200`), and IPv6 link-local addresses (`fe80::/10`).
  - Restricted insecure HTTP webhook URLs strictly to verified loopback addresses.
- **Core Authentication Enforcement on Updater and API Routes (#237, PR #252)**:
  - Integrated `ctx.connection.requestRejection(req)` in plugin updater and HTTP API route handlers, rejecting unauthorized requests before plugin processing.
  - Implemented strict numeric IPv4 loopback parser in `isLoopback`, rejecting external DNS hostnames matching `127.*` (e.g., `127.attacker.example`).
- **Authorization Header and Token Sanitization (#238, PR #252)**:
  - Exported unified `sanitizeSecretString` across credentials resolver, history, reporting, and synchronizer helpers.
  - Fully redacts `Authorization: Bearer <token>`, `Basic <token>`, standalone Bearer tokens, and URL query parameter keys (`token=...`, `key=...`, `api_key=...`), preventing secret tokens from leaking into error messages, history snapshots, or diagnostic endpoints.

## 0.5.9 — 2026-10-08

### Fixed
- **Volatile Schema Fields for DSH Settings (#186, PR #250)**:
  - Added `.volatile()` declaration to 
otifications`, `modelLifecycle`, `history`, `providers`, `aliases`, `adapterRegistry`, `modelPolicies`, and `modelCatalogs` in `Config` schema, allowing DSH 0.2.0-rc.2 `SettingsForms` to persist all plugin configuration sections without rejection.
- **Persistence Error Propagation (#227, PR #250)**:
  - `saveConfig` now checks `settings` service availability and rethrows underlying write errors instead of catching them silently, preventing unsaved state from masquerading as saved in `liveConfig`.
- **Temporal Dead Zone on Startup Config (#228, PR #250)**:
  - Initialized `liveConfig` declaration before `resolveConfig` execution in `apply()`, eliminating `ReferenceError: Cannot access 'liveConfig' before initialization` when initial config validation fails.
- **Active Model Policy & Selection Exclusion (#229, PR #250)**:
  - Filtered models excluded by user policy or model selections are now explicitly included in removal targets during reconciliation, ensuring denied models are removed from active DSH provider catalogs upon Apply.
- **Runtime Body Cache for HTTP 304 (#230, PR #250)**:
  - Cached discovered models alongside HTTP metadata in runtime memory, allowing subsequent 304 Not Modified responses during dry-runs to retain full model definitions before catalog disk persistence.
- **HTTP 200 Error Payload Detection (#231, PR #250)**:
  - Both `generic-adapter` and `adapter-registry` now detect error payloads (`error` or `errors` fields) and malformed non-array payloads in HTTP 200 responses and throw schema errors instead of treating them as empty model catalogs, preventing accidental catalog purging.
- **Full Model Contract Preservation on Rollback (#232, PR #250)**:
  - `cloneModel` in history now preserves `input`, `compat`, `tags`, `aliases`, and `lifecycle` metadata, preventing rollback snapshots from dropping multimodal and developer role settings.
- **Reference Pricing Source Preservation (#235, PR #250)**:
  - 
ormalizePricing` now preserves `source: row.pricing.source` across repeated model normalizations.

## 0.5.8 — 2026-10-06

### Fixed
- **Streaming Response Memory Bound (#210, PR #225)**:
  - Replaced post-buffering size check with `readBoundedText` streaming chunk counter; chunked response bodies exceeding 4 MB are cancelled immediately without materializing excessive payload in memory.
- **Vision Heuristic Alignment (#211, PR #225)**:
  - Removed dead outer regex tokens (`multimodal|4v|4o|flash`) in model normalization, ensuring vision capabilities are strictly and reliably assigned for `vision` and `vl` tagged models.
- **Config Import Model Array Boundary (#212, PR #225)**:
  - Sanitized, deduplicated, trimmed, and capped `selectedModels` arrays in `importConfig` at 1000 items, matching single-provider selection constraints and preventing unbounded memory growth.
- **Code Cleanup and Unused Parameters (#213, PR #225)**:
  - Removed unreachable `throw lastError` and unused variable in `retryWithBackoff`.
  - Reorganized module imports cleanly at file top in `http.js` and deleted redundant `sec-fetch-mode` condition.
  - Removed unused `provider` argument from `modelScoreForCode` in `alias-resolver.js`.
- **Service Peer Dependencies Declaration (#216, PR #225)**:
  - Declared missing runtime service peer dependencies in `package.json`: `@deepseek-ai/dsh-credentials`, `@deepseek-ai/dsh-host-webserver`, and `@deepseek-ai/dsh-settings` (`^0.1.7-rc.2 || ^0.2.0-rc.1`).
- **Canonical UI Theme Tokens (#217, PR #225)**:
  - Replaced 5 non-existent theme token names in client bundle (`border-primary`, `state-brand-primary`, `state-success`, `state-warning-primary`, `state-warning-secondary`) with canonical DSH design tokens (`--dsw-alias-border-l2`, `--dsw-alias-brand-primary`, `--dsw-alias-state-success-primary`, `--dsw-alias-state-warn-primary`, `--dsw-alias-state-warn-secondary`).

## 0.5.7 — 2026-10-06

### Fixed
- **Model Probing & Catalog Validation (#195, PR #223)**:
  - tryModel and batchTryModels now validate models against provider catalogs, returning model_not_found for missing models instead of blindly reporting success.
  - batchTryModels batches the provider health check into a single check per batch rather than executing redundant checks per model.
- **Price-Change Detector Comparison Logic (#198, PR #223)**:
  - Fixed inverted price comparison that checked before-input against after-output; prices now properly compare before-input with after-input, and before-output with after-output.
- **Accurate Latency in Smart Alias Resolution (#199, PR #223)**:
  - @fast resolution now uses real measured probe latencies from modelProbes when available, and explicitly marks estimated latency fallbacks without fabricated lowest_latency claims.
- **Virtual Alias Classification (#200, PR #223)**:
  - isVirtualAlias restricts virtual status to explicitly configured virtual strategies and built-in aliases (@fast, @cheap, @best-code), avoiding false virtual flags on arbitrary @-prefixed names.
- **Non-Exclusionary Capability Filtering (#201, PR #223)**:
  - Capability filters treat expected: false as "do not require", preventing models lacking explicit capability declarations from being purged from the catalog.
- **ReDoS Protection in Policy Regexes (#202, PR #223)**:
  - Added complexity detector for catastrophic backtracking patterns (nested quantifiers, repeated wildcards) in user-supplied include/exclude regular expressions.
- **Anchored Reference Pricing Lookups (#203, PR #223)**:
  - Replaced unanchored prefix matching with exact and date-cleaned matches, eliminating erroneous price inheritance for derived model names and cross-provider pricing leaks.
- **Occurrence Counter Saturation (#208, PR #223)**:
  - Fixed notification occurrence increment order so counters properly cap at 1,000,000 instead of overflowing to 1,000,001.
- **Side-Effect Free Scheduler Status (#209, PR #223)**:
  - Removed state mutation (resetStates) from the read-only status() query, ensuring monitoring calls do not prematurely trigger scheduled jobs.

## 0.5.6 — 2026-10-06

### Security
- **Built-in Provider Endpoint Host Pinning (#194, PR #221)**:
  - Guard against API key exfiltration when custom endpoints are configured. Custom endpoint hostnames for standard providers must match official provider domains, resolve to loopback, or be explicitly authorized via allowCustomHost: true.
- **Credential Storage for Webhook Secrets (#204, PR #221)**:
  - Added diffWebhookSecretRef marked with .role('credential-ref'). Stored secrets are resolved securely at runtime via ctx.credentials.resolve().
- **SSRF Hardening for Webhook Test and Dispatch (#205, PR #221)**:
  - Validated webhook URLs: restricted plain HTTP strictly to loopback addresses, blocked cloud metadata endpoints (169.254.169.254, metadata.google.internal), link-local IPs, and wildcard 0.0.0.0.
- **Supply-Chain Guard Preservation in Updater (#214, #215, PR #221)**:
  - Removed --config.minimumReleaseAge=0 argument when invoking pnpm for exact package installations, ensuring package registry release-age guards remain enforced.
- **LAN Isolation for Sensitive Read Routes (#218, PR #221)**:
  - Restricted /export, /credentials, /history, and /aliases GET routes to loopback connections (127.0.0.1, ::1). Only unauthenticated read status (/status) remains reachable from the local network.

## 0.5.5 — 2026-10-06

### Fixed
- **Host Settings Service Contract (#193, PR #219)**:
  - Replaced non-existent `settings.get(ns)` calls with `sectionOf(settings, ns)` using host `settings.describe()` across synchronizer-helpers, inventory, and model selection.
- **ClineBot Dedicated Model Parser Routing (#197, PR #219)**:
  - Aligned provider descriptor to `parse: 'clinebot-plan'` and enhanced `parseRows` to check both `parse` and `parser`.
- **Accurate Error Propagation in Fetch (#196, PR #219)**:
  - Removed catch block error swallowing in `fetchSpecific`; network, authentication, and HTTP failures now propagate rather than returning fabricated `defaultModels` with status ok.
- **Runtime Plugin Activation (#206, PR #219)**:
  - Unconditionally registered `modelSync` and `modelSyncRunner` services at plugin start so toggling `enabled` at runtime immediately enables syncing without host restart.
- **Volatile Config Error Safety & Listener Disposal (#207, PR #219)**:
  - Added try/catch fallback in `resolveConfig` and wrapped `loader/volatile-update` listener in `ctx.effect` for clean disposal.
- **Web UI Smart Alias Testing (PR #219)**:
  - Implemented `resolveSmartAlias` in settings card to eliminate `ReferenceError` when testing preset aliases.

## 0.5.4 — 2026-09-30

### Fixed
- **Unwrap Cordis Volatile Config Wrappers on Activation (#186, PR #189)**:
  - Fixed `DOMException [DataCloneError]: () => true could not be cloned` when activating on DSH 0.2.0-rc.2.
  - `apply(ctx, config)` now unwraps live Volatile boxes via `plainConfig(config || {})` before `structuredClone`.
  - `resolveConfig` unwraps Schemastery return values to ensure `liveConfig` consists exclusively of plain JavaScript primitives, arrays, and objects.
  - Restored core service, synchronizer, and scheduler instantiations accidentally omitted during earlier refactoring.
  - Connected `saveConfigImpl` to `ctx.settings.update('dsh-model-sync', plainPatch)` with resilient fallback.
  - Subscribed to Cordis `loader/volatile-update` event on `ctx` for real-time config updates without restart.
  - Added defensive guard in `registerHttpApi` when `ctx.webServer` is absent.
  - Added regression test suite verifying Volatile unwrapping and settings updates.

## 0.5.3 — 2026-09-29

### Fixed
- **DSH 0.2.0 Settings Form Contract (#186, PR #188)**:
  - Marked user-facing schema fields as `.volatile()` so DSH registers and serves the configuration form.
  - Aligned namespace to profile entry id (`dsh-model-sync`).

## 0.5.1 — 2026-09-27

### Fixed
- **Virtual Aliases Validation & Strategy Enforcement (#174, #176)**:
  - Enforced strict strategy validation against supported `VIRTUAL_STRATEGIES` (`fastest`, `cheapest`, `best-code`), rejecting unsupported values with `INVALID_STRATEGY`.
  - Wired `isVirtualAlias()` into alias routing and normalization, eliminating dead exports and runtime ambiguity.
  - Added support for virtual alias names, fallback targets (`targets: string[]`), and strategies in HTTP `POST /aliases` request normalization.
- **HTTP Aliases Route Method Guard (#175)**:
  - Added strict method guard returning 405 Method Not Allowed on non-GET requests to `/aliases/resolve`, preventing unintended pass-through to synchronization runs.

### Refactored
- **Core Synchronizer Modularity (#177)**:
  - Streamlined `lib/synchronizer.js` to 559 lines (below the 600-line modularity threshold) by delegating `refsFor` and `performHistoryRollback` to `synchronizer-helpers.js`.
  - Consolidated sub-facade exports for prober and config transfer.
  - Fixed unquoted webhook test event name in synchronizer facade.

### Style & UI
- **Native DSH Chevron Icon Integration (#178)**:
  - Integrated DSH core `IconChevronDownOutline14` from `@deepseek-ai/dsh-client-ui-primitives` for settings card accordion with seamless SVG fallback.

## 0.5.0 — 2026-09-27

### Added
- **External Diff Webhooks & Event Dispatch (#166, PR #167)**:
  - Added outbound HTTP POST webhook dispatch and Cordis event dispatch for model lifecycle updates (`model.added`, `model.deprecated`, `model.removed`, `price.changed`).
  - Added optional HMAC-SHA256 signature verification headers (`x-hub-signature-256`, `x-signature`).
  - Integrated with `dsh-plugin-notify` service when available for in-system notifications.
  - Added webhook test route `POST /api/dsh-model-sync/webhook/test` and interactive test trigger in Settings UI.
- **Smart Virtual Aliases & Auto-Fallback Chains (#168, PR #169)**:
  - Added dynamic model aliases with `@` prefix (`@fast`, `@cheap`, `@best-code`) and target fallback chains (`targets: string[]`).
  - Implemented health and circuit breaker awareness: automatically skips unhealthy models and providers with open circuits during fallback resolution.
  - Added strategies for lowest latency (`fastest`), lowest token cost (`cheapest`), and code/reasoning capability ranking (`best-code`).
  - Exposed resolution endpoint `GET /api/dsh-model-sync/aliases/resolve` and programmatic API `synchronizer.resolveAlias()`.
  - Added live alias resolution preview and tester in Settings card.
- **Reference Pricing Database Enrichment (#170, PR #171)**:
  - Added canonical per-token rate reference database for providers without pricing metadata in `/models` (OpenAI, Anthropic, Groq, Mistral, xAI, DeepSeek, Google).
  - Automatically enriches model catalog during normalization with `pricing.source = 'reference'`.
  - Enables cost filtering (`maxPricePerMillion`) and `@cheap` alias resolution across major API-key providers.

## 0.4.9 — 2026-09-27

### Fixed
- **Command Code Catalog Restoration (#162)**: `setModelSelection` for `commandcode` now correctly restores all available catalog models into `visibleModels` when the selection is cleared (`selectedModels: []`), avoiding unintended hiding of all models.
- **Resilient Slot Registration (#163)**: Wrapped UI slot registrations in `lib/client.js` with a fallback to `ctx.slots.register` when `ctx.slots.inject` is unavailable, ensuring cards render across all DSH core builds.

### Documentation
- **Design Contract Tracking (#164)**: Updated `docs/design/DESIGN.md` release status to track current features and added contract sections 6.23 and 6.24.

## 0.4.8 — 2026-09-25

### Fixed
- **Locale Registration Disposer (#160)**: `apply()` in `lib/client.js` now returns the idempotent disposer returned by `ctx.locale.register()`, properly unregistering dictionary namespaces during plugin unload/HMR and preventing stale dictionary reuse or name collisions on subsequent `apply()`.

## 0.4.7 — 2026-09-24

### Performance & Reliability
- **Policy Filter Fast-Path (#153)**: Added early return in `filterModels` when no active policy rules (include/exclude patterns, capability constraints, pricing or context limits) are defined, eliminating regex compilation and array iteration during default discovery runs.
- **Updater Cache Bypass on Fresh Check (#154)**: Integrated `resetLatestCache()` into `registerPluginUpdater` GET/HEAD routes triggered by `fresh=1` query parameter or `Cache-Control: no-cache` header. UI update checks now reliably fetch the latest npm registry version without waiting for the 10-minute cache TTL.
- **Package Assets Completeness**: Explicitly included localized `README.zh.md` and `README.ru.md` in npm package manifest.

## 0.4.5 — 2026-09-20

- **Adapter Selection Precedence**: Fixed adapter selection in registry so built-in provider adapters take precedence over generic OpenAI-compatible adapter when a default `baseURL` is present in the profile, ensuring Command Code uses its dedicated catalog endpoint rather than falling back to 404.

## 0.4.6

### Fixed
- Settings no longer wait on the removed settingsScope service. The client uses configForms (#155).

## 0.4.4 — 2026-09-20

- **Command Code Model Management (#151)**: Added `commandcode` provider support with live catalog discovery from `https://api.commandcode.ai/provider/v1/models` (71 models), model allowlist management (`modelSelections.commandcode`), and automatic synchronization to `llm-commandcode.visibleModels`.
- **ClineBot Subscription Plan Adapter (#151)**: Added dedicated `clinebot` provider adapter in `PROVIDER_ADAPTERS` querying `/users/me/plan` with bearer key and parsing `features.included` to expose only the 11 active ClinePass subscription models, preventing generic discovery from querying `/models` which leaked 446 OpenRouter models.

## 0.4.3 — 2026-09-19

- **Settings reachable again on the plugin's own page**: the current core
  (0.1.6-alpha.2) renders a plugin's configuration page only for entries registered
  in the plugin-list seat `plugins.item` — that is how `dsh-agentrouter` and
  `dsh-agent-orchestrator` show their settings, while the row seat and the legacy card
  alone leave the page without the form. The view-aware card is now registered there
  too (`id: 'dsh-model-sync'`, order 60, static label); both older seats stay as
  fallbacks.

## 0.4.2 — 2026-09-19

- **Settings reachable again**: the card registered into `settings.plugin.item`, a
  slot the current DSH core (0.1.6-alpha.2) no longer renders, so the plugin's
  settings were unreachable. The surface now registers into the Plugins page row
  seat `plugins.row.config`, keyed `@goodandready/dsh-model-sync#dsh-model-sync`
  (`rowConfigKey(package, rowId)`): the plugin's row gains a configure control whose
  page is the settings form (`view: 'page'`, open and without our card chrome — the
  host page draws the title, icon, crumb and padding) plus a one-line state for
  `view: 'summary'`. The legacy seat stays registered as a fallback for older cores.

## 0.4.1 — 2026-09-18

- **Groq & Minijinja Template Compatibility**:
  - Automatically configured `compat.supportsDeveloperRole: false` for open-source model families on Groq (`qwen/*`, `meta-llama/*`, `llama/*`, `mistral/*`, `mixtral/*`, `gemma/*`, `deepseek/*`) as well as the native `deepseek` provider.
  - Resolves upstream HTTP 400 `failed to template request: minijinja: rendering failed: raise_exception: Unexpected message role` when `@earendil-works/pi-ai` invokes reasoning-capable models.
  - Preserves explicit user overrides in `settings.yaml` (e.g. custom `chatTemplateKwargs` or manual role preferences).
- **Catalog Feature & Modality Mapping**:
  - Parsed `supported_features` (`tools`, `reasoning`) from Groq `/openai/v1/models` catalog into `capabilities.tools: true` and `capabilities.reasoning: true`.
  - Mapped `input_modalities: ["text", "image"]` into model `input: ['text', 'image']`.
- **Non-Destructive Reconcile Merging**:
  - Enhanced `reconcileModels` with deep merging for `capabilities`, `compat`, and `input`, ensuring existing manual model settings and customizations are never overwritten during catalog sync.

## 0.4.0 — 2026-09-17

- **One-Click Updater from Settings Card (`lib/updater.js`)**:
  - Direct update check and one-click npm upgrade directly from the DSH settings card.
  - SemVer 2.0.0 and prerelease comparison, loopback/same-origin security checks, and explicit restart requirement notice.
  - Automatic route unregistration on plugin unload via Cordis `ctx.effect`.
- **Write Route Hardening & Security Audit (`lib/security.js`)**:
  - Enforced loopback IP verification (`127.0.0.1`, `::1`, `::ffff:127.0.0.1`) and valid host origin on all mutating HTTP endpoints.
  - Eliminated silent empty catch blocks with structured debug-level diagnostic logging.
- **Explicit Client Injections**:
  - Declared required DSH client service modules in `package.json` (`dsh.client.inject`: `@deepseek-ai/dsh-client-locale`, `@deepseek-ai/dsh-client-ui-slots`, `@deepseek-ai/dsh-client-ui-settings`).
- **100% Design Token Compliance**:
  - Replaced all hardcoded `rgba()` styling in `lib/client.js` with official CSS design tokens (`--dsw-alias-state-*`, `--dsw-alias-bg-*`, `--dsw-alias-border-*`).
- **Modular Synchronizer Decomposition**:
  - Decomposed monolithic synchronizer into dedicated focused modules (`lib/synchronizer-helpers.js`, `lib/synchronizer-transfer.js`, `lib/synchronizer-prober.js`), keeping `synchronizer.js` well below the 600-line guideline.
- **Clean Distribution Bundle**:
  - Removed internal planning artifacts and legacy test tarballs; verified package size < 70 KiB packed, with no files exceeding 256 KiB.

## 0.3.11 — 2026-09-10

- removed top-level sidebar fallback (`settings.section`) to keep UI clean and consistent with DSH standards (Settings → Plugins → Plugin Settings);
- safe Cordis service access via `ctx.get(...)` with fallback to direct proxy access (`ctx.settings`, `ctx.llm`) to prevent silent failures on core variants;
- updated design contract and documentation.

## 0.3.10 — 2026-09-08

- deduplicated UI polling between active settings card and section view;
- paused UI polling when browser tab is hidden (`document.hidden`);
- added fast catalog diff comparison shortcut in synchronization engine;
- pruned unused helper functions and refined repository `.gitignore`.

## 0.2.14 — 2026-08-25

- dry-run now renders an explicit per-provider diff preview with a separate apply action;
- the model picker can filter the current catalog by normalized capabilities without changing the saved allowlist until it is explicitly applied.
- the settings card now follows the shared DSH card geometry and theme tokens (12px radius, 14px/16px header spacing, 15px title, and bordered body).

## 0.2.13 — 2026-08-25

- matched the DSH settings-card pattern: native list item structure, standard show/hide labels, and the same SVG chevron behavior;
- moved Model Sync from the crowded settings sidebar into a collapsible Plugins settings card with a safe legacy fallback;
- credential diagnostics load on opening the section and no longer report missing providers before the check completes;
- show the full discovered model catalog count instead of the selected allowlist count;
- show enabled/total counts and a `+N` suffix for models added by the latest discovery;
- expand model selection and policy editors directly inside the active provider row;
- rename the policy action to “Manual model selection” / “Ручной выбор моделей”.

## 0.2.10 — 2026-08-25

- polished the Model Sync settings UI into responsive theme-aware cards;
- grouped controls, actions, notifications, credentials, history, and provider editors for clearer scanning;
- kept model discovery, selection, policy, and apply behavior unchanged while improving the visual hierarchy.

## 0.2.9 — 2026-08-25

- added history and diff APIs for comparing synchronization revisions;
- added model lifecycle classification and safe apply/remove handling;
- added credential diagnostics and rotation-reference visibility without exposing secrets;
- added persisted sync reports, bounded deduplicated notifications, and read/ack APIs;
- added a validated declarative provider adapter registry with explicit runtime adapters,
  endpoint/auth/schema diagnostics, and backward-compatible built-ins.

## 0.2.8 — 2026-08-25

- normalized explicit model metadata, capability flags, pricing, and provider tags;
- added bounded timeout/retry/backoff, concurrency limits, and per-provider circuit breakers;
- added read-only provider health probes and a dedicated health API/UI action;
- added persistent include/exclude/capability policies with full-catalog caching;
- added opt-in per-provider scheduling with interval, TTL, jitter, and last/next status.

## 0.2.7 — 2026-08-24

- full discovered model catalogs are cached separately from modelSelections;
- the picker can restore the full last-known catalog after a restart without
  widening the active llm-pi-ai provider catalog;
- dry-run remains read-only and does not persist the cache;
- added regression tests for persistence, restart restoration, and dry-run safety.

# Changelog

## 0.2.6 — 2026-08-24

- frozen snapshots из scope.get() и watcher теперь клонируются перед Schema.resolve;
- устранено падение boot с Cannot assign to read only property при сохранённом выборе моделей.

## 0.2.5 — 2026-08-24

- Settings service привязывается синхронно до создания synchronizer, без окна CONFIG_UNAVAILABLE после старта;
- fallback через ctx.inject сохраняется для позднего подключения провайдера настроек.

## 0.2.4 — 2026-08-24

- base-конфиг настроек клонируется перед регистрацией схемы, чтобы frozen DSH config корректно принимал allowlist;
- устранена ошибка Cannot assign to read only property при первом сохранении выбора моделей.

## 0.2.3 — 2026-08-24

- writer выбора моделей теперь корректно подключается после асинхронной инициализации Cordis Settings;
- сохранение allowlist больше не возвращает CONFIG_UNAVAILABLE в штатном DSH runtime.

## 0.2.2 — 2026-08-24

- подключение namespace настроек переведено на штатный DSH Settings API через ctx.inject(['settings']);
- выбор моделей сохраняется в настройках DSH;
- при ошибке записи каталога allowlist откатывается, чтобы конфигурация не расходилась с каталогом;
- добавлены регрессионные тесты для wiring и атомарности.

## 0.3.0 - 2026-08-26

- Model info convenience: tags/description, docs link, diff preview, firstSeen/lifecycle/NEW, search/filter/sort, auto-source truth, notifications, cached fallback (#74-86)

## 0.3.1 - 2026-08-27

- feat: 0.3.1 model info extras (#89-96)
  - badge +N on card header
  - per-provider autoApply
  - prices in/cache/out
  - try button per model
  - flagship/cheapest tags, health latency, offline cache
