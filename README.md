
# Mini Issues Board (Full-Stack MERN App)

This project demonstrates a **production-style implementation** of a mini issue tracking system using a **MERN stack**:

- **Backend** → Node.js, Express, MongoDB (Mongoose), JWT authentication  
- **Frontend** → Next.js (App Router), React 18, client-side auth guard  

The application supports **user registration, login, and full CRUD for issues** with filtering, sorting, search, and pagination.

---

## Project Structure

```
mini-issues-board/
├── client   # Next.js frontend
├── server   # Node.js + Express backend
└── README.md
```

---

## Backend (Server)

### Tech Stack
- Node.js + Express
- MongoDB (Mongoose ODM)
- JWT authentication
- Express Validator for request validation
- Seed script for demo data

### Setup

```bash
cd server
cp .env.example .env
npm install
npm run seed   # Creates demo user + 25 sample issues
npm run dev    # Starts API at http://localhost:4000
```

### Available Endpoints

- `POST /api/auth/register` → Register new user  
- `POST /api/auth/login` → Authenticate user and return JWT  
- `GET /api/issues` → List issues (with filters, search, pagination, sorting)  
- `POST /api/issues` → Create new issue (requires token)  
- `GET /api/issues/:id` → Get issue by ID  
- `PATCH /api/issues/:id` → Update issue by ID  
- `DELETE /api/issues/:id` → Delete issue by ID  

Authentication:  
Include a header with every request:  
```
Authorization: Bearer <token>
```

---

## Frontend (Client)

### Tech Stack
- Next.js (App Router, v14)
- React 18
- LocalStorage-based auth (demo simplicity)
- Global CSS styling with responsive layout
- Guard components (`AuthGuard`, `GuestGuard`) for routing protection
- Toast notifications for feedback

### Setup

```bash
cd client
cp .env.local.example .env.local
npm install
npm run dev   # Starts frontend at http://localhost:3000
```

### Features
- Login / Register flows
- Protected `/issues` routes
- List view with:
  - Search (debounced)
  - Filters (status, priority, tags)
  - Sorting (date/priority)
  - Pagination
- Create, Edit, Delete issues
- Seeded demo user:  
  ```
  Email: demo@demo.com
  Password: password
  ```

---

## Quickstart

1. **Start the backend**
   ```bash
   cd server
   npm run seed
   npm run dev
   ```

2. **Start the frontend**
   ```bash
   cd client
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)  
   Login with the demo account and explore the issues board.

---

## Notes
- JWT tokens are short-lived (no refresh flow in this demo).  
- For simplicity, tokens and user info are stored in `localStorage`. In a real production app, an `httpOnly` cookie-based auth strategy would be safer.  
- Minimal styling has been applied; the focus is on **clean code, validation, and functionality**.  
- This project was completed as part of a **technical interview assignment**.  

---
