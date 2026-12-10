# Manual checks

Use your MongoDB Atlas connection before submission. A local preview database does not count as Atlas verification.

1. Set MONGODB_URI in .env to the connection string supplied by your Atlas cluster.
2. Start pnpm dev and open http://127.0.0.1:5173. The API must listen on port 4000.
3. Add a clearly named demonstration entry.
4. In Atlas, open the dueboard database and assessmententries collection. Find the document and its _id.
5. Refresh the browser and restart the API. Confirm the document remains.
6. Edit the title, remaining hours and progress. Check the same document in Atlas.
7. Search by name and module. Check progress filters and sorting.
8. Mark the entry Completed and verify it is excluded from active workload.
9. Cancel deletion in the browser confirmation, then confirm it. Check the document disappears from Atlas.
10. Check a blank form, invalid year/date, negative hours and whitespace-only names are rejected.
11. Confirm a failed request leaves the form values or existing record available for retry.
12. Check narrow phone and desktop layouts.

Use only your own demonstration documents when checking deletion. Do not put an Atlas password or connection string in screenshots, GitHub Issues or the Wiki.
