# Manual checks

Perform these checks against the configured MongoDB Atlas database before submission. Record the date, environment and result in your own development records.

1. Install from the lockfile and run pnpm test and pnpm build.
2. Start the production version using pnpm start and open http://127.0.0.1:4000.
3. Add a temporary entry and verify its document in the Atlas assessmententries collection.
4. Refresh the browser and restart the API. Confirm the record remains.
5. Change its name, remaining hours and progress. Confirm both the UI and Atlas reflect the change.
6. Search by module and coursework names; check filters and all sort options.
7. Test date boundaries: overdue, today, tomorrow and beyond the seven-day period.
8. Complete an entry and verify active counts and workload decrease. Find it with the Completed filter.
9. Cancel a deletion, then confirm one. Refresh and verify the record is gone in both the UI and Atlas.
10. Submit blank fields, an invalid date and invalid hours. Check the summary, inline messages and preserved values.
11. Stop the API during an attempted save and delete. Verify errors, preserved input and retry behaviour after restart.
12. Check a narrow phone layout, landscape layout and desktop. Navigate forms and the confirmation dialog with the keyboard, including Escape to cancel deletion.
13. Open and refresh each client route directly in the production version.
14. Check browser console errors and ensure database credentials are absent from client files and responses.
15. Remove only the temporary records created for these checks.
