# A ToDo List application

I wrote this application in 14 hours from 7pm to 9am to practice React Native, Expo, and to try out Better Auth.

In the end, I decided to implement my own authentication system because Better Auth required cookies to function which are not supported on some native platforms.

## Installing dependencies
```bash
npm install # inside /api
npm install # inside /todo-tracker
```

## Running the application

### The REST API and the database
I have used SQLite v3 which is a file-based database. So a sqlite.db file needs to be created inside the `/api` directory.
```bash
# /api
touch sqlite.db
```

Next, the required tables should be created. For this, just run the SQL scripts inside the `/migrations` directory.

Finally, copy the `.env.example` file, rename it to `.env`, and change it to your requirements.
```bash
cp .env.example .env
```

Now the API can be run using
```bash
npm start
npm run dev # for auto reloading on file change
```

### The native mobile app
I recommend running it using Expo Go as it has the easiest setup process, although Android Studio would offer better debugging features.

The easiest setup to allow a connection from the app to the api I could come up with was using Ngrok.
To do this, first install Ngrok and go through the setup process. Then, with the api up and running, execute the following command
```bash
ngrok http 8000 # or whatever port you used for the api
```
Then, copy and paste the public URL (https://***.ngrok-free.app) inside `/todo-tracker/lib/api.ts`

Afterwards, the front-end is also ready to go! Run it using
```bash
# Run inside /todo-tracker
npm start
```


## What I would do with more time
- ESLint and standardise the project code
- Tree-shake `react-native-paper` to reduce build-sizes
- Run React's security and performance benchmarks and implement their recommendations
- Use an ORM instead of raw SQL queries
- Improve the UI
