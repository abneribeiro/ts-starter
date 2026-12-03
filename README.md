<div align="center">
  <br />
  <h3><b>ts-starter</b></h3>
  <p>the base every new typescript project of mine starts from: bun, strict types, biome and ci, nothing else.</p>
</div>

<br />

## **overview**

-   a github template: **use this template** gives a new repository with everything below already passing
-   `bun` runs the code, the tests and the scripts; there is no build step until a project needs one
-   `tsc --noEmit` is the type checker, `biome` lints and formats, `bun test` tests
-   ci runs the same three on every push and pull request
-   stack: `bun 1.4+`, `typescript`, `biome`, `github actions`

## **design & trade-offs**

-   **stricter than `strict`:** `noUncheckedIndexedAccess` makes `arr[0]` a `T | undefined`, `exactOptionalPropertyTypes` tells "missing" apart from `undefined`, and `verbatimModuleSyntax` keeps type-only imports explicit. more friction at first, fewer runtime surprises later.
-   **types are tested too:** `src/index.test.ts` ends with lines marked `@ts-expect-error`. if a change makes one of them compile, `typecheck` fails, so a type rule cannot loosen without anyone noticing.
-   **one tool per job:** biome replaces eslint and prettier with a single fast binary and one config. `tsc` only checks; bun runs the typescript as is.
-   **no runtime dependencies:** the template has none. each one a project adds is a decision written down in its readme.

## **quickstart**

```bash
gh repo create abneribeiro/<name> --template abneribeiro/ts-starter --public --clone
cd <name>
bun install
bun run check     # typecheck, lint and tests, as ci
bun run dev       # src/index.ts with --watch
```

## **new project checklist**

1.  **rename:** `name` in `package.json`, and the title and tagline in this readme.
2.  **metadata:** `gh repo edit --description "<one lowercase sentence>" --add-topic typescript,bun,<domain>` and, if it is deployed, `--homepage <url>`.
3.  **pick the shape:**
    -   library or cli: keep this layout; add `bin` in `package.json` for a cli.
    -   http service: `Bun.serve` and `Bun.SQL` first; a framework only when routing or validation outgrow them.
    -   web app: start from `bun create next-app` or `bunx sv create` instead, then copy `tsconfig` strictness, `biome.json` and `ci.yml` from here.
4.  **readme before "done":** overview, design & trade-offs (the decisions and what they cost), quickstart, testing, license. if a decision does not fit in a paragraph, it is not understood yet.
5.  **ci green** on `main`, then pin it on the profile if it is a portfolio piece.

## **testing**

```bash
bun test              # tests
bun run typecheck     # tsc --noEmit, including the type tests
bun run lint          # biome check
bun run format        # biome check --write
```

## **license**

-   [mit](LICENSE)
