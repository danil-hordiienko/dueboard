# Dueboard

A simple coursework planner built with MongoDB Atlas, Express, React and Node.js. It keeps deadlines, remaining hours and progress together, so it is easier to see what needs attention.

## What it does

- Add, view, edit and delete coursework.
- Store a module, deadline, remaining hours, progress and optional notes.
- Search and filter the list.
- See the next seven days of workload and a simple priority order.

## Run

Use Node.js 22.12 or newer and pnpm 11.25.0.

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env
```

Copy .env.example only on the first setup. Open .env and set MONGODB_URI to your MongoDB Atlas connection string. Keep MONGODB_DATABASE=dueboard. The connection string contains your database username and password. Do not commit .env.

```powershell
pnpm dev
```

Open http://127.0.0.1:5173. The Express API runs on port 4000. Vite forwards /api requests to it. Stop with Ctrl+C. To use separate terminals, run pnpm server and pnpm client.

## Read the code in this order

1. src/main.jsx starts React and BrowserRouter.
2. src/App.jsx places the navigation, routes and footer on the page.
3. src/pages/DeadlineBoard.jsx loads the saved list and handles deletion.
4. src/components/AssessmentForm.jsx stores the form values and submits them.
5. src/pages/DeadlineEditor.jsx loads an existing record when editing.
6. src/assessmentApi.js contains the shared Axios client.
7. server/app.js handles HTTP requests.
8. server/AssessmentEntry.js describes the MongoDB document.
9. server/start.js connects to Atlas and starts port 4000.
10. shared/planning.js calculates dates, workload and priority.

useState stores the form values and loaded records. useEffect loads records when a page opens. The browser asks for confirmation before deleting an entry.

## Data flow

React form -> Axios -> Express route -> validation -> Mongoose -> MongoDB Atlas.

Express replies with JSON. React uses the response to display the saved data. Editing uses PUT. Deleting uses DELETE, then removes the entry from the displayed list after the server confirms success.

Each coursework document contains taskName, moduleName, deadlineDate, plannedHours, stage and details.

## Documentation and submission

The [GitHub Wiki](https://github.com/danil-hordiienko/dueboard/wiki) contains the [User Guide](https://github.com/danil-hordiienko/dueboard/wiki/User-Guide) and [Architecture](https://github.com/danil-hordiienko/dueboard/wiki/Architecture). The matching source pages are kept in docs/wiki.

Normal startup requires a real Atlas connection. See [Atlas setup](docs/Atlas-Setup.md) and [verification results](docs/Verification-Results.md).

This is a local, single-user project with a shared collection. It has no login or automatic reminders.

## References

- React: https://react.dev/learn
- Vite: https://vite.dev/guide/
- React Router: https://reactrouter.com/
- Axios: https://axios-http.com/
- Express: https://expressjs.com/
- Mongoose: https://mongoosejs.com/
- MongoDB Atlas: https://www.mongodb.com/docs/atlas/
