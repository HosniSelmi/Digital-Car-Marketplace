# DriveTrust - Car Marketplace

A full-stack car marketplace platform built with **React** (Vite) + **Express.js** + **MySQL (MariaDB)**.

Clients can browse cars, search by make/model/price, and submit purchase offers. Offers are viewable on the admin dashboard.

## Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React 19, Vite, Tailwind CSS v4     |
| Backend  | Express.js, Sequelize ORM           |
| Database | PostgreSQL                          |

## Local Development

### Prerequisites

- **Node.js** >= 18
- **PostgreSQL** running on port 5432 (or use the free Render PostgreSQL DB even in dev)

### Setup

```bash
# 1. Create the database
createdb car_marketplace

# 2. Install dependencies
npm run install:all

# 3. Copy and configure environment
cp server/.env.example server/.env

# 4. Seed the database
npm run seed

# 5. Start both servers
npm run dev
```

Open **http://localhost:5173** in your browser.

### Default Admin Credentials

- URL: http://localhost:5173/admin/login
- Username: `admin`
- Password: `admin123`

## Deployment on Render

This project includes a `render.yaml` for infrastructure-as-code deployment.

### One-click deploy

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/YOUR_USERNAME/YOUR_REPO)

### Manual setup

#### 1. Create a PostgreSQL database on Render

- Go to **Dashboard > Databases > New PostgreSQL**
- Choose free plan (Frankfurt)
- Note the connection details (host, port, user, password, database)

#### 2. Deploy the backend

- **Type**: Web Service
- **Build Command**: `cd server && npm install`
- **Start Command**: `cd server && npm start`
- **Env variables**:
  - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — from your Render MySQL
  - `JWT_SECRET` — any random string
  - `ADMIN_USERNAME` — `admin`
  - `ADMIN_PASSWORD` — your admin password
  - `CLIENT_URL` — your frontend URL (e.g., `https://drivetrust-client.onrender.com`)

#### 3. Deploy the frontend

- **Type**: Static Site
- **Build Command**: `cd client && npm install && npm run build`
- **Publish Directory**: `client/dist`
- **Env variables**:
  - `VITE_API_URL` — your backend URL (e.g., `https://drivetrust-api.onrender.com`)

### Environment Variables

| Variable        | Local Dev (XAMPP)         | Render Production           |
|-----------------|---------------------------|-----------------------------|
| `DB_DIALECT`    | `mariadb`                 | `postgres` (ou non défini)  |
| `DB_HOST`       | `localhost`               | From Render Postgres        |
| `DB_PORT`       | `3306`                    | `5432`                      |
| `DB_USER`       | `root`                    | From Render Postgres        |
| `DB_PASSWORD`   | *(empty)*                 | From Render Postgres        |
| `DB_NAME`       | `car_marketplace`         | `car_marketplace`           |
| `JWT_SECRET`       | *(random)*         | Any random string              |
| `ADMIN_USERNAME`   | `admin`            | `admin`                        |
| `ADMIN_PASSWORD`   | `admin123`         | Your secure password           |
| `CLIENT_URL`       | *(not needed)*     | Frontend URL (for CORS)        |
| `VITE_API_URL`     | *(empty)*          | Backend URL (e.g., `https://...`) |

## API Endpoints

| Method | Endpoint         | Auth   | Description                |
| ------ | ---------------- | ------ | -------------------------- |
| GET    | `/api/cars`      | —      | List available cars        |
| GET    | `/api/cars/:id`  | —      | Get a single car           |
| POST   | `/api/offers`    | —      | Submit a purchase offer    |
| POST   | `/api/auth/login`| —      | Admin login                |
| GET    | `/api/offers`    | Bearer | List all offers (admin)    |

## Project Structure

```
├── server/                  # Express.js backend
│   ├── config/database.js   # Sequelize connection
│   ├── middleware/auth.js    # JWT auth middleware
│   ├── models/              # Car & Offer models
│   ├── routes/              # API routes
│   ├── seed.js              # Database seeder
│   └── server.js            # Entry point
├── client/                  # React frontend
│   ├── src/
│   │   ├── api.js           # API client (fetch)
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth context
│   │   ├── pages/           # HomePage, AdminPage, AdminLogin
│   │   ├── App.jsx          # Router setup
│   │   └── main.jsx         # Entry point
│   └── index.html
├── render.yaml              # Render deployment config
├── package.json             # Root scripts
└── README.md
```
