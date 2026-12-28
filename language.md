# A language for WHAT. Blueprints for HOW.

ModelHike is a typed application modeling language and compiler. Lightweight, Markdown-inspired syntax defines application structures and supported behavior. The compiler validates models and turns supported declarations into conventional source code through framework-specific blueprints.

Readable enough to discuss. Precise enough to compile.

## The syntax at a glance

```modelhike
===
Billing APIs   #blueprint(api-nestjs-monorepo)
====
+ Billing

=== Billing ===

Subscription
============
** _id: String
*  plan: Plan
*  owner: Customer
*  startDate: Date
-  cancelledAt: Date
~  cancel(): void
~  renew(months): Subscription
```

The syntax excerpt omits the `Plan` and `Customer` definitions; a runnable model defines every referenced type.

- `**` marks the record identity.
- `*` marks a required property; `-` marks an optional property.
- `~` declares a method signature.
- `===` declares containers and modules; `+` declares a module in a container.
- `#blueprint(…)` assigns the generation target.

## Define. Validate. Inspect. Compile. Extend.

1. **Define** application concepts and supported behaviors in the modeling language.
2. **Validate** supported structural and semantic rules with compiler diagnostics.
3. **Inspect** entities, operations, dependencies, and generated artifacts.
4. **Compile** supported definitions into source code using implementation blueprints.
5. **Extend** with conventional code for algorithms and behavior better expressed imperatively.

## The pipeline

The model load path is shared by every command:

1. **Discover** `.modelhike` files.
2. **Load** them into the in-memory model.
3. **Hydrate** post-load refinements and annotation cascades.
4. **Validate** semantic rules and produce structured diagnostics.
5. **Render** the blueprint's templates and scripts.
6. **Persist** generated files to the output directory.

## CLI examples

The Smart CLI is non-interactive: human-readable by default, structured output with `--format json`, stdin via `--input -`, and no prompts.

### Validate

```sh
printf '===\nAPIs\n====\n+ Billing\n\n=== Billing ===\n\nSubscription\n============\n* _id: String\n* owner: CustomerProfile\n' \
  | modelhike validate --input -
```

An unresolved `CustomerProfile` produces diagnostic `W301`. Fix the model, or let `modelhike fix` attempt supported corrections first.

### Preview and generate

```sh
modelhike dry-run --input model.modelhike \
  --blueprint api-nestjs-monorepo --container APIs
modelhike generate --input model.modelhike \
  --blueprint api-nestjs-monorepo --container APIs --output ./generated
```

`dry-run` previews the output tree without writing files. Without `--output`, generated files go to `./modelhike-output`. When using `--blueprint`, pass a target with `--container` or `--system-view`.

### Explain and inspect

```sh
modelhike explain --input model.modelhike
modelhike what-depends-on Payment --input model.modelhike
modelhike inspect Subscription --input billing.modelhike
```

`explain` summarizes containers, entities, APIs, and relationships. `what-depends-on` reports reverse dependencies and rename/remove impact. `inspect` shows the selected model element.

### Fix and preflight

```sh
modelhike fix --input model.modelhike --codes W301
modelhike preflight --input model.modelhike \
  --blueprint api-nestjs-monorepo
```

`fix` attempts supported auto-fixes and returns corrected model text with an audit trail. `preflight` checks validation state, module references, and blueprint assignment.

Exit codes: `0` success, `1` warnings, `2` errors, `3` parse failure, `4` generation failure. Install the CLI with [Homebrew](https://brew.sh/) and follow the [installation guide](https://docs.modelhike.com/quickstart/). Outputs above are transcribed from reference docs unless marked as recorded.

## One CLI for people and automation

The non-interactive `modelhike` CLI returns human-readable output by default and structured JSON with `--format json`. Agents and CI can validate, preview, generate, and inspect models without a separate server.

| Command | What it does |
| --- | --- |
| `modelhike validate --input model.modelhike --format json` | Returns structured diagnostics with stable codes and source locations. |
| `modelhike preflight --input model.modelhike --format json` | Checks generation readiness, module references, and blueprint assignment. |
| `modelhike dry-run --input model.modelhike --container APIs --format json` | Previews generated files and the output tree without writing. |
| `modelhike generate --input model.modelhike --container APIs --format json` | Generates files and returns a JSON manifest. |
| `modelhike what-depends-on Payment --input model.modelhike --format json` | Reports reverse dependencies and rename/remove impact. |

## Blueprints

A blueprint is a folder of templates and scripts that compiles a model into a specific stack. Add your own with `--blueprints <path>`.

| Public project blueprint | Stack | Generated surface |
| --- | --- | --- |
| `web-react-app` | React, Vite, TypeScript | Frontend types, mock data, model-driven services and views |
| `api-nestjs-monorepo` | NestJS, TypeScript | REST APIs, CQRS, MongoDB, validation and tests |
| `api-springboot-monorepo` | Spring Boot, Java | GraphQL APIs, reactive WebFlux, MongoDB and Gradle |

These are the three public project blueprints. Live Lab uses additional internal WASM runtime targets that are not standalone project blueprints. A model preserves your definitions; it does not make frameworks identical.

## The spec became the source of truth. But the AI still has to guess.

Spec-driven development puts requirements and design decisions before implementation. But a specification interpreted by AI is not the same as one understood by a compiler. Interpretation leaves implementation decisions open; probabilistic generation can produce different implementations from the same requirements.

```text
Spec interpreted: Specification → AI interpretation → Source Code
Spec compiled:    Typed Source Model → Compiler + blueprints → Source Code
```

## Fix the source. Not the symptoms.

When requirements change, update the supported Source Model, validate it, compile it, and verify the result rather than relying on repeated interpretation:

1. **Model before:** the existing `Subscription` entity.
2. **The change:** add one optional `pausedAt` date.
3. **Validate:** run structural and semantic checks.
4. **Compile:** generate with `api-nestjs-monorepo` for the `Billing APIs` container.
5. **Inspect impact:** inspect the generated entity and validation definitions; exact output depends on the blueprint.
6. **Still yours:** behavior, tests, and review remain engineering work.

The richer rule “a refund never exceeds the original charge” is a roadmap direction, not an executable feature today; such rules currently live in code and tests.

## Prompts propose. Compilers enforce their rules.

AI is useful for exploration and proposing solutions; a compiler applies rules that have already been defined. Agents can drive the loop: draft → validate → diagnose → fix → explain → approve → generate. Structured JSON diagnostics carry stable codes and source locations; developers approve important decisions.

Deterministic means repeatable output from fixed model, blueprint, toolchain, and configuration inputs. It does not make an incorrect specification correct.

## From modeling structure to modeling outcomes.

Application types and relationships are a foundation; business software exists to produce outcomes such as authorizing a payment, fulfilling an order, cancelling a reservation, or respecting refund limits. ModelHike is evolving toward richer outcome and constraint modeling without prescribing every implementation algorithm.

Roadmap: outcome/constraint modeling, a VS Code extension, and a plugin system.

## Compile the WHAT. Automate the HOW.

ModelHike — Own the WHAT. Automate the HOW.

[Install the CLI](https://docs.modelhike.com/quickstart/) · [Open Live Lab](https://docs.modelhike.com/lab/) · [Read the FAQ](https://modelhike.com/faq.html) · [GitHub](https://github.com/modelhike/modelhike)

[Documentation](https://docs.modelhike.com/) · [Labs](https://modelhike.com/labs.html) · [Homebrew tap](https://github.com/modelhike/homebrew-tap)
