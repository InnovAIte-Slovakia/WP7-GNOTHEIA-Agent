# GNOTHEIA AGENT UI (`gnotheia-agent`)

User interface of GNOTHEIA AGENT, part of the GNOTHEIA ECOSYSTEM in the InnovAIte project, work package WP7. It is an Angular 22 application that works with the backend GNOTHEIA POLYCONTEXT PROCESSOR (`gnotheia-pp`).

The AGENT supports a claims handler in assessing an insurance claim. The handler sees the claim, its versions and documents, the evaluation of the claim against SBVR rules made by a language model, and gives feedback on it. The result is a recommendation for the handler, not a decision.

| | |
|---|---|
| **Project** | [InnovAIte](https://www.innovaite.sk/), InnovAIte Slovakia |
| **License** | Apache 2.0 |
| **Funding** | Developed as part of the InnovAIte project funded by the European Union NextGenerationEU |

> **Research prototype.** This is a research result of the InnovAIte project, not a production system. No insurer operates it, and its output must not be used as the basis of a decision about a real claim. The application holds no data of its own, and all data shown in the documentation are synthetic.

History: developed as `polycontext-processor-ui`, renamed to `gnotheia-agent` on 17 September 2026.

## What the UI offers

- **Claim Assessor workspace:** claim records, polycontext versions with their documents, the evaluation context, the rule verdicts with reasoning, summary, missing information and recommendations, HITL feedback and Save As
- **Model inference environment:** model, deployment and audit details of each evaluation
- **Rules and data management:** SBVR rules, reference data and HITL reasons, for the Administrator
- **Explainability workspace:** explanation requests, for the Explainability Analyst

Roles: Claim Assessor, Administrator and Explainability Analyst. A role sees only what it may use.

## Documentation

- [GNOTHEIA AGENT: application and workspace overview](docs/gnotheia-agent.md)
- [GNOTHEIA AGENT: business analysis](docs/GNOTHEIA_Agent_Business_Analysis.md)
- [GNOTHEIA AGENT: user guide](docs/GNOTHEIA_Agent_User_Guide.md)
- [gnotheiaui/readme.md](gnotheiaui/readme.md): setup, commands and workspace layout for developers

## Data

The UI stores no business data. Everything it shows comes from the backend. The screenshots in `docs/media/` show synthetic claims and test accounts only, with no data of real persons, claims or insurers.

## Requirements

- Node.js 22.23.4, pinned in `gnotheiaui/.nvmrc`, and npm 10 or newer
- Docker, for the container image
- A running backend `gnotheia-pp` with an OpenID Connect provider (Keycloak)

## Build and run

### Libraries

The application uses three libraries, `ng-base`, `ng-core` and `ng-translate`, mapped in `gnotheiaui/tsconfig.json`. They are included as source under `gnotheiaui/projects/`, each with its own `LICENSE` and `NOTICE`, so no submodule checkout is needed.

### Local build and container

```bash
cd gnotheiaui
nvm use                                       # Node 22.23.4, same as CI
npm ci --ignore-scripts --no-audit --no-fund
npm run build-portal:prod                     # output in dist/app-portal-ui/
cd ..
docker build --platform linux/amd64 -t gnotheia-agent:local .
docker run --rm -p 8080:8080 --read-only --tmpfs /tmp:uid=82,gid=82 gnotheia-agent:local
```

The application then runs at `http://localhost:8080/gnotheia-agent/ui/`.

### Development server

```bash
cd gnotheiaui
npm start
```

The development server forwards `/gnotheia-pp/svc`, `/api/v1/` and `/v1/traces` according to `gnotheiaui/proxy-portal.conf.json`. Set the targets there to your own backend and tracing endpoint.

### Release

1. Create a numeric Git tag and push it, the same way as for the backend.
2. The GitLab pipeline runs `lint:ui`, `build:ui` (Angular build), `vuln-scan:deps`, `build:image` (Kaniko packs the build into an Apache httpd image), `vuln-scan:trivy` and `deploy:ui`. The last job writes the new image tag into `helm/gnotheia-agent/values.yaml`.
3. A GitOps tool (Argo CD) watches the chart and rolls the new version out to the cluster.

Merge requests and manual pipeline runs execute lint, build and the dependency scan only. The container registry, the cluster and the hostname are set in the CI variables and in `helm/gnotheia-agent/values.yaml`.

### Deployment prerequisites

- **Hostname and TLS:** a DNS record and a certificate for the UI host on the cluster gateway (Istio).
- **OpenID Connect:** a client in the Keycloak realm with the redirect URI `https://<ui-host>/gnotheia-pp/svc/login/oauth2/code/gnotheia`.
- **Submodules in CI:** the CI job token of this project must be allowed to check out the three submodule repositories.

The container runs as an unprivileged user (uid 82) with a read-only root file system and without a service account token.

## Tracing

The UI includes an OpenTelemetry HTTP interceptor (`gnotheiaui/projects/app-common/src/lib/tracing.module.ts`, full sampling) that sends browser spans to `/v1/traces` on the UI origin. The Istio VirtualService (`istio.backendRoutes` in `helm/gnotheia-agent/values.yaml`) routes that path to the OTLP HTTP receiver of Tempo, port 4318.

Spans carry the same identity labels as the backend `gnotheia-pp`, so both services line up in Tempo:

| Resource attribute | Value |
|---|---|
| `service.name` | `gnotheia-agent` |
| `project` | `gnotheia` |
| `deployment.environment` | `buildInfo.suffix`, CI sets `dev` through `BUILD_SUFFIX` in `.gitlab-ci.yml` |
| `service.version` | `buildInfo.buildNumber`, the release tag, or `local` for local runs |

**TODO:** rename `deployment.environment` to `deployment.environment.name` according to the OpenTelemetry semantic conventions. Do it together with the backend `gnotheia-pp`, which sends the same key today, and update the queries below.

### Where to look

In Grafana, open Explore and the Tempo data source. Useful TraceQL queries:

```
{resource.service.name = "gnotheia-agent"}                                    UI spans
{resource.service.name = "gnotheia-agent" && resource.service.version = "3"}  one release
{resource.project = "gnotheia"}                                               UI and backend
```

Explore, Tempo, Service Graph shows `gnotheia-agent` next to `gnotheia-pp`.

Without Grafana, the Tempo REST API works as well:

```bash
kubectl port-forward svc/tempo -n <observability-namespace> 3200:3200
curl -sG http://localhost:3200/api/search --data-urlencode 'q={resource.service.name = "gnotheia-agent"}'
```

Local runs of `npm start` send spans too, through the proxy in `gnotheiaui/proxy-portal.conf.json`. They are recognisable by `service.version=local` and `deployment.environment=N/A`.

## Community

- [Contributing](CONTRIBUTING.md): DCO sign-off and the contribution workflow
- [Code of Conduct](CODE_OF_CONDUCT.md): Contributor Covenant 2.1
- [Security policy](SECURITY.md): private reporting of vulnerabilities
- [Changelog](CHANGELOG.md): notable changes and release history

## License

The source code is licensed under the Apache License, Version 2.0, see [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE). Brand assets (name, logo, icon) are excluded from that license, see [`gnotheiaui/projects/app-common/src/assets/images/NOTICE.md`](./gnotheiaui/projects/app-common/src/assets/images/NOTICE.md). Contributions require a Developer Certificate of Origin sign-off, see [`CONTRIBUTING.md`](./CONTRIBUTING.md).

Developed as part of the InnovAIte project funded by the European Union NextGenerationEU.

---

## Use and responsibility

The materials are provided "AS IS", without warranties or conditions of any kind, to the extent permitted by applicable law. They do not constitute legal advice, certification or assurance of compliance.

Users are responsible for their own due diligence, assessing suitability, validating any adaptations and ensuring that their use complies with applicable laws and third-party rights.

The warranty disclaimer and limitation of liability in Sections 7 and 8 of the Apache License 2.0 apply. This guidance does not modify the licence or impose additional restrictions.

## Funding

Funded by the EU NextGenerationEU through the Recovery and Resilience Plan for Slovakia under the project No. 09I02-03-V01-00029.
