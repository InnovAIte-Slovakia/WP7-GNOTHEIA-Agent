# Contributing

**Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash.**

Contributions are accepted under the Apache License, Version 2.0 (see
[`LICENSE`](./LICENSE)).

Participation is governed by the [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md).
Report suspected vulnerabilities privately as described in
[`SECURITY.md`](./SECURITY.md); do not open a public issue for them. Notable
changes are recorded in [`CHANGELOG.md`](./CHANGELOG.md).

Before opening a merge request, run the project checks from `gnotheiaui/`:

```bash
npx ng lint app-portal-ui
npx ng build app-portal-ui --configuration production
```

## Developer Certificate of Origin (DCO 1.1)

Every contribution must be signed off to certify the Developer Certificate of
Origin, version 1.1:

```text
Developer Certificate of Origin
Version 1.1

Copyright (C) 2004, 2006 The Linux Foundation and its contributors.

Everyone is permitted to copy and distribute verbatim copies of this
license document, but changing it is not allowed.


Developer's Certificate of Origin 1.1

By making a contribution to this project, I certify that:

(a) The contribution was created in whole or in part by me and I
    have the right to submit it under the open source license
    indicated in the file; or

(b) The contribution is based upon previous work that, to the best
    of my knowledge, is covered under an appropriate open source
    license and I have the right under that license to submit that
    work with modifications, whether created in whole or in part
    by me, under the same open source license (unless I am
    permitted to submit under a different license), as indicated
    in the file; or

(c) The contribution was provided directly to me by some other
    person who certified (a), (b) or (c) and I have not modified
    it.

(d) I understand and agree that this project and the contribution
    are public and that a record of the contribution (including all
    personal information I submit with it, including my sign-off) is
    maintained indefinitely and may be redistributed consistent with
    this project or the open source license(s) involved.
```

## How to sign off

Add a `Signed-off-by` line to every commit message using `git commit -s`:

```bash
git commit -s -m "fix: describe your change"
```

The sign-off must use your real name and a reachable email address, for example:

```text
Signed-off-by: Jane Doe <jane.doe@example.com>
```

Commits without a valid sign-off are not accepted.
