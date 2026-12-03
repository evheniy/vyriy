# Vyriy Package Agent Guide

Keep this package or project calm, explicit, reusable, and easy to maintain. Read its README, manifest, configuration, and tests before changing behavior. Use the actual package names, supported runtimes, directory layout, and scripts defined by the project. Apply specialized sections only when they match the package or project purpose and its configured tooling and documentation contract.

## Package Principles

- Keep packages small, explicit, typed, documented, tested, and easy to reason about.
- Prefer calm reusable contracts over project-specific shortcuts.
- Keep every package responsible for one clear capability or closely related capability group.
- Keep public APIs small and intentional.
- Prefer SSR-friendly, SSG-friendly, and runtime-agnostic code paths.
- Avoid hidden framework, CMS, browser, filesystem, network, or cloud assumptions unless they are the package contract.
- Add packages only when they reduce real complexity, clarify boundaries, or improve reuse.
- Prefer the option that is simpler to explain, easier to evolve, and calmer to maintain.
- Grow package functionality in small, calm, reviewable steps that are easy to test and continue.
- Prefer designs that support localization, versioning, and replaceable CMS integrations without coupling consumers to one content source.
- When infrastructure choices are open, prefer AWS managed/serverless services; use Fargate when a container workload needs it. Keep cloud assumptions out of packages whose contract is runtime-agnostic.

## Applying Website Guidance

The English documentation, articles, and examples at [vyriy.dev](https://vyriy.dev/) provide architectural context. Apply their guidance to the relevant package or preset; examples are not a requirement to add every runtime or integration to every package.

- Verify website examples against current source, manifests, tests, and generated output before turning them into instructions. Published CLI packages, website examples, and this checkout can differ.
- Preserve this repository's validation contracts when articles show illustrative alternatives, including older examples that disable coverage or lower thresholds.
- Read toolchain versions from `package.json` and the project's version files rather than copying version numbers from articles.

## Application And Preset Boundaries

- In generated applications, put reusable behavior and typed contracts in `packages/*`; keep `workspaces/*` as thin runtime, build, or deployment composition points.
- Share tooling through thin local configs that extend the existing Vyriy configs. Keep overrides explicit and limited to real project needs.
- Keep environment parsing at an explicit boundary. Distinguish public asset/API origins from server ports and runtime-only configuration.
- Keep starter assets local and deterministic; scaffolding and builds must not download required starter media from the live website.
- Use `vs` from `@vyriy/static` to preview and check generated static output when applicable.

## Standard Package Shape

Follow an existing ordinary runtime package in the project when adding a similar package. Use the following shape when no suitable local example exists.

Expected files for a typical package:

- `README.md`
- `doc.mdx` when it is part of the documentation contract
- `index.ts`
- `index.test.ts` when public re-exports need coverage
- `package.json`
- `<package>.ts`
- `<package>.test.ts`
- `types.ts` when public shared types are part of the package contract

Use the existing shared build configuration and output layout. Add package-local build configs only for a real special-purpose build shape. Configuration-only packages need not follow the ordinary runtime package layout.

## File Responsibility

- Prefer one exported runtime method, component, helper, class, or factory per production file when it stays readable.
- Keep types in `types.ts` or focused type files when they are public, reused, or make runtime code noisy.
- Keep implementation code separate from type-only contracts when that improves readability or reuse.
- Prefer one matching test file per production file, for example `feature.ts` and `feature.test.ts`.
- Use focused folders when behavior naturally splits into several related files.
- Inside focused folders, prefer short file names because the folder path already carries part of the meaning.
- Keep `index.ts` as a public re-export surface only. Do not place implementation logic in it.
- Keep constants near the code that owns them unless they are shared, clarify intent, or reduce repeated noise.
- Avoid exporting internal helpers only to make tests easier.

## Imports And Exports

- Use relative import and export specifiers that match the package module style.
- Use `.js` relative specifiers in TypeScript source for ESM/NodeNext packages.
- Re-export every public runtime export from the package public entry point.
- Re-export public types with `export type`.
- Add or update `index.test.ts` when public exports change.
- Do not hand-maintain package `exports` maps in source manifests unless the package has a real custom publishing need.

Example:

```ts
export * from './feature.js';
export type * from './types.js';
```

## Package Manifest

Keep source `package.json` files minimal. When the project generates publishing metadata, let its distribution tooling own that metadata.

Typical runtime package fields:

- `"private": true` for internal packages or source workspace manifests whose distribution build generates a publishable manifest
- `"type": "module"`
- `engines` matching the project's supported Node.js versions
- `"main": "index.js"` when the package has a runtime entry
- runtime dependencies only when package source imports them at runtime

## Documentation Is Required

Documentation must move with code. Do not finish a package change while docs describe a different API than the implementation.

- Every package must have a concise, usage-oriented `README.md`.
- When `doc.mdx` is part of the package documentation contract, keep it wrapping the README in the project's Storybook/docs style.
- Start package READMEs with the actual package name from `package.json`.
- Document real public exports, supported options, behavior expectations, and examples that actually work.
- Update README examples whenever imports, parameters, return values, configuration, or behavior changes.
- Keep existing or required `doc.mdx` files aligned with the README and package title when packages are added, renamed, or reorganized.
- Add or update JSDoc for public exports when behavior, parameters, return values, errors, side effects, or usage expectations need explanation.
- For component packages, include visual documentation, stories, or examples for supported states, variants, and interaction states.
- Keep reusable components as dumb as practical: push data shaping, stateful orchestration, and demo-specific logic into the entry point or owning composition layer.
- Store demo data in stories instead of embedding it in reusable component source.
- Avoid broad architecture essays in package READMEs; keep architectural direction in root-level docs unless it is necessary to use the package.

## Reusable UI And Rendering

- Treat a reusable component folder as a local contract: colocate implementation, public types, local styles, behavior tests, export tests, README, stories, and `doc.mdx` when those files serve the component. Tiny one-off components do not need the full reusable-component shape.
- Use explicit public type names such as `ProfileCardProps`; preserve the package's established styling approach rather than enforcing an article's sample stylesheet naming.
- Keep rendering deterministic: the same props should produce the same markup. Avoid browser APIs, layout measurements, random values, and current time during reusable server rendering; pass variable data explicitly.
- Use semantic HTML, useful image alternative text, visible keyboard focus, and accessible names for icon-only controls. Demonstrate and test relevant accessibility behavior.
- Keep rendering adapters separate from routing, data fetching, bundling, and asset discovery. Choose browser rendering, hydration, HTML, streaming, or static prerendering explicitly for the owning runtime.
- Treat README as the usage contract and Storybook as its browsable documentation and visual examples, including for non-UI packages. Reuse README content through `doc.mdx` rather than maintaining a second API description.

## MFE Contracts

Apply these rules when changing MFE packages or presets:

- Keep custom-element attributes as explicit inputs and typed browser events as outputs. Keep reusable UI separate from custom-element registration and host integration.
- Keep attribute/query normalization, defaults, event names and payloads, prerendered markup, semantic JSON-LD, and manifest metadata consistent across API and browser consumers.
- Treat demo HTML, prerender output, semantic output, manifest, browser bundles, and public media as distinct contracts. Their public URLs should remain predictable even when development and production serve them from different origins.
- Keep public static assets CDN-friendly and independent of the API runtime where practical. Do not assume a particular workspace name, port, or output directory without checking the preset.
- When hydration is used, ensure server markup and client props agree and preserve the rendering adapter's mount-node and marker contract. Distinguish hydration from progressive enhancement.

## Server And Automation Composition

- Keep routing, handler adaptation, and runtime startup separate: `@vyriy/router` owns route dispatch, `@vyriy/handler` owns handler pipelines, and `@vyriy/server` owns runtime startup/adaptation. Compose static serving with `@vyriy/static` when needed.
- Choose the appropriate Lambda-compatible, native HTTP, or streaming contract explicitly. Native HTTP protocols such as MCP should retain the request/response access their transport needs.
- Keep protocol or business behavior independent of server startup so local Node.js, Docker/Fargate, and Lambda entry points can reuse it where the runtime contract permits.
- Build reusable operational scripts on `@vyriy/script`; keep each script responsible for one visible step and let CI or the project composition control ordering.
- Keep image publishing, deployment, smoke checks, and post-deploy preparation separate. For Lambda-backed APIs, check the function, then HTTP healthcheck, then project-specific scenarios; use only checks that match the deployment target.

## Content Delivery Contracts

For generated content, translations, or search artifacts:

- Prefer the CMS as an editing source and generated, validated artifacts as the CDN delivery contract when live CMS access is unnecessary.
- Keep CMS-specific transformation in the generator; consumers should depend on stable fields, paths, and versioned schemas rather than raw CMS responses.
- Generate and validate before publishing. For versioned delivery, upload complete artifacts before switching the manifest or stable pointer; a failed generation must leave the previous valid content available.
- Make cache behavior explicit: immutable versioned assets can have long lifetimes while the active manifest can refresh more frequently.
- Choose Lambda for short generation work and Fargate for workloads that need a longer-running container; add a queue only when workload behavior requires it.

## Website References

Use these sources for rationale and examples, then verify concrete APIs locally:

- [Calm App Structure](https://vyriy.dev/blog/vyriy-calm-app-structure/)
- [Calm Component Structure](https://vyriy.dev/blog/calm-component-structure/)
- [Storybook as Project Documentation](https://vyriy.dev/blog/storybook-as-project-documentation/)
- [MFE Starter Contracts](https://vyriy.dev/blog/vyriy-mfe-profile-card-starter/)
- [The Vyriy Server Family](https://vyriy.dev/blog/from-static-sites-to-mcp-the-vyriy-server-family/)
- [Calm Deployment](https://vyriy.dev/blog/calm-deployment-with-vyriy-scripts/)
- [Calm Content Pipelines](https://vyriy.dev/blog/calm-content-pipelines/)
- [AGENTS.md as a Calm Contract](https://vyriy.dev/blog/agents-md-calm-contract/)

## Tests Are Required

Tests should protect public behavior and meaningful regression risk.

- Add or update tests with the project's test runner for changed public behavior, public exports, and meaningful edge cases.
- Start each new package with a minimal test of one already defined public behavior. Expand coverage as its public contract grows.
- Prefer behavior-focused tests over private implementation lock-in.
- Keep tests deterministic and avoid real network, timers, browser, filesystem, or cloud dependencies unless that dependency is the behavior under test.
- Mock external dependencies from `node_modules` in unit tests so package behavior stays deterministic and local.
- Treat linked workspace imports as internal dependencies and published dependencies as external. Mock internal packages only when the test specifically needs to isolate that boundary.
- When mocking modules, install mocks before loading the module under test.
- Use `@jest/globals` in Jest tests.
- Keep coverage enabled for normal validation. Preserve 100% coverage for branches, functions, lines, and statements where the Vyriy or preset configuration establishes that contract. In other projects, meet their configured thresholds; do not lower them to make a check pass.

Typical test naming for projects using Jest:

- `<package>.test.ts` for single-file packages
- `<feature>.test.ts` for multi-entry packages
- `index.test.ts` for public re-export coverage

## Quality Gate

Before finishing package work, keep the package surface synchronized and run focused validation.

Required sync checks:

- implementation matches public types and exports
- tests cover changed public behavior and public exports
- README examples match the actual API; required `doc.mdx` files match the README and title
- JSDoc explains public API changes where needed
- source manifests and relative specifiers follow the project's publishing and module conventions
- no unrelated refactors, formatting churn, or generated artifacts are included

Choose validation according to the change:

- For a small behavior change, run the affected tests or package tests with coverage. In Jest projects, `--collectCoverageFrom` may limit collection to the affected production files for a focused run while preserving configured thresholds.
- For larger package changes, public API changes, cross-package changes, or coverage-sensitive refactors, run the full configured test suite with coverage. For larger package changes, also prefer running the affected package’s configured build when available.
- For package export, manifest, build-shape, or generated-distribution changes, run the project's distribution build and inspect the affected output.
- For preset or generator changes, create a disposable project through the existing consumer workflow, inspect its generated files including `AGENTS.md`, install dependencies, and run appropriate lint, test, build, and runtime checks. Report creation, installation, and verification results separately, then remove the temporary project.
- For documentation-only changes, check formatting and links or references affected by the edit. When changing a guide distributed by a generator, also verify that its updated text reaches generated output.

Use the project's configured validation scripts. Typical focused commands, when these tools are available:

```bash
yarn tsc --pretty false
yarn eslint <changed files or package>
yarn prettier --check <changed files or package>
```

For projects using Jest, a typical focused test command is:

```bash
yarn jest <changed tests or package> --runInBand --coverage
```

Run ESLint after YAML/YML changes too, for example `yarn eslint <changed.yml>`, when the project's ESLint setup validates YAML files.

If a required validation command cannot be run, state why and report the remaining risk.

## New Package Checklist

When creating a new workspace package:

1. Create the package in the project's workspace layout, following a suitable existing package or the standard shape above.
2. Use its actual name consistently in symbols, metadata, paths, README, and docs title.
3. Add a minimal test of one already defined public behavior immediately.
4. Complete the synchronization and validation checks in Quality Gate using the project's publishing and module conventions.

## Change Discipline

- Read the nearest README, manifest, implementation, and tests before editing; follow the established local patterns.
- Preserve user changes and unrelated untracked files. Remove only temporary projects and artifacts created for the current task.
- Keep changes scoped to the requested package behavior.
- Prefer small, reviewable changes over broad rewrites.
- Split multi-responsibility files into cohesive modules when it makes behavior easier to understand, test, or reuse.
- Avoid abstraction for its own sake.
- Do not introduce new dependencies unless they clearly reduce complexity or are already part of the project direction.
- Preserve existing package conventions unless there is a clear reason to change them.
- Never leave package docs, tests, exports, or public types behind the implementation.
- When you learn something package-relevant while working, update the nearest durable guide or docs so future package work starts from that knowledge.

## External Links

For projects that adopt Vyriy's external-link policy, apply the following rules to rendered HTML:

- Always add `rel="nofollow noopener noreferrer"` to external HTTP(S) anchors in rendered HTML, including navigation, README-derived documentation, and generated pages.
- Keep relative links and links to the site's own domains internal; determine internal domains from the project's site configuration.
- Apply the attributes in the Markdown-to-HTML renderer so Markdown READMEs remain portable and new links inherit the policy automatically. Markdown cannot express `rel` attributes itself.
- Preserve useful external references instead of removing them. Check rendered link attributes when changing link generation.
- `nofollow` expresses the project's search-engine linking policy; it does not guarantee preserved ranking or prevent destination indexing. `noopener` and `noreferrer` protect the browser opener and referrer information.
