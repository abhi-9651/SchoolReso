# SchoolReso

A lightweight, mobile-first MERN + GenAI web app for small schools to track items, damage/repairs, and room bookings.

See [docs/PRD.md](docs/PRD.md) for product requirements and scope.

## Project Structure

```text
SchoolReso/
├── client/   # React (Vite) + Tailwind CSS + React Router (schoolreso-client)
├── server/   # Express + Mongoose + MongoDB Atlas (schoolreso-server)
└── docs/     # Product Requirements Document (PRD)
```

## Prerequisites

- Node.js 18+ (tested with Node 22)
- npm 9+
- MongoDB Atlas connection string (optional just to check `/api/health`)

## Setup

### 1. Environment files

Copy the example files and fill in your values (never commit `.env` files):

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

> **Security:** Keep `GEMINI_API_KEY` and `JWT_SECRET` only in `server/.env`. Never expose secrets in `client/`.

### 2. Install dependencies

```powershell
cd server
npm install

cd ../client
npm install
```

## Running Locally

### Start the server (default: `http://localhost:5000`)

```powershell
cd server
npm run dev
```

Check the health endpoint: `http://localhost:5000/api/health`

### Start the client (default: `http://localhost:5173`)

In a second terminal:

```powershell
cd client
npm run dev
```

## Scripts

| Location | Command | Description |
| --- | --- | --- |
| `server/` | `npm run dev` | Runs server with auto-reload (`node --watch`) |
| `server/` | `npm start` | Runs server in standard mode |
| `client/` | `npm run dev` | Starts Vite dev server |
| `client/` | `npm run build` | Builds production bundle to `client/dist/` |
| `client/` | `npm run preview` | Previews the production build locally |
