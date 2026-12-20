# eventhive api

event and ticket booking platform backend built with node.js, typescript, express 5, and postgresql (`pg`).

## tech stack

- node.js & typescript (strict mode)
- express 5.x
- postgresql with native `pg` (`pool`)
- `bcrypt` for password hashing
- `jsonwebtoken` for jwt authentication
- `zod` for request validation
- `tsup` for bundling

## setup instructions

1. install dependencies:
   ```bash
   npm install
   ```

2. create a `.env` file from `.env.example` and fill in your postgresql connection string and jwt secret:
   ```bash
   cp .env.example .env
   ```

3. run in development mode:
   ```bash
   npm run dev
   ```

4. build and run in production:
   ```bash
   npm run build
   npm start
   ```

## environment variables

| variable | description | example |
| :--- | :--- | :--- |
| `port` | server port | `5000` |
| `database_url` | postgresql connection url | `postgresql://neondb_owner:npg_ot9wWA8eqHyR@ep-falling-cherry-binw67aj.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require` |
| `jwt_secret` | secret key for signing jwts | `abdulahad000` |
| `jwt_expires_in` | token expiration duration | `7d` |

## api endpoints

### auth
- `post /api/v1/auth/signup` - register a new user (`attendee` or `organizer`)
- `post /api/v1/auth/login` - log in and receive a jwt token

### events
- `post /api/v1/events` - create an event (`organizer` only)
- `get /api/v1/events` - get all events (supports `?search=`)
- `get /api/v1/events/:id` - get a single event with organizer details
- `patch /api/v1/events/:id` - update an event (owner `organizer` only)
- `delete /api/v1/events/:id` - delete an event without confirmed bookings (owner `organizer` only)

### bookings
- `post /api/v1/bookings` - book tickets for an event
- `get /api/v1/bookings` - get bookings for the logged-in user
- `patch /api/v1/bookings/:id/cancel` - cancel a booking and restore available seats

## deploy to vercel

1. build the project with `npm run build`
2. log in to vercel with `vercel login`
3. deploy to production with `vercel --prod`

## links

- **live deployment:** `nodejs-project-in-programming-hero.vercel.app`
- **interview video:** `https://drive.google.com/file/d/1db_Kf6OGnTZ_UIl1mU4tMq1X9Jdf8zzC/view?usp=drive_link` , `https://drive.google.com/file/d/1pJ4WG3dHQzb__zk_lv0Y_eYJNYCWO91o/view?usp=drive_link`
