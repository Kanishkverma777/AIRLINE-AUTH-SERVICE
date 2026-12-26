# Airline Auth Service & API Gateway

API Gateway and authentication microservice handling rate limiting, reverse proxying, JWT authentication, password hashing, and role-based access control (RBAC) for the Airline microservices ecosystem alongside [AIRLINE-SEARCH-SERVICE](https://github.com/Kanishkverma777/AIRLINE-SEARCH-SERVICE) (`:3000`) and [AIRLINE-BOOKING-SERVICE](https://github.com/Kanishkverma777/AIRLINE-BOOKING-SERVICE) (`:4000`).

---

## Tech Stack

`Node.js` · `Express 5` · `http-proxy-middleware 4` · `express-rate-limit` · `jsonwebtoken (JWT)` · `bcrypt` · `Sequelize 6 ORM` · `MySQL` · `Winston` · `http-status-codes` · `dotenv` · `nodemon`

**Layered Architecture:** `Routes → Middleware → Controllers → Services → Repositories → Models → MySQL`

---

## Architecture

![Airline Microservices Architecture](./docs/architecture-flow.png)

---

## Key Features

- **API Gateway (Reverse Proxy):** Routes `/AirlineServices/*` → Search Service (`:3000`) and `/BookingServices/*` → Booking Service (`:4000`) using `http-proxy-middleware` with `changeOrigin: true`. Mounted **before** `express.json()` so `POST`/`PATCH` bodies stream through without hanging.
- **Rate Limiting:** Global `express-rate-limit` configured at **20 requests per 2 minutes** per IP to prevent abuse and basic DoS spikes.
- **JWT Authentication:** Issues signed tokens (`jsonwebtoken`) on sign-in with configurable expiry (`EXPIRES_IN`). Protected routes verify `x-access-token` via `AuthMiddleware.checkAuth`.
- **Password Hashing:** Hashes passwords in the Sequelize `beforeCreate` hook using `bcrypt` with configurable `SALT_ROUNDS`, and strips `password` from API responses.
- **Role-Based Access Control (RBAC):** Supports `admin`, `customer`, and `airplane_company` roles via a many-to-many `User_Roles` table. New users automatically get `customer`; `authorizeAdmin` restricts admin-only routes.
- **Input Validation & Safety:** Request validation middleware, cloned `successResponse`/`errorResponse` envelopes (no shared-state mutation), `statusCode` fallbacks, and duplicate-role prevention (`409 Conflict` + composite unique index `unique_user_role`).
- **Logging:** Structured timestamped logs to console and `combined.log` via `Winston`.

---

## Database Schema

| Table | Columns & Constraints |
| :--- | :--- |
| **`Users`** | `id` (PK), `name`, `email` (`UNIQUE`, email validation), `password` (bcrypt hash) |
| **`Roles`** | `id` (PK), `name` (`ENUM`: `admin`, `customer`, `airplane_company`, default `customer`) |
| **`User_Roles`** | `id` (PK), `userId` (FK → `Users.id`), `roleId` (FK → `Roles.id`), **`UNIQUE (userId, roleId)`** |

---

## API Endpoints & Gateway Routes

### Auth Service (`/api/v1`)

| Method | Endpoint | Access | Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/info` | Authenticated | Health check (requires `x-access-token`) |
| `GET` | `/api/v2/info` | Public | `v2` stub endpoint |
| `POST` | `/api/v1/users/signup` | Public | Creates user, assigns `customer` role, omits `password` |
| `POST` | `/api/v1/users/signin` | Public | Verifies credentials and returns signed JWT |
| `POST` | `/api/v1/users/roles` | Admin | Assigns a role to a user (`409` if already assigned) |

### Proxied Microservices

| Gateway Prefix | Target | Auth |
| :--- | :--- | :--- |
| `/AirlineServices/*` | `AIRLINE_SERVICE_URL` (`:3000`) | Public proxy |
| `/BookingServices/*` | `BOOKING_SERVICE_URL` (`:4000`) | Requires `x-access-token` (`checkAuth`) |

```json
// POST /api/v1/users/signup
{ "name": "John Doe", "email": "john@example.com", "password": "secretPassword" }

// POST /api/v1/users/signin
{ "email": "john@example.com", "password": "secretPassword" }

// POST /api/v1/users/roles  (Header: x-access-token: <admin-jwt>)
{ "id": 1, "role": "admin" }
```

---

## Quick Start

```bash
npm install
```

Create `.env` in the project root:

```env
PORT=5001
SALT_ROUNDS=10
JWT_SECRET=your_jwt_secret
EXPIRES_IN=1h
AIRLINE_SERVICE_URL=http://localhost:3000
BOOKING_SERVICE_URL=http://localhost:4000
```

Create `src/config/config.json` (gitignored) with your MySQL credentials (`development.database: "FLIGHTS"`, `dialect: "mysql"`), then migrate, seed, and start:

```bash
cd src
npx sequelize-cli db:migrate
npx sequelize-cli db:seed --seed 20261211161324-add_roles.js
cd ..
npm run dev
```

Verify the server:

```bash
curl http://localhost:5001/AirlineServices/api/v1/info
```
