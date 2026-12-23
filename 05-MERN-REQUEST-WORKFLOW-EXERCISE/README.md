05-MERN-REQUEST-WORKFLOW-EXERCISE/README.md
Markdown
# Exercise 05 — MERN Request Workflow

Full-stack Request Workflow application built with the MERN stack (MongoDB, Express.js, React + Vite, and Node.js) featuring JWT authentication, role-based access control, and a React client wired to `/api/requests`.

## Project Structure

```text
05-MERN-REQUEST-WORKFLOW-EXERCISE/
├── client/                     # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/                     # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── requestController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   ├── models/
│   │   │   └── Request.js
│   │   ├── routers/
│   │   │   └── requestRouter.js
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── package.json
└── README.md
Tech Stack
Backend: Node.js, Express 4, MongoDB, Mongoose 8, JWT (jsonwebtoken), bcryptjs, cors, dotenv

Frontend: React, Vite, Fetch / Axios

Setup & Installation
1. Backend (server/)
Bash
cd 05-MERN-REQUEST-WORKFLOW-EXERCISE/server
npm install
Create a .env file inside server/ with your environment variables:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
Run the backend server:

Bash
# Development
npm run dev

# Production
npm start
2. Frontend (client/)
Bash
cd 05-MERN-REQUEST-WORKFLOW-EXERCISE/client
npm install
Run the frontend locally or build for production:

Bash
# Development server
npm run dev

# Production build
npm run build
API Overview
Base route: /api/requests

GET /api/requests — Fetch requests (protected)

POST /api/requests — Create a new request (protected)

Authentication and authorization are handled by authMiddleware.js and roleMiddleware.js.

Submission Notes
Backend entry point: server/src/server.js (npm start in server/)

Frontend build output: client/dist/ (npm run build in client/)


---

### Save & Push in One Line (PowerShell)

Save the text above to `C:\Users\acer\MERN-FSD-CLASSROOM\05-MERN-REQUEST-WORKFLOW-EXERCISE\README.md`, then run:

```powershell
Set-Location "C:\Users\acer\MERN-FSD-CLASSROOM"; git add 05-MERN-REQUEST-WORKFLOW-EXERCISE\README.md; git commit -m "docs(ex05): add README.md"; git push origin main
