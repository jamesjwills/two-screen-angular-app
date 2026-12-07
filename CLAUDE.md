# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` (`ng serve`): dev server at http://localhost:4200, using the `development` build configuration
- `npm run build` (`ng build`): production build to `dist/two-screen-angular-app/` (`browser/` + `server/`). Prerendering is on (`"prerender": true`), so routes get rendered at build time.
- `npm run watch`: rebuild in development mode on file changes
- `npm run serve:ssr:two-screen-angular-app`: run the built SSR Express server (`server.ts`) on `PORT` (defaults to 4000). Run `npm run build` first.
- `npm test` (`ng test`): Karma + Jasmine in Chrome, watch mode by default
  - Single run: `npx ng test --watch=false`
  - Headless: `npx ng test --watch=false --browsers=ChromeHeadless`
  - A single spec: `npx ng test --include src/app/services/user.service.spec.ts`
  - Focus a test inside a spec with `fdescribe` / `fit` (remove them before committing)

No linter or formatter is configured.

## Architecture

An Angular 18 app built only from standalone components: there are no NgModules. It uses SSR and hydration through `@angular/ssr`.

- **Bootstrap / config:** `src/main.ts` bootstraps the browser app with `app.config.ts` (router, `provideClientHydration()`, `provideHttpClient(withFetch())`). `src/main.server.ts` bootstraps with `app.config.server.ts`, which merges `provideServerRendering()` into the browser config. `server.ts` at the repo root is the Express SSR entry that `angular.json` points to (`ssr.entry`).
- **Routes** (`src/app/app.routes.ts`): `''` → `ArithmeticQuestionComponent`, `'cat-image'` → `CatImageComponent`.
- **State shared between screens:** `UserService` (root-provided) holds `BehaviorSubject`s for `isCorrect`, `answer` and `userAnswer`. The question screen writes them when the user submits, and the cat screen subscribes to them in `ngOnInit` and unsubscribes in `ngOnDestroy`. This state exists only in memory, so if the page is reloaded on `/cat-image`, the service goes back to its defaults (`false` / `0` / `NaN`).
- **Question screen:** uses template-driven forms (`FormsModule`, `#answerForm="ngForm"`) with Angular Material inputs and buttons. A wrong answer resets the form, generates a new question and increments a counter. A correct answer disables the input and shows a "Claim Reward" `routerLink` to `/cat-image`.
- **Cat screen:** fetches from `https://api.thecatapi.com/v1/images/search`. It reuses the `image_url` field: the field starts as the API URL and is then overwritten with the image URL from the response.
- **API key:** `src/environments/environment.ts` exports `catApiKey`. When the key is set, it is appended as `?api_key=`. The `environments/` directory is not committed yet, and no `fileReplacements` are set up in `angular.json`, so there is only one environment file.
- **Styling:** the Material `purple-green` prebuilt theme plus `src/styles.css`. Component CSS uses BEM-style class names. The production budgets in `angular.json` cap each component stylesheet at a 2kb warning and a 4kb error.

## Notes

- `gh-pages` is a dependency, but there is no deploy script for it in `package.json`.
- Any code that runs during SSR or prerendering, such as `ngOnInit` HTTP calls, also runs on the server. Guard any browser-only APIs (`window`, `localStorage`) with `isPlatformBrowser`.
