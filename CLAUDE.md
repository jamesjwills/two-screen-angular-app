# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` (`ng serve`): dev server at http://localhost:4200, using the `development` build configuration. `proxy.conf.json` forwards `/api` to port 4000, so cat images load only if the Express server is also running.
- `npm run build` (`ng build`): production build to `dist/two-screen-angular-app/` (`browser/` + `server/`). Prerendering is on (`"prerender": true`), so routes get rendered at build time.
- `npm run watch`: rebuild in development mode on file changes
- `./start-server.sh`: build, then run the SSR Express server. Optional env vars: `PORT` (default 4000), `CAT_API_KEY`, `NG_ALLOWED_HOSTS` (default `localhost`).
- `npm run serve:ssr:two-screen-angular-app`: run an already built server. It doesn't set `NG_ALLOWED_HOSTS`, which the script above does.
- `npm test` (`ng test`): Karma + Jasmine in Chrome, watch mode by default
  - Single run: `npx ng test --watch=false`
  - Headless: `npx ng test --watch=false --browsers=ChromeHeadless`
  - A single spec: `npx ng test --include src/app/services/user.service.spec.ts`
  - Focus a test inside a spec with `fdescribe` / `fit` (remove them before committing)
  - If Karma can't find Chrome, set `CHROME_BIN` to another Chromium-based browser's executable

No linter or formatter is configured.

## Architecture

An Angular 22 app built only from standalone components: there are no NgModules. It is zoneless and uses SSR and hydration through `@angular/ssr`.

- **Bootstrap / config:** `src/main.ts` bootstraps the browser app with `app.config.ts` (zoneless change detection, router, client hydration without incremental hydration, `HttpClient` with fetch). `src/main.server.ts` bootstraps with `app.config.server.ts`, which merges `provideServerRendering()` into the browser config. `server.ts` at the repo root is the Express SSR entry that `angular.json` points to (`ssr.entry`).
- **Routes** (`src/app/app.routes.ts`): `''` → `ArithmeticQuestionComponent`, `'cat-image'` → `CatImageComponent`. `rewardGuard` (`src/app/guards/`) redirects `/cat-image` to `/` unless the last answer was correct.
- **State shared between screens:** `UserService` (root-provided) holds signals for `isCorrect`, `answer`, `userAnswer` and `incorrectAnswers`. It exposes them read-only and changes them through methods. This state exists only in memory, so a page reload resets it.
- **Change detection:** with no Zone.js, state that changes asynchronously (such as an HTTP response) must be a signal to update the view. The components set `ChangeDetectionStrategy.Eager`, and the question screen still uses plain fields that change only in template event handlers.
- **Question screen:** uses template-driven forms (`FormsModule`, `#answerForm="ngForm"`) with Angular Material inputs and buttons. A wrong answer resets the form, shows the previous correct answer, generates a new question and increments the counter. A correct answer disables the input and shows a "Claim Reward" button that routes to `/cat-image`.
- **Cat screen:** `CatService` calls `/api/cat` and the component stores the URL in the `image_url` signal. The fetch runs only in the browser.
- **API key:** the `/api/cat` route in `server.ts` proxies TheCatAPI and adds `CAT_API_KEY` from the server's environment, so the key never reaches the browser.- **Styling:** the Material `purple-green` prebuilt theme plus `src/styles.css`. Component CSS uses BEM-style class names. The production budgets in `angular.json` warn at 500kb for the initial bundle (currently exceeded) and cap each component stylesheet at a 2kb warning and a 4kb error.

## Notes

- `gh-pages` is a dependency, but there is no deploy script for it in `package.json`.
- Any code that runs during SSR or prerendering, such as `ngOnInit`, also runs on the server. Guard browser-only APIs (`window`, `localStorage`) and calls to `/api` with `isPlatformBrowser`.
- Specs for components whose templates use `routerLink` need `provideRouter([])`.
