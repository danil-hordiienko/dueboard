# Architecture

## Main parts

React displays the pages. Vite runs the development client. Axios sends HTTP requests. Express receives them on port 4000. Mongoose reads and writes documents in MongoDB Atlas.

During development the browser opens port 5173. Vite forwards paths beginning /api to the Express API on port 4000. The browser never receives the Atlas password.

## Files

| File | Job |
| --- | --- |
| src/main.jsx | Start React and BrowserRouter |
| src/App.jsx | Shared layout and page routes |
| src/pages/Overview.jsx | Load records and show summary totals |
| src/pages/DeadlineBoard.jsx | Load, search, filter, sort and delete records |
| src/pages/DeadlineEditor.jsx | Fetch a record for editing |
| src/components/AssessmentForm.jsx | Form state and POST/PUT requests |
| src/components/AssessmentCard.jsx | Display one document |
| src/components/WorkloadSummary.jsx | Seven-day hours chart |
| src/assessmentApi.js | Axios address, timeout and request messages |
| server/app.js | Express routes and request validation |
| server/AssessmentEntry.js | Mongoose schema and model |
| server/config.js | Atlas configuration and port 4000 |
| server/start.js | Connect to MongoDB and open the server |
| shared/assessment.js | Allowed values and input checks |
| shared/planning.js | Date and priority calculations |

## State and navigation

Each page loads the data it needs using useEffect. useState stores the results and any loading or error message. The effect cancels its request when the page closes.

The form keeps each input in a separate state variable. On submit it prevents a browser reload, builds an object and sends POST for a new record or PUT for an existing record. A successful response returns to the list, which fetches the latest records.

Delete first opens window.confirm. Cancelling sends no request. A successful DELETE removes the entry from the list's local state. A failed request retains the record and displays a message.

## API

| Method | Path | Successful result |
| --- | --- | --- |
| GET | /api/readiness | Connected status |
| GET | /api/assessments | Coursework array |
| POST | /api/assessments | Saved document, status 201 |
| GET | /api/assessments/:entryId | One document |
| PUT | /api/assessments/:entryId | Updated document |
| DELETE | /api/assessments/:entryId | Status 204, no body |

MongoDB stores the documents in dueboard.assessmententries. The schema contains taskName, moduleName, deadlineDate, plannedHours, stage and details, plus MongoDB's _id and Mongoose timestamps.

The browser uses built-in input validation. The API independently checks allowed fields and values, then the Mongoose schema validates the document. Requests with unknown IDs or unavailable database connections receive JSON errors.

## Extra feature

Priority starts with overdue work, then work due today, high workload, and other upcoming work. Daily workload is remaining hours divided by days left including today. Completed work is excluded from active totals. The seven-day chart adds the hours due on each date.

The reference date is calculated when a page renders. There are no background reminders or midnight timers.

## Verification

The 12 Node tests cover the API, stored documents, invalid inputs and priority calculations. They use a separate temporary MongoDB database.

The application was also checked with the Dueboard Atlas cluster on 10 December 2026. A record was added and edited through the browser, remained after restarting the application, and was removed through the API. The changes were checked directly in Atlas. Installation from a fresh clone passed with the committed lockfile. No production build was run.
