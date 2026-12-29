# Questions engineers actually ask.

**FAQ · Direct answers. No hedging.**

**Isn't this just spec-driven development?**
Same goal, a stricter contract. It shares the idea of defining requirements before coding. Specifications can already be formal or executable. ModelHike's distinction is a typed, versioned Source Model with tooling for validation, model exploration, dependency analysis, and blueprint-based generation. The model stays useful after the first generation.

**Why not use AI to generate the code directly?**
For behavior outside the model's coverage, you should; AI is excellent at exploration and judgment. But settled decisions — API structure, DTOs, persistence wiring, standard CRUD — don't benefit from being re-derived probabilistically each run. ModelHike splits the work: AI helps define the model; the compiler applies rules it already knows.

**Isn't source code already the source of truth?**
Yes, for what the code actually does. But understanding one business decision may require tracing several files and framework conventions. A Source Model makes modeled definitions explicit and reviewable alongside the code, not a replacement for checking it.

**How is ModelHike different from UML and Model Driven Architecture?**
It builds on model-driven ideas rather than claiming to have invented them. Its approach is a Markdown-inspired text language, versioned in your repository, with a JSON-native CLI and framework-specific blueprints. The important tradeoff is scope: model what becomes clearer, and leave complexity in code.

**How is ModelHike different from a business rules engine?**
Rules engines evaluate or execute specific kinds of rules at runtime. ModelHike models broader application structure — entities, relationships, APIs, declared behavior — and compiles it into application source code. It's a generator of applications, not a runtime evaluator of rules.

**Does ModelHike replace application programming?**
No. Domain algorithms, infrastructure details, and stack-specific techniques stay in ordinary code — that's the design, not a gap. Model what benefits from explicit semantics; code what's better expressed imperatively.

**Can I write custom algorithms?**
Yes. Use conventional code for algorithms and behavior outside blueprint coverage. The DSL also supports method declarations and logic blocks; whether those become executable code depends on the target blueprint.

**How much of the application can it model?**
Application structure and declared behavior: containers, modules, entities, properties, references, methods, and API declarations. Coverage depends on the model features and the target blueprint; anything outside coverage stays in code.

**Can it guarantee correctness?**
No. Typed models reduce ambiguity for modeled concepts, and validation catches structural and semantic errors early — but nothing makes an incorrect specification correct. Tests and review remain essential.

**Does deterministic compilation eliminate code review?**
No. Review the modeled decision, check the generated code, and test its behavior. Established blueprints can make repetitive changes easier to review; determinism alone does not prove correctness or reduce review effort.

**What happens if the model is wrong?**
Validation catches some structural and semantic errors. A valid model can still describe the wrong application, and generation will not correct that. Review the model and test the resulting software.

**Can I modify the generated code?**
Yes. No code cage: it's conventional source you can read, test, and customize. Direct edits aren't guaranteed to survive regeneration. Preserve recurring changes through the model or blueprint where available; AI can assist that work, but reconciliation is not automatic.

**Can I switch frameworks?**
That's the architecture's purpose: models are separate from blueprints. Targets have different capabilities; a model preserves modeled application definitions, but it does not eliminate migration work.

**What public project blueprints are available?**
Three public project blueprints are available: `web-react-app` for a React/Vite frontend, `api-nestjs-monorepo` for a NestJS API, and `api-springboot-monorepo` for a Spring Boot API. NestJS and Spring Boot are the API targets. Live Lab uses additional internal WASM runtime targets, not standalone project blueprints.

**How does ModelHike work with AI agents?**
The non-interactive `modelhike` CLI supports `--format json` for structured results. Agents can draft a model, validate it, review diagnostics, preview changes, and generate files; a developer reviews important decisions.

**Is ModelHike open source?**
Yes — MIT licensed, developed in the open on GitHub.

**What is Model-Native Development?**
Treating the application model as a first-class engineering artifact across the lifecycle: typed, versioned, machine-readable, and used for validation, exploration, impact analysis, and generation — not a planning document discarded when coding starts.

**When is a separate Source Model not worthwhile?**
Throwaway prototypes, single-endpoint utilities, unexplored domains in heavy flux, and apps whose complexity is purely algorithmic gain little from a modeling layer. The model earns its keep when structure, relationships, and change over time dominate — as in real business applications.

**What's in it for the business?**
Business knowledge in versioned, reviewable artifacts instead of buried in code. Review business-level changes without reading every diff. Automate repeatable structure through blueprints. Reuse proven patterns. Keep the option to change frameworks or platforms. No ROI claims — the value is safer, more understandable change.

**What's next for ModelHike?**
Richer outcome and constraint modeling: describing what the business promises — a payment authorized, a refund within limits — without prescribing every algorithm. This is the direction of the project, not a shipped feature.

**How do I install the CLI?**
Install Blood 0.0.25, then run `brew install modelhike/tap/modelhike`. Blood is needed to build the CLI during installation, not to run the installed binary. Homebrew supports macOS 15+ on Apple Silicon and Linux x86-64/arm64 through Homebrew on Linux; use WSL on Windows. See [Install](index.html#start) with Homebrew for the command and platform details.

**Can I try ModelHike without installing it?**
Yes. [Live Lab](https://docs.modelhike.com/lab/) uses WebAssembly to run the same ModelHike engine in your browser. Edit HelpDesk, review diagnostics and verification evidence, simulate behavior, and preview generated files.

## Try ModelHike on your next change.

[Install](index.html#start) with Homebrew · [Explore the DSL](language.html)
