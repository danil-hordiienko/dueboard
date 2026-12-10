# Verification results

Date: 10 December 2026.

## Observed checks

- Existing Node tests: 12 passed, 0 failed.
- The tests use temporary MongoDB 8.0.16 and do not connect to Atlas.
- Tests cover actual database CRUD, data retained across API and connection restarts, invalid inputs, date calculations and priority order.
- Browser checks passed for form creation, editing, search, completion filtering, cancelled and confirmed deletion, and failed saves retaining input.
- Desktop, phone and landscape layouts were checked with no horizontal overflow or browser runtime errors.
- Parsed 27 authored source and configuration files: zero code comments.
- A fresh clone from GitHub installed successfully with pnpm install --frozen-lockfile --ignore-scripts.
- No production build was run.

## Atlas check

- The normal application startup connects to the free Dueboard cluster on MongoDB Atlas.
- Database: dueboard. Collection: assessmententries.
- The database user has readWrite access to dueboard, and the current computer's IP address is allowed.
- A temporary record was created through the browser and found in Atlas.
- Its remaining hours were edited through the browser and checked in the same Atlas document.
- The record remained available after stopping and restarting the application.
- DELETE returned 204 and the document was absent from Atlas afterwards.
- The three labelled Demo examples from the earlier local preview were copied into Atlas.
- The connection string is stored only in the ignored local .env file.

## Publication

- Code: https://github.com/danil-hordiienko/dueboard
- Wiki: https://github.com/danil-hordiienko/dueboard/wiki
- The public Wiki contains Home, User Guide and Architecture pages.
- Moodle submission has not been made.
