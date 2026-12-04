# Dueboard

Dueboard is a coursework planner built with MongoDB Atlas, Express, React and Node.js. It keeps deadlines, module names, remaining work estimates and progress in one place.

## Features

- Create, view, edit and delete coursework deadlines.
- Search coursework and module names, filter by progress or overdue status, and sort by priority, date or hours.
- See open deadlines, overdue work and the remaining hours due in the next seven days.
- Prioritise coursework using its deadline and estimated daily workload.
- Confirm deletions and receive field-specific validation and recoverable error messages.
- Use a responsive interface with keyboard navigation, visible focus, labelled forms and reduced-motion support.

## Requirements

- Node.js 22.12.0 or newer; development checks use Node.js 24.22.3.
- pnpm 11.25.0.
- An internet connection and a MongoDB Atlas cluster.

The Vite React scaffold was initialised with create-vite 9.4.0. Direct dependencies are pinned in package.json and transitive dependencies in pnpm-lock.yaml.

If pnpm is not installed, install Node.js from https://nodejs.org first, reopen PowerShell and run:

```powershell
npm install --global pnpm@11.25.0
```

## Install and configure

Open PowerShell in this project folder:

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env
notepad .env
```

If .env already exists, edit it instead of overwriting it. Set MONGODB_URI to the Atlas connection string and keep MONGODB_DATABASE=dueboard. Follow [Atlas setup](docs/Atlas-Setup.md) if you do not have a cluster. The server requires an explicit mongodb+srv:// URI and does not fall back to a local database.

The .env file is ignored by Git. Never place the connection string in client source, screenshots, Issues or documentation.

## Run in development

```powershell
pnpm dev
```

Open http://127.0.0.1:5173. Express listens on port 4000. Vite forwards /api requests to Express, so the browser uses one origin. Stop with Ctrl+C. Both processes are stopped if either development process exits.

To run them in separate terminals, use pnpm server and pnpm client.

## Build and run the submitted version

```powershell
pnpm build
pnpm start
```

Open http://127.0.0.1:4000. Express serves both the built React application and the API. Refreshing a known client route is supported.

## Verify

```powershell
pnpm test
pnpm build
```

Tests use a separate temporary MongoDB 8.0.16 process and never connect to Atlas. The first test run downloads the official MongoDB binary when it is not cached. For an existing compatible binary, MONGOMS_SYSTEM_BINARY can specify its absolute path. Test database contents are discarded when tests finish.

Tests cover calendar validation, daylight saving boundaries, workload ordering, real database CRUD, persistence across API and connection restarts, invalid inputs, origin checks, simultaneous deletion and database unavailability. Run the separate [manual checks](docs/Manual-Checks.md) against Atlas before submission.

## Project layout

```text
server/          Express application, Atlas configuration and Mongoose model
src/components/  Navigation, forms, cards, chart and confirmation dialog
src/pages/       Overview, deadline board, editor and in-app guide
shared/          Validation and calendar/workload rules
tests/           Isolated database integration and planning tests
docs/            Setup, architecture, verification and submission guidance
docs/wiki/       Pages ready to publish in the GitHub Wiki
```

## Documentation

- [User Guide](docs/wiki/User-Guide.md)
- [Architecture and API](docs/wiki/Architecture.md)
- [Atlas setup](docs/Atlas-Setup.md)
- [Manual verification](docs/Manual-Checks.md)
- [Recorded local checks](docs/Verification-Results.md)
- [Submission checklist](docs/Submission-Checklist.md)

The files in docs/wiki are prepared source pages. They must also be published in the repository's actual GitHub Wiki to meet the submission requirement.

## Scope

This is a local, single-user application with a shared coursework collection. It has no accounts, email notifications or automatic reminders. Deadlines are calendar dates interpreted relative to Europe/Dublin; exact submission times belong in notes. Remaining hours are manually estimated, not measured. The priority guide considers individual tasks and does not allocate a complete study timetable.

## References

- [React](https://react.dev/learn)
- [Vite](https://vite.dev/guide/)
- [React Router](https://reactrouter.com/start/declarative/installation)
- [axios](https://axios-http.com/docs/intro)
- [Express](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/docs/)
- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/)
