<!-- Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash -->

# GNOTHEIA UI

Angular 22 workspace for the GNOTHEIA Agent frontend. The application is NgModule-based and is
consumed from source through `tsconfig.json` path mappings (`@app/common`, `@gjax/*`, `@gdf/ng-base`),
so the libraries do not need to be built before the app.

**Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash.**

## Requirements

- Node.js 22 LTS (`22.23.4`, pinned in `.nvmrc` and `engines`; Angular 22 requires
  `^22.22.3 || ^24.15.0 || >=26.0.0`, and this workspace is tested on 22 and 24 only)
- npm 10+ (the repository has a `package-lock.json`)

## Setup

Run from `gnotheiaui`:

```bash
nvm use                      # reads .nvmrc -> Node 22.23.4 (same version as CI)
npm ci --ignore-scripts
```

`npm ci` installs from the committed lockfile.

## Development server

```bash
npm start
```

The dev server runs at `http://localhost:3006/gnotheia-agent/ui/` (not 4200). It proxies
`/gnotheia-pp/svc` and `/api/v1/` to the remote backend and `/v1/traces` to Tempo; see
`proxy-portal.conf.json`. The app reloads automatically when source files change.

## Build

```bash
npm run build-portal:prod
```

Production output goes to `dist/app-portal-ui/`. The script uses `defaultConfiguration: production`
from `angular.json`; `--prod` was removed in Angular CLI 13 and must not be used. The explicit
equivalent is:

```bash
npx ng build app-portal-ui --configuration production
```

For a development build:

```bash
npx ng build app-portal-ui -c development
```

## Lint

Each project has its own ESLint configuration. Run the target per project:

```bash
npx ng lint app-portal-ui
npx ng lint @app/common
npx ng lint @gjax/ng-core
npx ng lint @gjax/ng-translate
npx ng lint @gdf/ng-base
```

`npm run lint` lints `app-portal-ui` only; use `npx ng lint <project>` for the other projects.

## Tests

Unit tests run on Vitest through the `@angular/build:unit-test` builder. The default runner uses
jsdom, so no browser install is required. Run a single headless pass:

```bash
npx ng test app-portal-ui --watch=false
```

Add `--coverage` to produce the HTML/lcov report configured in `angular.json`.

There is no end-to-end target. Add a supported runner (for example Playwright) when e2e
coverage is needed.

## Workspace layout

- `projects/app-portal-ui` — the application (component prefix `app`)
- `projects/app-common` (`@app/common`) — pages, layouts, services, store, i18n dictionaries and
  shared styles
- `projects/gjax/ng-core`, `projects/gjax/ng-translate`, `projects/gdf/ng-base` — the `@gjax/*` and
  `@gdf/ng-base` libraries, included as source with their own `LICENSE` and `NOTICE`

The production build uses the esbuild-based `@angular/build:application` builder.

## Telemetry and privacy

OpenTelemetry tracing is configured per build through `tracing` in
`projects/app-common/src/environments/environment.ts` (development) and
`environment.prod.ts` (production):

```ts
const tracing = {
  enabled: true,
  exporterUrl: '/v1/traces',
  serviceName: 'gnotheia-agent',
  project: 'gnotheia',
  environment: '',                    // empty -> uiBuildInfo.suffix
  samplingProbability: 0.1,           // production; development uses 1
  console: false,                     // debug only
};
```

- `enabled: false` removes the tracing module entirely, so no spans and no `traceparent`
  headers are produced. `samplingProbability` is a head-based ratio in the range `0..1`;
  production defaults to `0.1`, not `1`.
- `exporterUrl` is resolved against `window.location.origin` when it is relative; the default
  `/v1/traces` is proxied to Tempo in development (see `proxy-portal.conf.json`).
- Spans carry the service name, `deployment.environment` (from the CI-stamped `buildInfo.json`
  suffix unless overridden), `service.version`, the `project` attribute, HTTP method/URL and
  client route names. Request and response bodies are not recorded.
- `/api/v1/incident/report` and Keycloak `/auth/realms/*` requests are excluded from tracing via
  the `IGNORE_URLS` list in
  `projects/app-common/src/lib/services/tracing-http.interceptor.ts`.
- Deployment owners must decide whether tracing is enabled and at what sampling ratio; the
  endpoint and attributes are not user-controllable at runtime.

## Deployment

The UI is compiled in CI and packaged into an Apache httpd image. See the repository-root
[README.md](../README.md) for the build and the container image.

## Context root setup

The UI and backend are served under configurable context roots. When renaming the app context
`<name>ui`, update the following places.

`<name>ui/projects/app-portal-ui/src/environments/environment.common.ts`:

```ts
svcCtxPrefix: '/<name>/svc',
uiCtxPrefix: '/<name>/ui',
```

`<name>ui/angular.json`:

```json
"baseHref": "/<name>/ui/"
```

`Dockerfile` (repository root):

```dockerfile
COPY gnotheiaui/dist/app-portal-ui/ /usr/local/apache2/htdocs/<name>/ui/
```

`docker/httpd.conf` — every `/<name>/ui` occurrence (`<Directory>`, `FallbackResource`,
`LocationMatch`, `RewriteRule` targets).

`helm/<name>/values.yaml` — `istio.backendRoutes` prefixes if the backend root changes.

Current values: UI `name=gnotheia-agent` (`/gnotheia-agent/ui`), backend service root
`/gnotheia-pp/svc`.

---

*Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash*
