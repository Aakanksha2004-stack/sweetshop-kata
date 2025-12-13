Sweet Shop Management System

TDD Kata · Full-Stack Application

A full-stack Sweet Shop Management System built using Test-Driven Development (TDD) principles.
This project demonstrates backend API design, role-based authentication, database integration, frontend development, automated testing, and responsible AI usage.

🚀 Live Demo (Optional)

👉 Add deployed link here (Vercel / Netlify / Render)

✨ Key Highlights

🔐 JWT-based authentication (User & Admin roles)

📦 Full inventory management system

🧪 Backend developed using Test-Driven Development

🖥️ Modern, responsive React frontend

🧠 Transparent and responsible AI usage

🗄️ PostgreSQL database (persistent storage)

🛠 Tech Stack
Backend

Node.js + TypeScript

Express.js

PostgreSQL

JWT Authentication

Jest + Supertest (Testing)

Frontend

React

Axios

Responsive CSS UI

🔐 Roles & Permissions
Role	Capabilities
User	View sweets, search/filter, purchase
Admin	Add, update, delete, restock sweets
📡 API Overview
Authentication
POST /api/auth/register
POST /api/auth/login

Sweets (Protected)
POST   /api/sweets            (Admin)
GET    /api/sweets
GET    /api/sweets/search
PUT    /api/sweets/:id        (Admin)
DELETE /api/sweets/:id        (Admin)

Inventory
POST /api/sweets/:id/purchase
POST /api/sweets/:id/restock  (Admin)

🖥️ Frontend Features
User

Login & Registration

Browse available sweets

Search & filter by name, category, price

Purchase sweets (auto-disabled if out of stock)

Admin

Add new sweets

Edit existing sweets

Delete sweets

Restock inventory

🧪 Test-Driven Development

The backend follows TDD (Red → Green → Refactor) principles.

Testing Includes:

Authentication & authorization checks

Role-based access control

CRUD operations

Inventory logic (purchase/restock)

Error handling & edge cases

Run Tests
npm test

⚙️ Local Setup
Backend
cd backend
npm install
npm run dev


.env

DATABASE_URL=postgresql://user:password@localhost:5432/sweetshop
JWT_SECRET=your_secret

Frontend
cd frontend
npm install
npm start

📸 Screenshots

Add screenshots here:

Login Page

Dashboard

Admin Panel

Test Results

🤖 My AI Usage
Tools Used

ChatGPT

How I Used AI

API design brainstorming

Test case refinement

Debugging backend issues

Improving code readability

Documentation structuring

Reflection

AI acted as a productivity multiplier and debugging assistant, but all logic, architecture, and final decisions were reviewed and implemented manually to ensure correctness and learning integrity.

📂 Repository Structure
backend/
 ├─ src/
 │  ├─ controllers/
 │  ├─ models/
 │  ├─ routes/
 │  ├─ tests/
 │  └─ app.ts
frontend/
 ├─ src/
 │  ├─ components/
 │  ├─ pages/
 │  └─ api/

🧾 Git Practices

Frequent, descriptive commits

TDD-oriented commit flow

AI co-authorship added where applicable

✅ Project Status

✔ Backend API completed

✔ Frontend UI completed

✔ Core test coverage implemented

✔ Documentation completed

🧠 What This Project Demonstrates

Strong backend fundamentals

Real-world REST API design

Authentication & authorization

Database interaction

Test-driven mindset

Clean, maintainable code

Professional GitHub documentation