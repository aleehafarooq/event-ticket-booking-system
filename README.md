# Full-Stack App — React + Express + MongoDB

A simple User Manager app to add, view, and delete users.

---

## 🚀 Live Demo

https://event-tickettt.up.railway.app

---

## Project Structure

```
fullstack-app/
├── client/        ← React frontend
└── server/        ← Express + MongoDB backend
```

---

## Setup Instructions

### 1. Start MongoDB
If using a local MongoDB install:
```bash
mongod
```
If using MongoDB Atlas, update `server/.env` with your Atlas connection string.

### 2. Set up the Backend
```bash
cd server
npm install
npm start
```
Server runs at: http://localhost:5000

### 3. Set up the Frontend
```bash
cd client
npm install
npm start
```
App runs at: http://localhost:3000

---

## API Endpoints

| Method | Endpoint         | Description       |
|--------|------------------|-------------------|
| GET    | /api/users       | Get all users     |
| POST   | /api/users       | Create a user     |
| DELETE | /api/users/:id   | Delete a user     |

---

## Environment Variables

Copy `server/.env.example` to `server/.env` and update as needed:
```
MONGO_URI=mongodb://localhost:27017/userdb
PORT=5000
```