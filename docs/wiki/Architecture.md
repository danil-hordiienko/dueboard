# Architecture

## Data flow

React form → axios HTTP request → Express route → validation → Mongoose model → MongoDB Atlas → JSON response → React state.

The React client is initialised with Vite. BrowserRouter maps /overview, /deadlines, /new-deadline, /deadlines/:entryId/revise and /guide to page components. Shared layout and collection state persist between page changes.

During development Vite proxies /api to the loopback Express server on port 4000. The production build is served directly by Express on the same port. The client never receives database credentials.

## API

| Method | Path                      | Successful result                               |
| ------ | ------------------------- | ----------------------------------------------- |
| GET    | /api/readiness            | 200 with ready status when MongoDB is connected |
| GET    | /api/assessments          | 200 with an array of coursework documents       |
| POST   | /api/assessments          | 201 with the saved document                     |
| GET    | /api/assessments/:entryId | 200 with one document                           |
| PUT    | /api/assessments/:entryId | 200 with the replaced editable fields           |
| DELETE | /api/assessments/:entryId | 204 with no body                                |

Invalid input returns 400, an unknown record returns 404, an oversized request returns 413, an unsupported request content type returns 415, and unavailable database operations return 503. Requests with an unapproved browser origin return 403. The application binds to loopback and does not provide account authentication.

## Document fields

| Field                | Type and purpose                                     |
| -------------------- | ---------------------------------------------------- |
| taskName             | Required text, up to 120 characters                  |
| moduleName           | Required text, up to 80 characters                   |
| deadlineDate         | Valid YYYY-MM-DD calendar date between 2000 and 2100 |
| plannedHours         | Remaining hours, 0.5–500 in half-hour steps          |
| stage                | not-started, working or finished                     |
| details              | Optional text up to 1,000 characters                 |
| _id                  | MongoDB document identifier                          |
| createdAt, updatedAt | Mongoose timestamps                                  |

The same editable-field validation runs in the browser and the API. Server code selects allowed properties explicitly. Mongoose also validates stored types, ranges and status values. Calendar arithmetic operates on date-only values to avoid daylight saving errors.

## Components and state

StudyNavigation provides client navigation. PageHeading supplies consistent page introductions. AssessmentForm manages editable values, validation and pending saves. AssessmentCard presents a record. WorkloadSummary displays actual saved workload. DeleteConfirmation provides a modal confirmation and error recovery. CollectionState handles loading, failure and empty results.

useAssessmentBook loads the collection with axios, cancels obsolete collection requests, updates state after successful writes and refreshes the saved list. Individual edit pages fetch their document separately, supporting direct links and browser refreshes. The current Dublin date updates periodically and when the window regains focus.

## Verification

The Node test runner starts a temporary MongoDB process for isolated API tests. This uses the same Express application and Mongoose model as normal startup, without requiring an Atlas account. Normal startup separately requires explicit Atlas configuration. Passing local tests does not establish that a particular Atlas account or network is correctly configured.
