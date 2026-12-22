# Changelog

This file records user-visible changes, important development workflow changes, and unresolved follow-ups. Detailed implementation retrospectives belong under `docs/` only when explicitly requested.

## Unreleased

### Fixed

- A production build keeps the sign-in link out of the `/api/auth/request-magic-link` response. The link is in the server log.
- An unknown address returns a 404 page. Before, it returned 200 and a blank page.
- `<Button loading>` shows a spinner. Before, the label disappeared and nothing replaced it.
- The home page and the error overlay have a background. They used a `canvas` token that does not exist.
- A failed chunk load or a ResizeObserver loop notice no longer opens the error overlay.
- Data that loads inside a dialog, drawer, menu, popover or hover card no longer blanks the page behind it.
- The sign-in redirect refuses paths that a browser reads as another site, and a cookie that is not URI-encoded no longer breaks every request.

### Added

- Dark mode: system, light or dark, with a toggle on the home page and in the component explorer. The dark tokens were there, but nothing turned them on.
- A default page title and a `data-app-hydrated` marker for browser tests.
- A browser smoke test, `pnpm test:e2e`. It opens every page of the production build in light and dark mode and fails on any error. CI runs it.
- A lint rule for resource reads outside `<Suspense>`, which unmount the page on each refetch.

- Provisional: `Button`, `IconButton`, `Text` and `Row` in `app/src/ui/`. They take a fixed list of props and no style props. The explorer shows them under "Own Parts".
- Tokens named by role in `app/src/ui/preset.ts`: `bg.hover`, `bg.selected`, `fg.danger`, `border.emphasized` and others.
- `RowList`, whose rows share one set of columns, and `noAutofill`, which keeps password managers out of ordinary inputs.

### Removed

- 16 components that no derived app uses: breadcrumb, carousel, clipboard, color picker, date picker, fieldset, input addon, input group, number input, pagination, pin input, radio card group, radio group, rating group, slider and tags input. Add one back with `pnpm dlx @park-ui/cli add <name>`.
- `app/AGENTS.MD`, which repeated the root guide with old paths, and five notes about past merges from other projects.

### Changed

- The app runs on SolidStart 2, Vite 8 and Nitro 3 instead of vinxi. It needs Node 24. `app.config.ts` is now `vite.config.ts`.
- Request logging works. Before, no config registered `src/middleware.ts`, so it never ran.
- Client server-function calls go to `/_server`. SolidStart 1 sent them to `//_server`, another host, when the app was at the root. `normalizeActionUrl` is gone.
- GitHub Actions runs types, lint, tests and the build on each pull request, and fails if server code reaches the client bundle.
- `pnpm type-check` uses TypeScript 7.
- The static prerender of the component explorer is gone. The workflow that used it was already removed.
- Development tooling now coordinates around one shared hot-reloading server and provides a direct verification launcher when pnpm cannot start repository scripts.
  - Problem: duplicate wrappers can hot-reload the same checkout and mutate the same development state.
- The dev wrapper launches the installed local Vinxi binary and attaches failure handling before asynchronous startup work, so direct invocation fails cleanly and does not strand server ownership state.
- Dev-server manifest writes use unique temporary files so overlapping updates do not collide.
- Routine work records a concise changelog entry; full implementation retrospectives are opt-in.
- Contributor guidance now includes dirty-worktree safeguards, an early file-extraction checkpoint, and selective manual browser verification.

### Verification

- `node app/scripts/verify.mjs` passed TypeScript, 7 Vitest tests, and ESLint with 15 pre-existing warnings.
- `pnpm -C app verify` reproduced a silent pnpm-launcher stall and was stopped before the repository script emitted output.
- Starting `node app/scripts/dev-server.mjs` twice reused the running server at `http://localhost:3000`; stopping the owner cleared both the advertised URL and lock directory.
- The updated post-work skill passed its structural validator, and `git diff --check` passed.

### Follow-ups

- None currently.
