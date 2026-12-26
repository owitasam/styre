# STYRE

STYRE is a React storefront backed by an Express API and MongoDB.

## Requirements

- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)

## Environment

Copy `.env.example` to `.env` in the repository root, then set `MONGO_URI` to
your MongoDB connection string. The example contains placeholders, not real
credentials. Keep `.env` private; it is ignored by git.

`PORT` selects the backend port (defaults to `5000`), and `VITE_API_URL` is the
full URL of the posts API. Vite reads its `VITE_` variables when it starts or
builds the frontend. If you change `PORT`, update the port in `VITE_API_URL` to
match. `FRONTEND_ORIGIN` must exactly match the browser origin serving the
frontend (default `http://localhost:5173`); it is used for credentialed account
requests.

Customer accounts support email/password registration, sign-in, a basic profile,
and sign-out. Passwords are stored as scrypt hashes, and sign-in sessions use
HttpOnly cookies persisted in MongoDB. Email verification, password recovery,
orders, and payment are not implemented.

## Run locally

In the repository root, install frontend dependencies and start Vite:

```sh
npm install
npm run dev
```

In a second terminal, install backend dependencies and start the API:

```sh
cd backend
npm install
npm run dev
```

The storefront runs on the Vite URL shown in the first terminal. The API serves
products at `http://localhost:5000/posts` by default.
