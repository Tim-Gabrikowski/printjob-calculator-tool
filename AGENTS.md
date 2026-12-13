# Project guide (for humans and coding agents)

Read this before changing anything. It explains the parts, how they interlock,
how to add or change things, and the traps that fail silently.

## What this is

A tool to manage 3D print jobs and calculate their cost. A **job** (for a
recipient) has **buildplates**; each buildplate uses an amount of one or more
filament **colors**; physical **spools** of a color are tracked with their
weight and price. The colors come from a **catalog**: vendor → filament type →
color.

## Layout

| Folder | What it is | Stack |
|---|---|---|
| `shared/` | `@printjob/shared`: schemas, types and API contracts used by both ends | TypeScript, zod 4, ESM |
| `server/` | REST API | Express 5, Sequelize 6, MySQL, CommonJS |
| `frontend/` | Web UI (English and German) | Angular 22, standalone components, Vitest |
| `frontend-test/` | Static HTML mockups, not part of any build | |

`server` and `frontend` link `shared` with `"file:../shared"` and import its
**built output** (`shared/dist`).

```
shared/src
  entities/<name>.ts      row, create and update schemas per table
  entities/composites.ts  response shapes that include relations (JobDetail, ...)
  api/contracts.ts        EVERY endpoint; the source of truth for the API
  api/contract.ts         Contract type, helper types, buildPath()
  api/errors.ts           error response format
server/src
  models/                 Sequelize models; associations in models/index.ts
  routes/                 one router per resource, mounted in routes/index.ts
  http/                   route() helper, error classes, error handler
  services/               priceCalculator.ts, catalogImporter.ts
server/data/catalog.json  vendors, filament types and colors
frontend/src
  theme.css               all colors, light and dark
  ui.css                  shared buttons, fields, lists, cards, popups
  styles.css              base rules for plain elements
frontend/src/app
  services/api/           api-client.service.ts, api.service.ts, api-errors.ts
  components/             UI
  app.routes.ts           pages
```

## Setup and commands

Needs Node `^22.22.3 || ^24.15.0 || >=26`, npm >= 11.16 and a MySQL database.

```sh
(cd shared && npm ci)       # first: the other two depend on it
(cd server && npm ci)
(cd frontend && npm ci)
cp server/.env.dist server/.env   # fill in; set PORT=3055
```

**Set `PORT=3055`.** The frontend calls `http://localhost:3055`
(`frontend/src/environments/`), but the server falls back to 3000. Because the
URL says `localhost`, the UI only reaches the API from the same machine.

| Where | Command | Does |
|---|---|---|
| `server/` | `npm run dev` | build shared, run with reload |
| `server/` | `npm run build && npm start` | production build and run |
| `server/` | `npx tsc --noEmit -p .` | type check (shared must be built) |
| `frontend/` | `npm start` / `npm run start-de` | dev server, English / German |
| `frontend/` | `npm test -- --watch=false` | unit tests |
| `frontend/` | `npm run build` | production build, both languages |
| `frontend/` | `npm run localize` | update `src/locale/*.xlf` |
| `shared/` | `npm run watch` | rebuild on change |

The dev scripts build `shared` **once** at start. While editing it, keep
`npm run watch` running there, and restart a dev server that does not pick up
the change. There are no server tests.

## Docker

One image each for the server and the frontend, both built from the repository
root. `./build.sh [tag]` builds both.

`compose.yaml` runs them with a MariaDB server:

```sh
cp .env.dist .env   # set DB_PASSWORD
./build.sh
docker compose up -d   # UI on http://localhost:8080
```

The database is in the volume `db-data` (`printjob_db-data` in `docker volume
ls`) and is not published;
`docker compose down -v` deletes it. It starts empty, so data of a development
database has to be imported. The schema rules under "Traps" apply to it too.

`compose.traefik.yml` is the same stack behind a Traefik that runs separately:

```sh
docker compose -f compose.traefik.yml up -d
```

It needs `APP_HOST` in `.env`, and Traefik with an entrypoint `web` on the
existing network `web`. It publishes no ports. The UI is at `http://$APP_HOST/`,
the API at `/api` on the same host: Traefik strips the prefix, and the frontend
gets `API_URL=/api`. It shares the project name and volumes with `compose.yaml`,
so a change to the services belongs in both files.

The images also run on their own:

```sh
docker run -d -p 3055:3055 --env-file server/.env -e PORT=3055 \
	-v printjob-config:/app/server/config printjob-server
docker run -d -p 8080:80 -e API_URL=http://localhost:3055 printjob-frontend
```

- **Server**: takes the `DATABASE_*` variables of `server/.env.dist` and `PORT`
  (default 3055). Inside a container `localhost` is the container itself, so for
  a database on the host use `--add-host host.docker.internal:host-gateway` and
  `DATABASE_HOST=host.docker.internal` (the database must accept connections
  from there), or `--network host`. `--env-file` keeps quotes as part of a
  value. The cost factors are in the volume `/app/server/config`. The catalog is
  part of the image, so rebuild after editing it.
- **Frontend**: nginx with the built files. `API_URL` (default
  `http://localhost:3055`) is the server's URL **as the browser reaches it**,
  not a Docker network name. It is read at container start: nginx serves it as
  `/config.js` (`frontend/nginx.conf.template`), which `environment.ts` reads.
  The development server ignores it and serves the empty `src/config.js`.
- The languages are at `/en/` and `/de/`; other paths redirect according to the
  browser's language.

## Data and units

```
Vendor 1──* FilamentType 1──* FilamentColor 1──* Spool
Job 1──* Buildplate *──* FilamentColor
                    (join: buildplateColors, with `amount`)
```

- Money is in **cents** (`priceCents`, the list prices such as
  `spoolPriceCents`, `estimatedCost`, all cost fields).
- `amount` and all weights are in **grams**, `printTime` is in **minutes**.
- Spool weights are **gross**, as on a scale: filament left is
  `currentWeight - emptyWeight`, spool size is `fullWeight - emptyWeight`.
- A spool is a `spool` or a `refill` (no spool of its own). `POST
  /spools/:id/mount` turns a refill into a spool and keeps the filament grams.
- Ids are UUIDs, except spool ids (integers starting at 1111).
- Job status: `queued`, `printing`, `done`, `paid` (`shared/src/enums.ts`).

Cost (`server/src/services/priceCalculator.ts`):

```
plate  = sum(centsPerGram(color) * amount) + printTime * minutePrintCost + plateFixCost
job    = sum(plate * count) + jobSetupCost + distinct colors * colorFixCost
```

`centsPerGram` is the sum of `priceCents` over the sum of spool sizes, for the
spools of the color that have a price. Without any it is the type's list price
of one spool, `spoolPriceCents / netWeight`; the bulk and refill prices are
only offered in the spool form. So a job's cost can change when spools are
added or deleted.

The factors are stored in `server/config/settings.json` (not in git; defaults
in `server/src/config.ts`). `job.estimatedCost` is the rounded total, saved
when a job is opened or updated, so the job list can show an older value.
Calculated costs can contain fractions of a cent.

## The filament catalog

`server/data/catalog.json` is the only source of vendors, types and colors; the
API is read-only for them (`GET /catalog`). The server imports it on every
start, so **restart after editing it**.

```json
{ "vendors": [ {
	"name": "Bambu Lab",
	"weights": { "net": 1000, "spool": 240, "refill": 30 },
	"types": [ {
		"name": "PLA Basic",
		"prices": { "spool": 1999, "spoolBulk": 1499, "refill": 1699, "refillBulk": 1299 },
		"colors": [ { "name": "Red (10200)", "hex": "C12E1F" } ]
	} ]
} ] }
```

- `weights`: filament on a new spool, and the empty weight of a spool and of a
  refill. Set per vendor; a type may override single values.
- `prices`: cents for one spool, set per type. Only `spool` is required.
- Entries are matched by `key`, which defaults to `name`. **To rename an entry,
  add `"key": "<old name>"`**, or it becomes a new entry and the spools stay on
  the old one.
- Removed entries are marked `discontinued`, never deleted. They are not offered
  in dropdowns but still shown where they are used.
- An invalid file (unknown property, duplicate key) stops the server start.
- A new property needs `entities/catalog.ts`, the entity and model, and
  `services/catalogImporter.ts`.

## The API contract system

A **contract** describes one endpoint: `method`, `path`, `params`, `query`,
`body` and `response` (zod schemas). `response: null` means `204 No Content`.
Server and frontend import the same objects from `contracts`.

```ts
update: contract({
	method: 'PATCH',
	path: '/spools/:id',
	params: SpoolIdParamsSchema,
	body: SpoolUpdateSchema,
	response: SpoolDetailSchema,
}),
```

```
component → ApiService → ApiClient ──HTTP──> route() → handler → Sequelize
```

**Server, `route(router, contract, handler)`** (`server/src/http/route.ts`)

- Parses `params`, `query` and `body`; a mismatch is a `400`.
- The handler gets typed `{ params, query, body, req, res }`.
- The handler **returns** plain data or Sequelize instances. They are converted
  with `toJSON()` and parsed with `response`; a mismatch is a `500`, logged as
  `... does not match its contract`.
- Errors are thrown: `NotFoundError('Job')` or `HttpError(status, code, message)`.
  Async errors reach the error handler by themselves; no `try/catch` needed.

**Frontend, `ApiClient.request(contract, { params, query, body })`**

- Validates the **body** before sending (not params or query).
- Parses the response, so date strings become `Date` objects.
- Throws `ApiRequestError` (error status or `NETWORK`),
  `ApiRequestValidationError` or `ApiResponseValidationError`.
- Components never use it or `HttpClient` directly; they call `ApiService`.
- `applyServerErrors(form, error)` can put field errors on a form. No component
  uses it yet.

Error responses all look like this:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "...", "location": "body", "issues": [] } }
```

Conventions: ids go in the path, updates are `PATCH` with a partial body,
deletes return `204`.

## How to add an endpoint

The example below (spools of one color) is **not** in the code; it shows the
steps.

1. Add the contract to its group in `shared/src/api/contracts.ts`:
   ```ts
   byColor: contract({
   	method: 'GET',
   	path: '/colors/:id/spools',
   	params: IdParamsSchema,
   	response: z.array(SpoolSchema),
   }),
   ```
2. Build shared (`npm run build` in `shared/`, or have `watch` running).
3. Add the handler in `server/src/routes/spools.ts`:
   ```ts
   route(router, api.byColor, async ({ params }) => {
   	await findColor(params.id); // throws NotFoundError
   	return Spool.findAll({ where: { colorId: params.id } });
   });
   ```
4. Add a method to `frontend/src/app/services/api/api.service.ts`:
   ```ts
   getColorSpools(id: string): Promise<Spool[]> {
   	return this.client.request(contracts.spools.byColor, { params: { id } });
   }
   ```
5. Call it from a component.

## How to add or change a field

Missing one of these usually gives no compile error.

1. `shared/src/entities/<name>.ts`
   - the row schema (`<Name>Schema`);
   - `<Name>UpdateSchema`: add it to `.pick({...})`, or it cannot be changed;
   - `<Name>CreateSchema`: with `.omit(...)` a new field is **required** unless
     listed in `.partial()`; with `.pick(...)` (jobs) it is **ignored** unless
     listed.
2. Build shared.
3. `server/src/models/<name>.ts`: the `declare` field, the `init()` entry and
   the optional keys of the creation attributes. Give new columns a
   `defaultValue` or `allowNull: true` so existing rows stay valid.
4. `server/src/routes/<name>s.ts` (plates: `plates.ts`): add it to
   `save({ fields: [...] })`. **Without this, the update answers 200 but the
   value is not saved.**
5. Frontend: form, component and template; then translations.

## How to add a new resource

1. `shared/src/entities/<name>.ts` with row, create and update schemas; export
   it from `shared/src/index.ts`. Shapes with relations go in `composites.ts`.
2. A group in `contracts.ts`.
3. Model in `server/src/models/`; call `initModel` and define associations in
   `models/index.ts`.
4. Router in `server/src/routes/`; mount it with `router.use('/', xRouter)` in
   `routes/index.ts` (contract paths are already complete).
5. `ApiService` methods, component, and an entry in `app.routes.ts`.

## Traps

- **The database schema changes on every server start.**
  `sequelize.sync({ alter: true })` adds, changes and **drops** columns to
  match the models. Removing a model attribute deletes that column and its
  data. **A rename is a drop plus an add, so the data is lost.** Back up the
  database and migrate the data before renaming or removing anything.
- **Unlisted fields vanish.** The response schema silently drops keys it does
  not contain.
- **Returned models are only checked at runtime.** Returning the wrong model
  compiles.
- **After `create()`, return `x.reload()`.** Otherwise columns without a
  default are missing and the response check fails with a 500.
- **Integers:** `z.int()` rejects fractions. Round computed values before
  putting them in such a field.
- **Path and query values are strings**; use `z.coerce` for numbers
  (`SpoolIdParamsSchema`). No endpoint uses `query` yet, so it is untested.
- **Route order:** all routers share `/`. Register `/spools/stats` before
  `/spools/:id`.
- **Unique columns:** declare them as named `indexes` on the model. Column-level
  `unique: true` adds another index on every `sync({ alter: true })`.
- **Never call `res.json()` in a handler**; return the data.
- **Colors** only come from the variables in `theme.css`, or a theme stops
  working. Derived ones are declared on `body`, not `:root`.
- **`styles.css` sets `font-weight` on every element**, so a weight on a parent
  is not inherited; set it on the element that holds the text.
- **A change to `angular.json`** (such as its `styles` list) needs a restart of
  the dev server.
- **Text inputs give strings.** Convert with `Number()` before sending.
- **zod:** in `shared/` write `import * as z from 'zod'` (a named import puts
  ~250 kB of locales into the frontend). In `server/` and `frontend/` import
  `z` from `@printjob/shared`; do not install zod there.
- **Relative imports in `shared/` need the `.js` extension.**
- **Server import aliases:** `@models`, `@/...`, `@db`, `@routes`.

## Dependencies

`.npmrc` in each package blocks unreviewed install scripts
(`strict-allow-scripts`), git dependencies (`allow-git=none`) and versions
younger than 7 days (`min-release-age`). See "Dependency security" in
[README.md](README.md). Check new packages carefully before adding them.

3MF file parsing was removed on purpose and will be handled separately. Do not
re-add `@polar3d/file-analyzer` without asking.

## Scope notes

Schemas check **structure only** (types, null, optional, enums, id format).
Business rules (ranges, positive values, hex colors) are planned as a separate
step; do not add them on the side.

## Working conventions

- Style: tabs (spaces in YAML), single quotes (`.editorconfig`). All files use LF line endings
  (`.editorconfig`, `.gitattributes`). Commit formatting changes separately.
- Commits are small and cover one topic. Stay on the current branch. Commit or
  push only when asked.
- Before calling a change done: build shared, type check the server, run the
  frontend tests and build, and exercise the changed endpoint against a
  running server. Run the `npm` scripts themselves, not only the tools behind
  them.

Keep this file up to date when the structure or a rule changes.
