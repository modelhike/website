# Your spec is still a prompt.

**AI is stealing your time.** Every run, AI interprets the spec again—a different guess each time. Source should not be prompt-guessed. Make it compiled.

[Try Live Lab](https://docs.modelhike.com/lab/) · [Install with Homebrew](https://docs.modelhike.com/quickstart/)

## Your app's behavior is hidden in your code.

One rule. Five files. No single place to read it. A subscription cancellation decision can be scattered across a route guard, service logic, schema, end-to-end test, and billing configuration. Code got cheaper; your attention did not.

## Source Code has a missing counterpart.

### Meet the Source Model.

Code says HOW. The Source Model says WHAT: typed, versioned, validated, compiled, and kept for the next change. Today, ModelHike models structure, relationships, and operations. Richer outcome and constraint modeling is a project direction, not a shipped feature.

```modelhike
Subscription
============
** id: ID
* owner: Reference@Customer
* status: String
- cancelledAt: Date

Cancellation Rules
??????????????????
@ input:: subscription: Subscription
@ output:: canCancel: Boolean

rule activeOnly
| when: subscription.status == "ACTIVE"
| then: canCancel = true

rule notActive
| when: otherwise
| then: canCancel = false
```

One rule. One place. Readable and compilable.
The page separates **Intent** (WHY), the **Source Model** (WHAT), and **Source Code** (HOW).

## Spec-driven dev has the right intent. And the wrong implementation.

Spec-driven development puts requirements before implementation, but a specification interpreted by an AI is not the same as one understood by a compiler. Interpretation leaves implementation decisions open; the same spec can produce different code and bugs.

- Natural language leaves the HOW open to interpretation.
- The same spec can lead to different implementations and bugs.
- Reviewing every generated diff line-by-line makes people the bottleneck.

## Spec-driven vs Model-Native.

Same goal. A better way for the AI era.

| Spec interpreted | Source Model compiled |
| --- | --- |
| Spec → AI interpretation → Source Code | Typed Source Model → Compiler + blueprints → Source Code |
| Interpreted, regenerated, re-reviewed | Validated, compiled, reviewed at the source |

Stop treating the spec as instructions for AI. Start treating it as source.

## Welcome to Model-Native Development.

ModelHike moves up from source code to the Source Model:

- **Declaration, not prose:** Stop describing your app in English and hoping AI reads it right. Define entities, APIs, relationships, and rules precisely in one typed DSL.
- **Compilation, not generation:** Same model + blueprint → same output. Auditable. Reproducible. Shippable.
- **Review at the source:** Review a few lines of model change, not hundreds of generated files.
- **AI in the loop:** AI in your editor drafts and refines the model. The non-interactive CLI returns structured JSON; the compiler handles the rest: grounded, repeatable, reviewable.

The model can carry a decision forward: drafted with AI, generated, changed as a business rule evolves, then re-targeted as technology changes. It is not a planning document, discarded prompt, or stale architecture diagram.

Model what is meaningful. Code what is necessary. Automate what is repeatable. Generated output is real source code you can read, test, and change; direct edits may not survive regeneration.

## Own the WHAT. Automate the HOW.

ModelHike is a Markdown-like language for application modelling. You write the Source Model; blueprints compile it into real, readable code.

The homepage's recorded Flight/Station example uses a 38-line model and `api-springboot-monorepo`. Fresh CLI output contains **38 UTF-8 text/source files, 1,458 newline-terminated lines, and 21 Java files**. Counts exclude the binary Gradle wrapper and build outputs.

## The model stays. The technology can change.

The interactive visual compares the two API targets:

| API target | Stack and example output |
| --- | --- |
| `api-nestjs-monorepo` | NestJS, TypeScript, REST, CQRS, MongoDB |
| `api-springboot-monorepo` | Spring Boot, Java, GraphQL, WebFlux, MongoDB |

`web-react-app` is a separate React/Vite/TypeScript frontend target. These are the three public project blueprints.

Own your business logic, not just your codebase.

## Meet the model in motion.

[Live Lab](https://docs.modelhike.com/lab/) runs the real ModelHike engine as WebAssembly in your browser. Edit HelpDesk, run verification, inspect evidence, simulate a lifecycle, and preview generated files—without installing the CLI.

[Explore Labs](https://modelhike.com/labs.html)

## Your spec was a prompt. Make it a Source Model.

Install the CLI. Validate your first model.

```sh
brew install modelhike/tap/modelhike
```

Homebrew uses Blood 0.0.25 to build the CLI; once installed, ModelHike runs without it. Supported on macOS 15+ (Apple Silicon) and Linux x86-64/arm64; on Windows, use WSL. [See setup](https://docs.modelhike.com/quickstart/).

[Install with Homebrew](https://docs.modelhike.com/quickstart/) · [Explore the DSL](https://modelhike.com/language.html) · [Read the FAQ](https://modelhike.com/faq.html) · [GitHub](https://github.com/modelhike/modelhike)

Open source. Real code. No code cage.

## Links

- [Documentation](https://docs.modelhike.com/)
- [Quickstart](https://docs.modelhike.com/quickstart/)
- [Homebrew tap](https://github.com/modelhike/homebrew-tap)
