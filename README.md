# printjob-calculator-tool

Simple tool to manage PrintJobs and calculate their cost

## Notes

Simple notes for me

### frontend

i18n translation with Poedit

## Dependency security

Each package (`server/`, `frontend/`) carries an `.npmrc` with:

- `strict-allow-scripts=true`: installs fail if a dependency has an install
  script that is not listed in the package's `allowScripts` field. All current
  entries are `false` (denied); the affected packages (esbuild, lmdb,
  @parcel/watcher, msgpackr-extract, fsevents) ship prebuilt binaries via
  optional dependencies. To review a new one: inspect the package, then
  `npm deny-scripts <pkg>` (or `npm approve-scripts <pkg>` if it really needs
  to build).
- `allow-git=none`: no dependencies from git URLs.
- `min-release-age=7`: new installs only resolve versions that have been
  published for at least 7 days, so freshly compromised releases are usually
  pulled before they can land here.

Routine checks (run in each package):

```sh
npm ci                  # install exactly what the lockfile says
npm audit               # known vulnerabilities
npm audit signatures    # registry signatures / provenance of installed packages
```

Requires Node `^22.22.3 || ^24.15.0 || >=26` and npm >= 11.16 (for
`allowScripts` / `strict-allow-scripts`).
