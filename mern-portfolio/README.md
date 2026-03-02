# MERN Portfolio Website

Production-ready MERN portfolio project with admin authentication, project CRUD management, contact form handling, and responsive Tailwind UI with dark mode.

## Project Description
This project includes:
- **Backend (Express + MongoDB Atlas)** for project APIs, contact submissions, and JWT-based admin login.
- **Frontend (React + Tailwind)** for a professional portfolio website with Home, About, Projects, Contact, Admin Login, and Admin Dashboard pages.
- **Admin tools** to add/edit/delete portfolio projects securely using JWT-protected routes.

## Folder Structure

```text
mern-portfolio/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── client/
│   ├── .env.example
│   ├── package.json
│   ├── index.html
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── api/axios.js
│       ├── components/Navbar.jsx
│       ├── context/ThemeContext.jsx
│       ├── layouts/MainLayout.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Projects.jsx
│       │   ├── Contact.jsx
│       │   ├── AdminLogin.jsx
│       │   └── AdminDashboard.jsx
│       ├── index.css
│       └── main.jsx
└── server/
    ├── .env.example
    ├── package.json
    └── src/
        ├── config/db.js
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── seed/seed.js
        └── index.js
```

## Setup Instructions

### 1) Clone and enter project
```bash
cd mern-portfolio
```

### 2) Install dependencies
```bash
npm run install:all
```

### 3) Configure environment files
```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 4) Run in development
Terminal 1:
```bash
npm run dev:server
```

Terminal 2:
```bash
npm run dev:client
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

### 5) Seed sample data (optional)
```bash
cd server
npm run seed
```

## Environment Variables

### Root reference (`.env.example`)
Contains combined reference values for client + server.

### Server (`server/.env`)
| Variable | Description |
|---|---|
| `PORT` | Express server port |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for signing JWT |
| `CLIENT_URL` | Frontend URL for CORS |
| `ADMIN_EMAIL` | Seeded admin login email |
| `ADMIN_PASSWORD` | Seeded admin login password |

### Client (`client/.env`)
| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (e.g. `http://localhost:5000/api`) |

## Production Build Script
From repo root:
```bash
npm run build
```
This runs the Vite production build for the frontend (`client/dist`).

## API Summary

### Public Routes
- `GET /api/projects`
- `POST /api/contact`
- `POST /api/auth/login`

### Protected Routes (JWT Bearer token)
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

## Deploy Instructions

### Deploy Backend to Render
1. Push repo to GitHub.
2. Create a **Web Service** in Render and set **Root Directory** to `mern-portfolio/server`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add env vars in Render dashboard:
   - `PORT=10000` (or Render-provided port)
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` (your Vercel frontend URL)
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
6. Deploy and verify `GET /api/health`.

### Deploy Frontend to Vercel
1. Import repo in Vercel.
2. Set **Root Directory** to `mern-portfolio/client`.
3. Framework preset: **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add env var:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api`
7. Deploy and test admin login + project CRUD flow.

## Sample Seed Data
- Defined in `server/src/seed/seed.js` with two projects and one admin user.
- Admin password is hashed by Mongoose pre-save hook in `Admin` model.

## Suggested Commit Messages
- `feat(devops): add root .gitignore and unified env example`
- `docs(deploy): add Render and Vercel deployment guide`
- `build: add root production build and start scripts`
