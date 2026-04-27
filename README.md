# Workshop App

A full-stack workshop registration app built with React, Express, MongoDB, and JWT authentication.

Users can browse available workshops, create an account, log in, view workshop details, register for a workshop, and see their registered workshops from the dashboard. Admin-protected backend routes are also available for creating, updating, and deleting workshops.

## Project Structure

```text
workshop-app/
  backend/      Express API, MongoDB models, auth, workshop routes
  frontend/     React app for users to browse and register
```

There is also a `fajrweb/` folder in the workspace that appears to be a duplicate/older project copy. The active app described here uses `backend/` and `frontend/`.

## Tech Stack

- Frontend: React, React Router, Bootstrap
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Auth: JWT and bcryptjs
- Fallback mode: in-memory users and workshop data when MongoDB is unavailable

## Features

- User registration and login
- JWT-protected pages and API routes
- Workshop listing on the home page
- Workshop details page
- Workshop registration
- Dashboard showing the current user's registered workshops
- Admin-only API routes for workshop management
- Sample workshop seed data for MongoDB
- In-memory fallback data for local testing without MongoDB

## Prerequisites

- Node.js 20 or newer recommended
- npm
- MongoDB Atlas or local MongoDB, optional because fallback mode is supported

## Environment Variables

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Notes:

- `JWT_SECRET` is required for login/register tokens.
- `MONGO_URI` is optional for local testing. If it is missing or MongoDB cannot be reached, the backend logs that it is using in-memory fallback data.
- Fallback data resets when the backend process restarts.

Optional frontend API override:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

If this is not set, the frontend already defaults to `http://localhost:5000/api`.

## Install Dependencies

From the repo root:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Dependencies are already present in this workspace, but these commands are what a fresh clone needs.

## Run The App

Open two terminals.

Terminal 1, start the backend:

```bash
cd backend
npm start
```

The API runs at:

```text
http://localhost:5000
```

Terminal 2, start the frontend:

```bash
cd frontend
npm start
```

The React app runs at:

```text
http://localhost:3000
```

## API Endpoints

Auth:

```text
POST /api/auth/register
POST /api/auth/login
```

Workshops:

```text
GET    /api/workshops
GET    /api/workshops/:id
GET    /api/workshops/me/registered      Requires JWT
POST   /api/workshops/:id/register       Requires JWT
POST   /api/workshops                    Admin only
PUT    /api/workshops/:id                Admin only
DELETE /api/workshops/:id                Admin only
```

Protected requests must include:

```text
Authorization: Bearer <token>
```

## Frontend Routes

```text
/                  Workshop list
/login             Login page
/register          Registration page
/dashboard         Registered workshops
/workshop/:id      Workshop details and registration
```

## Build Frontend

```bash
cd frontend
npm run build
```

In this workspace, `frontend/build` is currently owned by `nobody:nogroup`, so a normal build may fail with a permission error when it tries to overwrite old generated files. A safe workaround is:

```bash
cd frontend
BUILD_PATH=/tmp/workshop-app-frontend-build npm run build
```

## Verification Used

The app was checked with:

```bash
cd backend
node --check server.js

cd ../frontend
BUILD_PATH=/tmp/workshop-app-frontend-build npm run build
```

The live backend was also verified for:

- Listing workshops
- Registering a user
- Registering for a workshop
- Fetching the current user's registered workshops

## Current MongoDB Behavior

If MongoDB connects successfully, the backend seeds sample workshops only when the database has no workshops.

If MongoDB is unavailable, the backend continues running with fallback data from `backend/data/fallbackStore.js`. This is useful for demos and local development, but it is not persistent.
