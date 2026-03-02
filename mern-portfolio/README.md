# MERN Portfolio Website (Production-Ready)

A complete MERN Portfolio project with JWT authentication, MongoDB Atlas integration, responsive Tailwind UI, dark mode, and an admin dashboard for project management.

## Tech Stack
- **MongoDB Atlas**
- **Express.js**
- **React.js (Vite)**
- **Node.js**
- **JWT + bcrypt auth**
- **Tailwind CSS**

## Folder Structure

```text
mern-portfolio/
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Projects.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── contactController.js
│   │   │   └── projectController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   ├── Admin.js
│   │   │   ├── Contact.js
│   │   │   └── Project.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── contactRoutes.js
│   │   │   └── projectRoutes.js
│   │   ├── seed/
│   │   │   └── seed.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── package.json
└── README.md
```

## Backend API Endpoints

### Public
- `GET /api/projects` - Fetch all projects.
- `POST /api/contact` - Save a contact message.
- `POST /api/auth/login` - Admin login and JWT token.

### Protected (JWT)
- `POST /api/projects` - Create project.
- `PUT /api/projects/:id` - Update project.
- `DELETE /api/projects/:id` - Delete project.

## MongoDB Seed Data

Sample data is provided in `server/src/seed/seed.js`:
- 2 example portfolio projects.
- 1 admin user created from env vars (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) with hashed password.

Run seed:

```bash
cd server
npm run seed
```

## Step-by-Step Run Instructions

1. **Clone and enter project**
   ```bash
   cd mern-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**
   - Create `server/.env` from `server/.env.example`.
   - Create `client/.env` from `client/.env.example`.

4. **Run backend**
   ```bash
   npm run dev:server
   ```

5. **Run frontend (new terminal)**
   ```bash
   npm run dev:client
   ```

6. **Open app**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`

7. **Optional seed**
   ```bash
   cd server
   npm run seed
   ```

## Meaningful Commit Message Examples
- `feat(server): add JWT-protected project CRUD endpoints`
- `feat(client): build responsive projects grid with API integration`
- `feat(theme): implement dark mode toggle with persisted preference`
- `docs: add setup guide and full architecture overview`

## Production Notes
- Set strong `JWT_SECRET` in production.
- Configure CORS `CLIENT_URL` to your deployed frontend domain.
- Use HTTPS and secret management (e.g., Vercel/Render environment variables).
- Add rate limiting and request sanitization before public release.
