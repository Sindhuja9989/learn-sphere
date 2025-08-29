# LearnSphere – Topic-Based Student Learning Communities (MERN + Socket.io)

A full-stack web app that connects **students into topic-based learning communities**.
Includes **real-time chat (Socket.io)**, **resource sharing**, **role-based access (Admin/Moderator/Member)**,
**JWT authentication**, and **engagement analytics**.

## Tech Stack
- **Frontend:** React (Vite), React Router, Context API, socket.io-client, Chart.js
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Socket.io, CORS
- **Analytics:** Simple API endpoints with charts on the frontend

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env   # fill in values
npm install
npm run dev            # starts server at http://localhost:5000
```
**.env format:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/learnsphere
JWT_SECRET=supersecretkey
CORS_ORIGIN=http://localhost:5173
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev            # Vite dev server at http://localhost:5173
```

Login/Register, create **Communities**, add **Channels**, chat in real time, share **Resources**,
and view **Analytics**. Use the **Admin** role to manage members. A default Admin can be created via register and manually updating role in DB or using the `/users/me` patch (after upgrading).

## Scripts
- Backend: `npm run dev` (nodemon) | `npm start`
- Frontend: `npm run dev` | `npm run build` | `npm run preview`

## Folder Structure
```
LearnSphere-TopicCommunities
├─ backend
│  ├─ src
│  │  ├─ config (db)
│  │  ├─ middleware (auth & roles)
│  │  ├─ models (User, Community, Channel, Message, Resource, Membership)
│  │  └─ routes  (auth, communities, channels, messages, resources, analytics)
│  └─ server.js (Express + Socket.io)
└─ frontend
   ├─ src
   │  ├─ components (Chat, ChannelList, ResourceList, Analytics, Navbar, ProtectedRoute)
   │  ├─ context (AuthContext)
   │  ├─ pages (Login, Register, Dashboard, CommunityList, CommunityDetail)
   │  ├─ api.js
   │  ├─ main.jsx, App.jsx, styles.css
   └─ vite.config.js, index.html
```

## Notes
- Minimal implementation to get you productive fast; extend as needed (tests, CI, Docker, etc.).
- Replace the JWT secret and ensure proper production CORS + HTTPS for deployment.
