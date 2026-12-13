<!-- Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash -->

# Security Policy

**Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash.**

## Supported versions

Security fixes are provided for the latest tagged release of GNOTHEIA UI. Releases
use numeric git tags that also serve as container image tags. Older tags are not
maintained; upgrade to the latest tag to receive fixes.

## Reporting a vulnerability

Do **not** open a public issue for a suspected vulnerability.

Report it privately through the project's GitLab issue tracker:

1. Open **Issues → New issue** in the project.
2. Mark the issue as **confidential** before submitting.
3. Include a clear description, affected version or tag, reproduction steps, and
   the impact you believe is possible.

If the project is mirrored to another hosting platform, use that platform's
private security-advisory or maintainer-contact mechanism instead.

Please include as much of the following as you can:

- The affected component (application, library, build, container image, or
  deployment chart) and version/tag.
- A minimal reproduction or proof of concept.
- Preconditions and required privileges.
- Any suggested remediation.
- Whether you intend to disclose publicly, and your preferred timeline.

## Our process

- **Acknowledgement:** within 5 business days.
- **Initial assessment:** within 10 business days, including severity and next
  steps.
- **Fix and disclosure:** target dates depend on severity and complexity. We will
  coordinate a disclosure date with you and credit you unless you ask to remain
  anonymous.

We may ask for additional information, and we may propose a workaround while a
permanent fix is prepared.

## Scope

In scope:

- The Angular application and workspace libraries in this repository.
- Authentication, authorization, and session handling as implemented in the UI.
- Handling of untrusted data (for example HTML, URLs, uploaded files, and
  backend-provided configuration).
- The production container image and deployment configuration shipped here.
- Supply-chain and dependency issues that affect this project.

Out of scope:

- Vulnerabilities in third-party dependencies without a demonstrated impact on
  this project. Report those upstream; we still welcome a note if this project
  needs to upgrade.
- Issues that require a compromised host, browser extension, or physical access.
- Missing hardening headers on infrastructure that is not part of this
  repository.
- Social engineering, spam, and volumetric denial-of-service attacks.
- Automated scanner output without a reproducible impact.

## Safe harbor

We will not pursue legal action against researchers who:

- Act in good faith and follow this policy.
- Avoid privacy violations, data destruction, and service disruption.
- Test only against their own deployment or an authorized test environment.
- Give us reasonable time to fix an issue before public disclosure.

## Dependency and secret hygiene

- Run `npm audit --omit=dev` in `gnotheiaui/` to review runtime dependencies.
- Never commit credentials, tokens, private keys, or environment-specific
  secrets. Configuration is supplied at deploy time.
- Development and test credentials must be clearly marked and must not grant
  access to production systems.
