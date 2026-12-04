# MongoDB Atlas setup

## Create the database service

1. Open https://www.mongodb.com/atlas and create or sign in to your account.
2. Create a project for Dueboard.
3. Create a cluster. Choose the free option if it is available in your account, and confirm the displayed cost before continuing. Available names and regions can change.
4. Create a database user with a unique password. This user is separate from the account used to sign into Atlas. Grant read and write access to the dueboard database.
5. Add your current public IP address to the project's IP access list. Add the college network address when testing from a lab if needed.
6. Open the cluster's Connect action and choose the driver connection method for Node.js. Copy the Atlas-provided connection string.

## Configure Dueboard

Open the .env file in the project root. If it is missing, copy .env.example first. Enter your complete connection string as the value of MONGODB_URI, and retain MONGODB_DATABASE=dueboard. Replace Atlas placeholders with the database username and password. Reserved characters in the username or password need percent encoding in the URI.

Never paste the connection string into React source or commit .env. The database and collection are created on the first successful save if the database user has the required permissions.

## Start and check

```powershell
pnpm dev
```

1. Wait for the API startup line showing port 4000.
2. Open http://127.0.0.1:5173.
3. Add a clearly labelled temporary coursework entry.
4. Confirm the document appears in Atlas under dueboard, collection assessmententries.
5. Restart the application and confirm the entry is still present.
6. Edit and delete it, checking that the Atlas document changes and disappears.

## Connection problems

- Missing configuration: fill in MONGODB_URI in the project-root .env.
- Authentication: check the database user credentials, not the Atlas website password.
- Timeout: confirm the cluster is available, your current IP is permitted and the network permits Atlas connections.
- A changed network: update the IP access list and restart the API.
- Port unavailable: stop the other process using port 4000 or 5173. The submitted API must remain on port 4000.

References: [Atlas connections](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/), [Mongoose connections](https://mongoosejs.com/docs/connections.html).
