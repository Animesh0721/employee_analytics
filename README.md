# AI-Based Employee Performance Analytics & Recommendation System

A complete production-ready MERN application for HR and administration teams. The system enables secure employee management, performance tracking, analytics visualization, and AI-driven recommendations using OpenRouter/OpenAI compatible services.

## Features

- User signup and login with JWT authentication
- Employee CRUD operations
- Search and filter employees by department, name, skill, and score range
- AI recommendations for promotion, training, ranking, and feedback
- Analytics dashboards with Recharts
- Responsive modern UI with dark/light mode support
- Production-ready backend structure with Express, MongoDB, Mongoose, and Axios

## Architecture

- `backend/` - Node.js API, authentication, employee services, AI integration
- `frontend/` - React with Vite, Tailwind CSS, React Router DOM, Recharts
- `backend/models` - Mongoose models for users and employees
- `backend/controllers` - Business logic for auth, employees, AI
- `backend/routes` - API route definitions
- `backend/middleware` - Authorization and error handling
- `frontend/src/context` - Auth state management
- `frontend/src/components` - Reusable dashboard components
- `frontend/src/pages` - App views and user flows

## Setup Instructions

### Backend

1. Open a terminal in `backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example` and configure your MongoDB Atlas URL, JWT secret, and OpenRouter API key.
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `frontend/.env.example` to `frontend/.env` and update `VITE_API_URL` if needed.
4. Start the frontend app:
   ```bash
   npm run dev
   ```

## GitHub Push

1. Create a new GitHub repository named `employee-performance-analytics`.
2. Add the remote and push your local repository:
   ```bash
   git remote add origin https://github.com/<your-username>/employee-performance-analytics.git
   git branch -M main
   git push -u origin main
   ```

## API Endpoints

### Auth

- `POST /api/auth/signup` - Registers a new user
- `POST /api/auth/login` - Logs in and returns JWT token

### Employee

- `POST /api/employees` - Add employee
- `GET /api/employees` - Get all employees
- `GET /api/employees/search` - Search employees with query params
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### AI

- `POST /api/ai/recommend` - AI analysis for promotions, training, ranking, and feedback

## Environment Variables

### Backend `.env`

```env
PORT=5000
MONGODB_URI=PASTE_YOUR_MONGODB_URL_HERE
JWT_SECRET=PASTE_YOUR_SECRET_KEY_HERE
OPENROUTER_API_KEY=PASTE_YOUR_OPENROUTER_API_KEY_HERE
```

### Frontend `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Deployment

### Render Deployment Strategy

1. Deploy the backend from `backend/` with:
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables from `.env`
2. Deploy the frontend from `frontend/` with:
   - Build command: `npm install && npm run build`
   - Start command: `npm run preview`
3. Set `VITE_API_URL` on frontend service to your backend URL.
4. Configure MongoDB Atlas connection string in backend service.

## Testing Examples

### Signup

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Aman Verma","email":"aman@gmail.com","password":"SecurePass1"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"aman@gmail.com","password":"SecurePass1"}'
```

### Add Employee

```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Aman Verma","email":"aman@gmail.com","department":"Development","skills":["React","Node.js","MongoDB"],"performanceScore":85,"experience":3}'
```

### AI Recommendation

```bash
curl -X POST http://localhost:5000/api/ai/recommend \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"type":"promotion","prompt":"Identify top promotion candidates."}'
```

## Notes

- The AI service uses `https://openrouter.ai/api/v1/chat/completions` with model `openai/gpt-5.2`.
- The application supports responsive dashboards and secure protected routes.
- Use MongoDB Atlas for production database hosting.
