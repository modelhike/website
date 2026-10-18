# ModelHike — Own the WHAT. Automate the HOW.

AI is stealing your time. Your spec is still a prompt. Every run, AI interprets it again — a different guess each time.
Source shouldn't be prompt-guessed. **Make it compiled.**

## The problem
Your app's behavior is hidden in your code. One rule. Five files. No single place to read it.
When can a subscription be cancelled? Ask five files. The decision is buried.
And AI makes it worse. Code got cheaper. Your attention didn't.

## The answer
Source Code has a missing counterpart. Meet the Source Model.
WHY is Intent (purpose). WHAT is the Source Model (domain, relationships, behavior). HOW is Source Code (implementation).
Typed. Versioned. Validated. Compiled. Kept for the next change.
The Subscription model even holds the Cancellation Rules block (@ input / @ output / rule → when / then) — the rule, in one place. One rule. One place. Readable and compilable.

## Why not specs
Spec-driven dev has the right intent. And the wrong implementation. It made the spec the source of truth, then asked AI to guess the code.
Three flaws:
1. **The spec is prose. Prose is ambiguous.** Natural language leaves the HOW open to interpretation. If implementation details are still debatable, the foundation is already weak.
2. **The AI is non-deterministic.** Same spec, same model, two runs: two codebases, two different bugs.
3. **The human is the bottleneck.** Every generated diff, reviewed line by line, by an exhausted senior at 4:47pm on a Friday.
Prose in. LLM guess out. Different every time. Three flaws, compounding. So what fixes all three?

## The contrast
Spec-driven vs Model-Native. Same goal. A better way for the AI-era.
Spec-driven: Spec → AI interprets → Code. Interpreted. Regenerated. Re-reviewed.
Model-Native: Source Model → Compiler + Blueprints → Code. Validated. Compiled. Reviewed once.
Stop treating the spec as instructions for AI. Start treating it as source.

## The idea
Welcome to Model-Native Development.
ModelHike fixes all three — by moving up from source code to the Source Model.
- **Declaration, not prose.** (fixes: ambiguity) Stop describing your app in English and hoping AI reads it right. Define entities, APIs, relationships, and rules precisely in one typed DSL.
- **Compilation, not generation.** (fixes: drift) Same model + blueprint → same output. Auditable. Reproducible. Shippable.
- **Review at the source.** (fixes: the bottleneck) Review a few lines of model change, not hundreds of generated files.
- **AI in the loop.** (keeps AI where it helps) AI in your editor drafts and refines the model through MCP. The compiler handles the rest: grounded, repeatable, reviewable.
Not a planning doc. Not a stale diagram. Not a discarded prompt. The same model card rides a timeline: drafted → generated → rule changed → re-targeted.
A model that outlives your code.
Model what's meaningful. Code what's necessary. Automate what's repeatable.
No code cage. Output is real source code you can read, test, and change.

## Meet ModelHike — how it works
ModelHike is the markdown-like language for application modelling. You write the Source Model. Blueprints compile it into real, readable code.
Own the WHAT. Automate the HOW. 38 lines in. 1,418 lines out.

Recorded output (build artifacts excluded): a 38-line `.modelhike` model (Flight + Station, #blueprint(api-springboot-monorepo)) compiles into 37 files / 1,418 lines — 20 Java classes, a GraphQL schema, Gradle config, Docker files, HTTP request files, PlantUML docs.
Annotations on the real model: `#blueprint(…)` target tag · `**`/`*` required · `-` optional · `Reference@Station` typed relationship.

## Portability
The model stays. The technology can change. Same model. Different blueprint.
NestJS/TypeScript (REST · CQRS · MongoDB) and Spring Boot/Java (GraphQL · WebFlux · MongoDB) today. More coming soon…
Own your business logic. Not just your codebase.

## Your move
Your spec was a prompt. Make it a Source Model.
Clone it. Build it. Validate your first model.
Open source. Real code. No code cage.

```
git clone https://github.com/modelhike/modelhike
cd modelhike && swift build
printf '===\nAPIs\n====\n+ Billing\n\n=== Billing ===\n\nSubscription\n============\n* _id: String\n* name: String\n' \
  | .build/debug/modelhike validate --input -
```

Swift 6 · macOS, Linux, Windows · MIT

Links: [GitHub](https://github.com/modelhike/modelhike) · [Language](/language.html) · [FAQ](/faq.html)
