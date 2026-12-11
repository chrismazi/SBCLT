# SBCLT website

The active Next.js app is in `site/`. `data/` contains Python model and training code, `charts/` contains research plotting scripts, and `floating-notification/` is a separate waitlist template.

## Run locally

From `site/`, run `npm install`, then `npm run dev`. On Windows PowerShell with script execution disabled, use `npm.cmd` instead of `npm`.

Open http://localhost:3000. The existing production access gate still redirects visitors without the `hasAccess` cookie to `/waitlist`; local development shows the translator directly.

## Translation

- English and Kinyarwanda are supported in both directions.
- Common phrases resolve from the local phrasebook, without contacting an external provider.
- Other text is sent to MyMemory only when the user submits the form.
- Requests are limited to 500 UTF-8 bytes, following https://mymemory.translated.net/doc/spec.php.
- Provider failures and usage limits return errors, never fabricated translations or confidence scores.
- The research SBCLT model is not deployed by this app. Connecting it requires a trained checkpoint and an inference endpoint.

Run `node --test tests/translation.test.mjs` on Node 22.18+ to check input validation, both phrasebook directions, provider request construction, and failures. The provider tests use controlled responses; they do not send user text externally.

## Configuration and checks

`RESEND_API_KEY` is needed only to send waitlist emails. Missing configuration no longer prevents the website build; the waitlist endpoint returns a service-unavailable response instead.

Run `npm run build` to build the application. The existing Next.js configuration skips lint and type checking during builds. Run `npx tsc --noEmit` separately; legacy form, chart, and animation components currently have type errors unrelated to the redesigned page.

The redesigned page lives in `components/translation-platform.tsx`, the interactive form in `components/translation-engine.tsx`, its styles in `styles/platform.css`, and the translation service in `lib/translation.ts`.

For an isolated production build while a dev server is running, set `NEXT_BUILD_DIR=.next-verify` before `npm run build`. On PowerShell: `$env:NEXT_BUILD_DIR='.next-verify'; npm.cmd run build`. Use the same variable when starting that production build. This avoids sharing generated output with the dev server.
