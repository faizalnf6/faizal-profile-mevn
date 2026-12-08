# Faizal Nurul Firdaus — MEVN Profile Application

A full-stack **MEVN** (MongoDB · Express.js · Vue.js · Node.js) application that represents the multifaceted identity of **Faizal Nurul Firdaus** — Founder of Grob and Deal Lab, programmer, code reviewer, repair shop assistant, entrepreneur, and spiritual practitioner.

The application stores a rich profile in MongoDB and serves it through adaptive API endpoints so different audiences (technical peers, social networks, local stakeholders) receive the appropriate level of detail. A clean dark-themed Vue frontend displays both a full profile view and a compact card.

---

## Philosophy Behind the Design

| Principle | How it appears in the app |
|-----------|---------------------------|
| **Adaptive Vision** | Multiple API shapes (`/`, `/compact`, `/civilian`) serve different audiences without changing the source data. |
| **Local First** | Business focus areas emphasize electrical repairing, vehicle industry support, and hardware diagnostics alongside software skills. |
| **Hardware Agnostic** | Footer note records development on a Samsung Galaxy A7 2018 — adaptive vision matters more than expensive hardware. |
| **Spiritual Integration** | The spiritual core is a first-class citizen in the data model, not an afterthought. |

> *"Become adaptive and rightfulness. Fight glitched, then restructured for rebuild."*

---

## Project Structure

```
faizal-profile-mevn/
├── backend/
│   ├── models/
│   │   └── Profile.js          # Mongoose schema
│   ├── routes/
│   │   └── profile.js          # Express routes
│   ├── server.js               # App entry point
│   ├── seed.js                 # Database seeder
│   ├── package.json
│   ├── .env.example
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProfileView.vue     # Full detailed profile
│   │   │   └── CompactProfile.vue  # Compact card / sidebar view
│   │   ├── App.vue                 # Navigation + view switcher
│   │   └── main.js
│   ├── index.html
│   ├── vite.config.js              # Dev server + API proxy
│   └── package.json
├── .gitignore
└── README.md
```

---

## Backend

### Data Model (`models/Profile.js`)

The schema captures the full identity:

- **personalInfo** — fullName, title, location, motto, device
- **roles** — Programmer, Code Reviewer, Power Construct Architect, Repair Shop Assistant, Daily Mission Laborer, Entrepreneur, Wisdom Keeper, Education Searcher
- **techStack** — primary languages/frameworks, tools, and project list
- **businessVentures** — Grob and Deal Lab with focus areas
- **socialLinks** — GitHub, Instagram, YouTube, Chess.com (with previous accounts)
- **community** — local networks and roles
- **spiritualCore** — principle and priority

### API Routes (`routes/profile.js`)

| Method | Endpoint                 | Purpose |
|--------|--------------------------|---------|
| `GET`  | `/api/profile`           | Full detailed profile |
| `GET`  | `/api/profile/compact`   | Compact version for LinkedIn / Instagram style previews |
| `GET`  | `/api/profile/civilian`  | Low-profile version for local stakeholders |
| `GET`  | `/api/health`            | Simple health check |

**Compact response** returns name, title, location, top 3 roles, motto, and a short summary string.

**Civilian response** returns name, location, primary roles (Entrepreneur, Repair Shop Assistant, Programmer), business focus areas, and community names.

---

## Frontend

Built with **Vue 3 + Vite + Axios**.

- **ProfileView.vue** — Full layout: header with motto, role tags, technology hub (stack + projects), business focus, social links, spiritual core, and device note.
- **CompactProfile.vue** — Card-style summary suitable for sidebars or quick previews.
- **App.vue** — Sticky navigation that toggles between Full and Compact views.
- Dark theme with Vue-green accents (`#42b983`).
- Vite proxy automatically forwards `/api` requests to the backend during development.

---

## Prerequisites

- Node.js 18 or later
- MongoDB running locally **or** a MongoDB Atlas connection string

---

## Setup & Run

### 1. Backend

```bash
cd backend
cp .env.example .env          # already present; edit if needed
npm install
npm run seed                  # insert the profile document
npm run dev                   # → http://localhost:5000
```

Default environment variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/faizal_profile
NODE_ENV=development
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                   # → http://localhost:5173
```

Open the browser at `http://localhost:5173`. The frontend talks to the backend through the Vite proxy.

---

## Seeded Profile Snapshot

| Field | Value |
|-------|-------|
| Name | Faizal Nurul Firdaus |
| Title | Founder, Grob and Deal Lab |
| Location | Jombang, East Java |
| Motto | Become adaptive and rightfulness. Fight glitched, then restructured for rebuild. |
| Device | Samsung Galaxy A7 2018 |
| Primary stack | MEVN, JavaScript, Kotlin, Java, Python, Ruby on Rails |
| Notable projects | GD-Tactical (chess engine), SolsticePulse (AI decoder) |
| Business | Grob and Deal Lab — Electrical Repairing, Vehicle Industry Support, Hardware Diagnostics, Adaptive Software Solutions |
| Chess | Chess.com / ZLockAtDrawArmy |

---

## Key Features of this MEVN Implementation

1. **Adaptive Vision** — Different endpoints (`/compact`, `/civilian`) serve different audiences while the source of truth stays single.
2. **Local First** — Data model and UI emphasize local business focus (electrical repair, vehicle support) together with technical skills.
3. **Hardware Agnostic** — Explicit note about the Samsung Galaxy A7 2018 reinforces that adaptive vision matters more than expensive hardware.
4. **Spiritual Integration** — Spiritual core is stored and displayed as a first-class section of the profile.

This structure produces a dynamic, responsive web application that accurately represents Faizal Nurul Firdaus’s identity as technician, programmer, entrepreneur, and spiritual practitioner.

---

## Tech Stack Summary

| Layer     | Technology              |
|-----------|-------------------------|
| Database  | MongoDB + Mongoose      |
| Backend   | Node.js + Express.js    |
| Frontend  | Vue 3 + Vite + Axios    |
| Styling   | Scoped CSS (dark theme) |

---
