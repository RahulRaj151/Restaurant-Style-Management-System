# Restaurant Style Menu Management System (MERN)

## Project Overview
A full-stack MERN application for restaurant-style menu browsing, consumer registration, and admin dashboard management.

## Features
- Home page with hero banner, about, menu preview, working hours, and footer
- Dynamic menu page with filters (All, Below ₹100, ₹100–₹500)
- Consumer registration with form validation and MongoDB persistence
- Admin dashboard to add menu items and view consumers/menu data
- RESTful APIs with proper status codes and centralized error handling
- Responsive UI for mobile, tablet, and desktop
- Toast success/error notifications, loading states, and empty states
- SEO basics: clean routes, per-page document titles, image alt text

## Tech Stack
- Frontend: React + React Router + Axios + React Toastify
- Backend: Node.js + Express.js + Mongoose
- Database: MongoDB
- Styling: Custom responsive CSS (Flexbox/Grid)

## Installation & Setup
1. Clone repository and move into folder.
2. Copy `.env.example` to `.env` and configure values.
3. Install all dependencies:
   ```bash
   npm run install-all
   ```
4. Run both client and server:
   ```bash
   npm run dev
   ```
5. Open frontend at `http://localhost:5173`.

## API Routes
- `POST /api/consumers` Register consumer
- `GET /api/consumers` Fetch consumers
- `POST /api/menu` Add menu item
- `GET /api/menu?filter=below100|100to500` Fetch menu items (optional filtering)

## Folder Structure
```
project/
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.jsx
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── public/
├── package.json
└── README.md
```

## Environment Variables
See `.env.example`:
- `PORT`
- `MONGO_URI`
- `CLIENT_URL`

## Screenshots (Placeholders)
- Home page screenshot
- Menu page screenshot
- Registration page screenshot
- Dashboard screenshot
