# CampusCommute

**CampusCommute** (`campus-commute-prototype-2`) is a smart university carpool platform built with React, Vite, Tailwind CSS, and a centralized Node.js API with Server-Sent Events (SSE) for real-time cross-device synchronization.

It provides a closed-loop campus carpooling network connecting verified students, drivers, and campus administrators with route distance/fare estimation, an Eco-Credits & Eco-Points micro-economy, live announcements, ride coordination chat, emergency SOS telemetry, and an administrative governance portal.

---

## Features

- **Closed-Loop Authentication & Role-Based Access**
  - Student/driver sign-in and registration (`rider`, `driver`, or `both`) with automatic `@university.edu` domain shorthand support.
  - Dedicated **Admin Gatekeeper** modal (`admin@university.edu`) protecting the Campus Administration Suite.
  - Real-time account status enforcement (`Active` / `Suspended`) synchronized across connected sessions.
- **Explore, Search & Corridor Matching**
  - Dual modes for **passengers** (browsing available driver rides) and **drivers** (viewing waiting campus riders for pickup).
  - Location autocomplete (`ALL_LOCATIONS`) covering campus gates, dorms, regional airports, downtown transit hubs, and surrounding cities.
  - Location corridor matching (`src/utils/locationMatcher.js`) and strict/proximity departure time slot matching (`src/services/timeMatcher.js`), plus verified-only, female-only, price, and seat filters.
- **Post a Ride**
  - Authenticated users can publish carpool listings with pickup location, campus drop-off gate, departure date/time, vehicle type (`car` / `eco`), seat count, fuel split, and female-only preference.
- **Interactive Maps & Route Telemetry**
  - Embedded Google Maps view (`src/components/GoogleCampusMap.jsx`) supporting Roadmap, Satellite, and Terrain views, optional Google Maps JavaScript API key configuration in `localStorage`, and OpenStreetMap Nominatim geocoding fallback (`src/services/routeCalculator.js`).
  - Automatic calculation of road distance (`mi` / `km`), driving duration, walking/biking time comparisons, CO₂ offset estimates (`kg`), and equitable fuel-split fares (`₹`).
- **Eco-Credits & Eco-Points Micro-Economy**
  - **Seat Booking:** Pay with **Eco-Credits** (`25` credits per seat, transferred from passenger to driver) or **Cash/Split** (`₹`, which also awards the driver a `+20` Eco-Credits green commute incentive).
  - **Driver Pickup Bonus:** Drivers earn `+30` Eco-Credits when accepting a waiting campus rider.
  - **Redeem Free Ride:** Redeem accumulated Eco-Credits directly for available campus rides.
  - **Paid Eco-Points Top-Up:** Simulated checkout supporting UPI, University Student ID / Campus Cash, Card, and Net Banking across Starter (`50` pts / `₹50`), Commuter Value (`120` pts / `₹100`), Semester Green Pass (`300` pts / `₹220`), and Custom packs, with itemized purchase history.
  - **Sustainability Hub (`EcoImpactView`):** Interactive weekly CO₂ and monthly savings calculator alongside wallet management.
- **My Commutes, Chat, Ratings & Safety**
  - Manage upcoming and past rides, update ride status, cancel bookings, rate completed rides (`PostRideRatingModal`), coordinate in ride chat (`ChatView`), and trigger an **Emergency SOS** dispatch modal (`ActiveRideSosModal`) with GPS telemetry.
- **Campus Administration Suite (`AdminPortalView`)**
  - Segmented tabs for **Overview**, **User Directory**, **Verifications**, **Disputes**, and **Announcements**.
  - Live login notifications, user suspension/reactivation/deletion, student Eco-Credit allocation or deduction, and real-time campus-wide announcement broadcasts.
- **Real-Time Cross-Device Sync**
  - Vite dev middleware (`src/server/centralizedServer.js`) persists state to `data/central_db.json` and `data/events_stream.json`, watches for file updates, and pushes updates to clients over `/api/events` (SSE) alongside a `/api/sync` heartbeat.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, PostCSS, Autoprefixer, Lucide React, Google Fonts (`Plus Jakarta Sans`, `Inter`), Material Symbols Outlined
- **Backend / Real-Time Sync:** Node.js HTTP API middleware (`src/server/centralizedServer.js`), Server-Sent Events (`EventSource`), JSON file persistence (`data/`)
- **Mapping & Geocoding:** Google Maps Embed / JS SDK (optional key), OpenStreetMap Nominatim API fallback, Haversine road-telemetry estimator

---

## Project Structure

```text
.
├── data/
│   ├── central_db.json             # Persistent centralized users, announcements, rides & waiting queue
│   └── events_stream.json          # Cross-process SSE event relay file
├── scratch/                        # Node.js verification and test scripts
├── src/
│   ├── components/
│   │   ├── ActiveRideSosModal.jsx
│   │   ├── AdminGatekeeperModal.jsx
│   │   ├── AuthModal.jsx
│   │   ├── BottomNav.jsx
│   │   ├── BuyEcoPointsModal.jsx
│   │   ├── GoogleCampusMap.jsx
│   │   ├── Header.jsx
│   │   ├── LocationAutocomplete.jsx
│   │   ├── NotificationModal.jsx
│   │   ├── PostRideRatingModal.jsx
│   │   ├── RedeemFreeRideModal.jsx
│   │   └── RideBookingPaymentModal.jsx
│   ├── data/
│   │   ├── campusLocations.js      # Directory of campus hubs, cities, transit & airports
│   │   └── campusState.js          # Seed rides, waiting members, chat & admin mock metrics
│   ├── server/
│   │   ├── centralizedServer.js    # Centralized REST + SSE API handler
│   │   └── standaloneServer.js     # Optional standalone HTTP server on port 5050
│   ├── services/
│   │   ├── database.js             # Client API wrapper, session storage & SSE subscriber store
│   │   ├── routeCalculator.js      # Geocoding, distance, duration, fare & CO2 calculation
│   │   └── timeMatcher.js          # Departure time & time-slot matching utilities
│   ├── utils/
│   │   └── locationMatcher.js      # Location & corridor matching helpers
│   ├── views/
│   │   ├── AdminPortalView.jsx
│   │   ├── ChatView.jsx
│   │   ├── EcoImpactView.jsx
│   │   ├── FindRideView.jsx
│   │   ├── LandingExploreView.jsx
│   │   ├── MyRidesView.jsx
│   │   ├── PostRideView.jsx
│   │   └── ProfileVerifyView.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended) and **npm**

### Installation

```bash
npm install
```

> **Windows PowerShell note:** If PowerShell script execution policy blocks `npm`, run commands with `npm.cmd` (for example, `npm.cmd install` and `npm.cmd run dev`).

### Running Locally

Start the Vite development server (which also mounts the centralized `/api` middleware from `src/server/centralizedServer.js`):

```bash
npm run dev
```

The application will be available at:
- **Local:** `http://localhost:5174/`
- **Network:** `http://<your-local-ip>:5174/`

#### Optional Standalone API Server

Vite also proxies `/api` to `http://127.0.0.1:5050` in `vite.config.js`. If you need to run the backend API separately:

```bash
node src/server/standaloneServer.js
```

### Build & Preview

```bash
# Build production static assets to dist/
npm run build

# Preview the production build on port 5174
npm run preview
```

> **Deployment Note:** `netlify.toml` is configured to build `dist/` via `npm run build` for static hosting. Note that the centralized `/api` routes and SSE sync currently run through the Node.js server middleware (`src/server/centralizedServer.js`) during local/Node execution and would require serverless/backend hosting if deployed outside Vite/Node.

---

## Default Seed Accounts

### Campus Administrator
- **Email / Username:** `admin@university.edu` (or `admin`)
- **Password:** `AdminPass2024!` *(prototype/dev builds also accept `admin`, `admin123`, or `Admin123`)*

### Student / Driver Accounts
- Use **Sign In / Register** in the header to create a verified student (`rider`, `driver`, or `both`) account, or sign in with any university email/username to auto-activate a student profile.

---

## API Endpoints

All endpoints are served under `/api` by `src/server/centralizedServer.js`:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/sync` | Fetch full centralized snapshot (`users`, `announcements`, `rides`, `waitingMembers`) |
| `GET` | `/api/events` | Subscribe to the Server-Sent Events (SSE) real-time broadcast stream |
| `GET` | `/api/users` | List registered users |
| `POST` | `/api/users/register` | Register or update a student/driver user |
| `POST` | `/api/users/login` | Sign in (auto-activates new non-admin users unless `strict: true`) |
| `POST` | `/api/users/admin-login` | Authenticate into the Campus Administration Suite |
| `PUT` | `/api/users/:id/status` | Update user account status (`Active` / `Suspended`) |
| `DELETE` | `/api/users/:id` | Delete a non-admin user account |
| `POST` | `/api/users/:id/credits` | Add or deduct student Eco-Credits (Admin allocation) |
| `POST` | `/api/users/:id/purchase-points` | Purchase Eco-Points pack and log transaction history |
| `GET` | `/api/announcements` | Retrieve campus announcements |
| `POST` | `/api/announcements` | Broadcast a new announcement to all connected clients |
| `DELETE` | `/api/announcements` | Clear all announcements |
| `GET` | `/api/rides` | List active rides and waiting campus riders |
| `POST` | `/api/rides` | Publish a new ride listing |
| `POST` | `/api/rides/:id/book` | Reserve a seat using `eco_credits` or `cash` |
| `POST` | `/api/rides/waiting` | Add a waiting member to the pickup queue |
| `POST` | `/api/rides/waiting/:id/accept` | Accept a waiting rider and award driver `+30` Eco-Credits |

---

## Verification Scripts

The `scratch/` directory contains Node.js verification scripts covering authentication, cross-device SSE sync, Eco-Credits/Eco-Points transactions, location matching, and departure time matching (e.g., `node scratch/test_eco_credits_system.mjs` while the server is running on port `5174`).
