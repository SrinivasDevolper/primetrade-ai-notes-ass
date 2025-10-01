# 📌 Notes App Backend

## 🚀 Setup

1. Clone:
   ```bash
   git clone https://github.com/your-username/notes-backend.git
   cd notes-backend
   ```

## Install dependencies

npm install

## Add .env file:

PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key

## Run

npm start

Backend runs on: http://localhost:5000

## 🔗 API Routes

POST /api/auth/register

POST /api/auth/login

GET /api/me

POST /api/create

GET /api/get

PUT /api/update/:id

DELETE /api/delete/:id

GET /api/admin/allusers

DELETE /api/admin/delete/:id
