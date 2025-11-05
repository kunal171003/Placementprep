# Platform for Placement Preparation

Comprehensive MERN stack application for placement preparation with dark theme UI.

## Features

- **Authentication**: JWT-based signup/login with bcrypt password hashing
- **Dashboard**: User progress tracking with category-wise statistics
- **Quizzes**: Interactive quizzes for Aptitude, Coding, Communication, and Interview prep
- **Profile Management**: Edit personal info and view completion stats
- **Responsive Dark Theme**: Professional UI with gradient accents and animations
- **RESTful APIs**: Clean backend structure with MVC pattern

## Tech Stack

- **Frontend**: React 18 + Vite, Tailwind CSS, React Router DOM
- **Backend**: Node.js + Express.js, MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **Styling**: Tailwind CSS with custom dark theme

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local) or MongoDB Atlas connection string

### Backend Setup

```powershell
cd backend
npm install
# Copy .env.example to .env and configure:
# MONGO_URI=mongodb://127.0.0.1:27017/placement_platform
# JWT_SECRET=your_strong_secret_here
npm run dev
```

### Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

### Seed Sample Data

```powershell
cd backend
node seed/seed.js
```

### Add (or refresh) extra quizzes without wiping data

```powershell
cd backend
node seed/add_quizzes.js
```

## Project Structure

```
├── backend/
│   ├── controllers/     # Business logic
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── middleware/     # Auth middleware
│   ├── config/         # Database config
│   └── seed/           # Sample data
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route pages
│   │   ├── context/    # Auth context
│   │   └── api/        # API client
│   └── public/
└── README.md
```

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/me` - Get user profile
- `PUT /api/users/me` - Update user profile
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes` - Create quiz (auth required)
- `GET /api/quizzes/:id` - Get quiz by ID
 - `GET /api/attempts/me` - Get current user's attempts (auth)
 - `POST /api/attempts` - Upsert an attempt (auth)

## API Documentation

- Swagger UI: `http://localhost:5000/api/docs`
- Health: `http://localhost:5000/health`
- Version: `http://localhost:5000/version`

## Tests

Backend tests (Jest + Supertest):

```powershell
cd backend
npm test
```

## Deployment

### Backend (Render)
- Create a new Web Service on Render pointing to `backend/`.
- Build command: `npm install`
- Start command: `node server.js`
- Env vars: `MONGO_URI`, `JWT_SECRET`, `PORT=5000`

### Frontend (Vercel)
- Import the `frontend/` folder in Vercel.
- Build command: `npm run build`
- Output Dir: `dist`
- Env var (Project Settings): `VITE_API_URL=https://<your-backend-domain>/api`
	- Or set in `frontend/vercel.json` and commit.

## Demo Credentials

After seeding, you can use:
- **Admin**: admin@isaii.test / password
- **Student**: student@isaii.test / password