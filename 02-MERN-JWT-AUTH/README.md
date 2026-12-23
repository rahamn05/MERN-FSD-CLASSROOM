# 02 — MERN JWT Auth Exercise

A Node.js, Express, and MongoDB (Mongoose) authentication API using JSON Web Tokens (JWT) and password hashing (`bcryptjs`), built as part of the MERN Full Stack Development classroom exercises.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** `jsonwebtoken` & `bcryptjs`
- **Environment Config:** `dotenv`
- **Dev Tooling:** `nodemon`

## Project Structure
```text
02-MERN-JWT-AUTH/
├── .env.example
├── .gitignore
├── auth.postman_collection.json
├── package.json
├── README.md
└── src/
    ├── config/
    │   └── db.js
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── app.js
    └── server.js
