🍬 TDD Kata: Sweet Shop Management System
📌 Objective

The goal of this kata is to design, build, and test a full-stack Sweet Shop Management System following Test-Driven Development (TDD) principles.
This project evaluates backend API design, database integration, frontend development, testing practices, Git workflow, and responsible AI usage.

🧠 Problem Statement

A sweet shop needs a system to:

Manage sweets inventory

Allow users to register, log in, and purchase sweets

Allow admins to add, update, delete, and restock sweets

Ensure secure, role-based access

Maintain data consistency using a real database

🛠️ Tech Stack Used
Backend

Node.js

Express.js

JavaScript

PostgreSQL

JWT Authentication

bcrypt (password hashing)

Frontend

React

Axios

CSS (custom styling)

Runs on http://localhost:3000

Database

PostgreSQL (persistent database, not in-memory)

✅ Core Requirements — Implementation Status
1️⃣ Backend API (RESTful)
Authentication

✔ User registration
✔ User login
✔ JWT-based authentication
✔ Role-based access (USER / ADMIN)

Endpoints

POST /api/auth/register
POST /api/auth/login

Sweets Management (Protected)

✔ Add new sweet (Admin)
✔ View all sweets
✔ Search sweets by name, category, price
✔ Update sweet details (Admin)
✔ Delete sweet (Admin)

Endpoints

POST   /api/sweets
GET    /api/sweets
GET    /api/sweets/search
PUT    /api/sweets/:id
DELETE /api/sweets/:id

Inventory Management (Protected)

✔ Purchase sweet (decrease quantity)
✔ Restock sweet (increase quantity, Admin only)

Endpoints

POST /api/sweets/:id/purchase
POST /api/sweets/:id/restock


Each sweet has:

id

name

category

price

quantity

2️⃣ Frontend Application

✔ Login & Register pages
✔ User dashboard to view & purchase sweets
✔ Admin dashboard to manage inventory
✔ Restock & delete buttons (Admin only)
✔ Purchase button disabled when stock = 0
✔ Responsive & clean UI

🔐 Demo Credentials (Actual)
Admin
Email: admin@sweet.com
Password: adminpassword

User
Email: y@gmail.com
Password: y123

🚀 How to Run the Project Locally
1️⃣ Clone Repository
git clone https://github.com/Aakanksha2004-stack/sweetshop-kata.git
cd sweetshop-kata

2️⃣ Backend Setup
cd backend
npm install


Create .env:

DATABASE_URL=postgresql://username:Akshu@24d@localhost:5432/sweetshop
JWT_SECRET=your_jwt_secret
PORT=4000


Run backend:

npm run dev


Backend runs at:

http://localhost:4000

3️⃣ Frontend Setup
cd frontend
npm install
npm start


Frontend runs at:

http://localhost:3000

🧪 Testing (TDD)

Backend logic was developed following Red → Green → Refactor

Tests cover:

Authentication

Sweet CRUD operations

Purchase & restock logic

Authorization checks

✔ Tests validate business rules
✔ Edge cases handled (out-of-stock, unauthorized access)

📁 Project Structure
sweetshop-kata/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── db/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── SweetCard.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx
│   │   └── App.css
│   └── main.jsx
│
└── README.md

🤖 My AI Usage

AI tools were used responsibly and transparently during development.

AI Tools Used

ChatGPT

GitHub Copilot

How I Used AI

Generating boilerplate Express routes and controllers

Assisting with JWT authentication patterns

UI layout suggestions and CSS improvements

Debugging frontend-backend integration issues

Drafting README documentation

Reflection

AI significantly improved development speed

All AI-generated code was reviewed, modified, and tested manually

Core business logic, database design, and architecture decisions were human-driven

AI acted as a productivity tool, not a replacement for understanding

🧾 Git & AI Co-authorship

For commits that involved AI assistance, the following format was used:

Co-authored-by: ChatGPT <chatgpt@users.noreply.github.com>
