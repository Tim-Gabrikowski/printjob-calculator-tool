# printjob-calculator-tool

Simple tool to manage PrintJobs and calculate their cost

**Developing?** Read [AGENTS.md](AGENTS.md): structure, setup, how the API
contracts work, how to add routes and fields, and known traps.

## Docker

Run the app with its own MariaDB:

```sh
cp .env.dist .env   # set DB_PASSWORD
./build.sh
docker compose up -d   # http://localhost:8080
```

Settings and running the images without Compose: [AGENTS.md](AGENTS.md#docker).

## Filament catalog

Vendors, material types and colors (with prices and spool weights) are
maintained in [server/data/catalog.json](server/data/catalog.json). Restart the
server after editing it; the format is described in
[AGENTS.md](AGENTS.md#the-filament-catalog). The Bambu Lab colors come from
their hex code tables, Geeetech has black and white only. By default a spool
weighs 240 g empty and a refill 30 g, both with 1 kg of filament.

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

`min-release-age` also applies to `npm audit signatures`, which fails with
`ETARGET` while a locked version is younger than 7 days. In that case run
`npm audit signatures --min-release-age=0` (it only checks what is installed).

Requires Node `^22.22.3 || ^24.15.0 || >=26` and npm >= 11.16 (for
`allowScripts` / `strict-allow-scripts`).
