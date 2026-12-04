# Verification results

Date: 4 December 2026.

## Environment

Windows, Node.js 24.22.3, pnpm 11.25.0, Vite 8.4.1 and a temporary MongoDB 8.0.16 process. These checks used an isolated verification database, not MongoDB Atlas. Sample records were labelled as samples and stored only in that temporary database.

## Build and automated checks

- Lockfile installation completed successfully.
- pnpm test: 12 passed, 0 failed.
- pnpm build: completed successfully.
- Server JavaScript syntax checks passed.
- Missing Atlas configuration produces an explicit startup error.
- Source inspection found no code comments.

## Browser checks

- Added coursework through the form and viewed the saved record.
- Submitted an empty form and observed linked validation errors.
- Entered a calendar date, saved it and reopened it correctly.
- Searched coursework by module name.
- Edited remaining hours and progress, then found the record through the Completed filter.
- Cancelled deletion with Escape and confirmed the record remained.
- Confirmed deletion and observed the record disappear.
- Checked that the corrected confirmation dialog returns keyboard focus to its trigger after cancellation.
- Verified the priority label for nine hours of work due two days later.
- Checked the seven-day count and workload chart against the sample records.
- Inspected the overview at 375px and checked the editor at the same width, with no horizontal overflow.
- Checked an 812px landscape viewport.
- Opened the built application on port 4000 and refreshed a direct edit URL successfully.
- No browser errors or warnings were reported during the final production-page checks.

## Pending checks

- Configure the actual MongoDB Atlas account, database user and network access.
- Repeat the manual persistence and CRUD checks against Atlas.
- Publish the dedicated GitHub repository and actual GitHub Wiki pages.
- Confirm the Moodle submission link and any subsequent lecturer updates.
