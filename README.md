# Beacon — Shelter Finder & Aid Registration

A full-stack system for displaced-people shelter management:
- Public visitors see nearby shelters and how much room each has left (a live "beacon" capacity indicator).
- Displaced people fill out a form with their info and the kind of help they need (food, water, medical, clothing, shelter).
- Aid workers log in to a dashboard to adjust shelter capacity and triage incoming requests.

Stack: **React (Vite) + Bootstrap + custom glassmorphism CSS** on the frontend, **Node.js/Express + JWT auth** on the backend, with simple JSON-file storage (no database setup required).

## Project structure

```
shelter-system/
├── server/      Node/Express API
└── client/      React (Vite) frontend
```

## 1. Run the backend

```bash
cd server
npm install
copy .env.example .env      # Windows (use `cp` on Mac/Linux)
npm run dev                 # or: npm start
```

The API runs at `http://localhost:5000`. On first run it automatically creates a
default staff account:

- **Username:** `admin`
- **Password:** `admin123`

Change this password before using this for real. (There's no "change password"
UI yet — for now, edit `server/data/users.json` and generate a new bcrypt hash,
or add an admin-management route.)

## 2. Run the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173`. API calls are proxied to the backend automatically.

## Opening in Visual Studio / VS Code

Open the `shelter-system` folder as the workspace root. It's two independent
Node projects (`server` and `client`), so you'll want two integrated terminals
running side by side (`npm run dev` in each).

## Features

- **Public**: browse shelters with live capacity ("Spots open" / "Filling up" / "Full"), view shelter detail, submit an aid-request form.
- **Staff dashboard** (JWT-protected): add/remove shelters, bump occupancy up/down, view all registrations, filter by need, update status (pending → assigned → housed).
- **Design**: glassmorphism cards, animated "beacon" status orbs, Bootstrap grid, custom design tokens (see `client/src/index.css`).

## Notes on the data layer

Data is stored in plain JSON files under `server/data/` for simplicity, so the
project runs with zero database setup. Swap `server/utils/db.js` for a real
database (Postgres, MongoDB, etc.) when you're ready to move past a prototype —
the route files only call `readTable`/`writeTable`, so the rest of the app
won't need to change.
