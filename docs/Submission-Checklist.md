# Submission checklist

## Repository

- Create a dedicated GitHub repository for Dueboard.
- Track changes throughout development with meaningful commits.
- Use GitHub Issues to record tasks, problems and milestones.
- Commit source files, package.json, pnpm-lock.yaml, pnpm-workspace.yaml and documentation.
- Keep .env, node_modules, temporary test databases and dist out of Git.
- Inspect the code for comments before submission; the project instructions prohibit code comments.

## Wiki

- Enable the repository Wiki if available in the repository settings.
- Publish docs/wiki/Home.md as Home, docs/wiki/User-Guide.md as User-Guide and docs/wiki/Architecture.md as Architecture.
- Open the actual GitHub Wiki and check its navigation and User Guide.
- Files under docs/wiki alone do not satisfy the requirement for a published Wiki.

## Final verification

- Configure MongoDB Atlas and complete docs/Manual-Checks.md against it.
- Verify clean installation, tests, production build and startup.
- Confirm the server runs on port 4000 and the development browser opens port 5173.
- Check the final code and documentation are present on GitHub.
- Submit the GitHub repository link using the Moodle submission facility provided by the lecturer.
- The recorded deadline is 11 December 2026 at 16:00. Check Moodle for subsequent changes.
- Do not modify the submitted code or documentation after the deadline.
- Prepare to explain the data flow, validation, routes, model, hooks and workload rule.
- The recorded viva is 16 December 2026, 14:00–16:00, Computer Lab 4; attendance is mandatory. Check for subsequent updates.

## Suggested Issues

- Set up the Vite client and Express API.
- Connect the server to MongoDB Atlas.
- Add coursework listing and creation.
- Add editing and deletion.
- Add priority ordering, search and workload overview.
- Check validation and unavailable-server behaviour.
- Verify the application against Atlas.
- Publish the Wiki and complete the submission checks.
