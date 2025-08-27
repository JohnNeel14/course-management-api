# Course Management API (Backend - Node.js + Express + MongoDB)

A simple **backend REST API** for managing courses, users, and admins.  
Built with **Node.js + Express**, **MongoDB (Mongoose)**, **JWT** for authentication, and **bcrypt** for password hashing.

## About
This is a backend-only project (as of now) that provides a secure and scalable Course Management API.  
It handles user and admin authentication using JWT, supports course creation and updates by admins,  
allows users to browse and purchase courses, and stores all data in a MongoDB database.  
The API is structured for scalability and includes middleware-based access control for role-based routes.

---

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (jsonwebtoken), bcrypt
- **Dev tools:** Postman (API testing), dotenv

---
## Features
- User & Admin signup/signin (hashed passwords with bcrypt)
- JWT-based authentication
- Role-based authorization (admin-only course creation/editing; each admin can edit only their own courses)
- User purchases listing
- Clean REST endpoints (GET/POST/PUT)
- Postman-friendly JSON request/response

--- 

## Project Structure
```
.
├─ index.js
├─ config.js
├─ .env               # NOT committed; create from .env.example
├─ routes/
│  ├─ user.js
│  └─ admin.js
├─ middleware/
│  ├─ user.js
│  └─ admin.js
├─ db.js              # your Mongoose models live here (usermodel, adminmodel, coursemodel, purchasemodel)
└─ package.json       # your scripts/deps (if not present, run `npm init -y`)
```

---

## Getting Started

### 1) Prerequisites
- Node.js 18+ (run `node -v`)
- A MongoDB connection string (local or Atlas)

### 2) Install dependencies
```bash
npm install
# if you don't have a package.json yet, do:
# npm init -y
# then install your deps, e.g.:
# npm install express mongoose jsonwebtoken bcrypt dotenv
```

### 3) Configure environment
Create your `.env` file from the example:
```bash
cp .env.example .env
```
Edit `.env` and fill:
```
MONGO_URL=YOUR_MONGODB_CONNECTION_STRING
JWT_USER_PASSWORD=your-user-jwt-secret
JWT_ADMIN_PASSWORD=your-admin-jwt-secret
```

### 4) Run the server
```bash
node index.js
# or if you add a script in package.json:
# "start": "node index.js"
# then:
# npm start
```
Server listens on **http://localhost:3000** by default (per `index.js`).

---

## API Overview

Base URL: `/api/v1`

### Auth header
Protected routes expect a header named `token` with a JWT:
```
token: <JWT_TOKEN>
```
> (You can later switch to the standard `Authorization: Bearer <token>` if you prefer.)

### Users

#### POST `/api/v1/user/signup`
Create a user.
```json
{
  "email": "user@example.com",
  "password": "secret123",
  "firstname": "John",
  "lastname": "Doe"
}
```
Response:
```json
{ "msg": "signup succeded" }
```

#### POST `/api/v1/user/signin`
Login and receive a JWT.
```json
{ "email": "user@example.com", "password": "secret123" }
```
Response:
```json
{ "token": "<JWT>" }
```

#### GET `/api/v1/user/purchases`  (protected)
Returns the user's purchase records.
Headers:
```
token: <JWT_FROM_SIGNIN>
```
Response (current behavior in code):
```json
{
  "msg": "ur coruses",
  "purchases": [ /* purchase docs */ ]
}
```
> **Note:** The code also queries course data but does not return it. See **Known Issues** below for a one-line fix to include `coursedata` in the response.

---

### Admins

#### POST `/api/v1/admin/signup`
Create an admin.
```json
{
  "email": "admin@example.com",
  "password": "secret123",
  "firstname": "Ada",
  "lastname": "Lovelace"
}
```
Response:
```json
{ "msg": "signup succeded" }
```

#### POST `/api/v1/admin/signin`
Admin login.
```json
{ "email": "admin@example.com", "password": "secret123" }
```
Response:
```json
{ "token": "<JWT>" }
```

#### POST `/api/v1/admin/course`  (protected)
Create a course (only the **creator admin** can later edit it).
Headers:
```
token: <ADMIN_JWT>
```
Body:
```json
{
  "title": "JavaScript 101",
  "description": "Beginner course",
  "price": 999,
  "imageurl": "https://example.com/cover.png"
}
```
Response:
```json
{ "msg": "course created", "course ID": "<COURSE_ID>" }
```

#### PUT `/api/v1/admin/course`  (protected)
Update a course **only if you are the creator**.
Headers:
```
token: <ADMIN_JWT>
```
Body:
```json
{
  "courseid": "<COURSE_ID>",
  "title": "JavaScript 101 (Updated)",
  "description": "New description",
  "price": 1099,
  "imageurl": "https://example.com/new.png"
}
```
Response (intended):
```json
{ "msg": "course updated", "course ID": "<COURSE_ID>" }
```

#### GET `/api/v1/admin/course/bulk`  (protected — recommended)
Return all courses created by the current admin.
Headers:
```
token: <ADMIN_JWT>
```
Response:
```json
{ "msg": "courses", "courses": [ /* course docs */ ] }
```



## License
MIT 
