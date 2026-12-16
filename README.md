# 🐓 KukuLink - Digital Poultry Platform & Agri-Marketplace

> **Growing Together. Farming Smarter.**  
> A comprehensive, full-stack digital poultry management platform, breed knowledge base, and direct agri-marketplace engineered for poultry farmers, input suppliers, veterinarians, and bulk off-takers across East Africa and beyond.

[![React](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Go](https://img.shields.io/badge/Go-1.22-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://golang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📖 Overview

**KukuLink** bridges the critical gap between smallholder poultry producers, commercial farm managers, licensed veterinary doctors, certified feed millers, and bulk off-takers. 

By unifying flock health management, biosecurity standards, breed guides, and agricultural commerce into one cohesive digital ecosystem, KukuLink helps farmers:
- **Maximize Flock Productivity**: Access vet-calibrated feeding ratios and vaccination schedules for high-performance layers, fast broilers, and hardy heritage birds.
- **Prevent Disease Outbreaks**: Instant triage and direct consultation for avian symptoms, Newcastle, Gumboro, and coccidiosis.
- **Eliminate Middlemen**: Buy and sell fresh eggs, day-old chicks (DOCs), medicines, and equipment directly through the verified agricultural marketplace.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client["React 19 Frontend (Vite)"] -->|REST API & JWT| Backend["Go 1.22 Backend Service"]
    Backend --> Auth["HMAC-SHA256 Auth & Middleware"]
    Backend --> Storage["Thread-Safe Persistent Storage Engine"]
    Backend --> Breeds["Breeds & Genetics Directory"]
    Backend --> Market["Agri-Marketplace & Orders"]
    Backend --> Flocks["Flock Management & Daily Logs"]
    Backend --> Vet["Emergency Vet Consultation"]
```

### Directory Structure

```bash
KukuLink/
├── kukulink-frontend/          # React 19 + Vite Frontend Application
│   ├── public/                 # Static assets, branding, and imagery
│   ├── src/
│   │   ├── components/         # Navbar, Footer, Hero, Logos, Product Modals
│   │   ├── pages/              # Home, Breeds, Marketplace, Services, About, Contact, Register
│   │   ├── services/api.js     # Unified API Client for backend communication
│   │   ├── data/poultryData.js # Static fallback metadata
│   │   ├── App.css             # Unified CSS system & responsive UI
│   │   ├── App.jsx             # Main router & application controller
│   │   └── main.jsx            # React root mount
│   ├── README.md               # Frontend documentation
│   └── package.json            # Dependencies & scripts
│
├── kukulink-backend/           # Go 1.22 REST API Backend
│   ├── main.go                 # Server entrypoint, routing & graceful setup
│   ├── main_test.go            # Backend integration and unit test suite
│   ├── models/                 # Data schemas (Users, Breeds, Products, Flocks, Logs)
│   ├── middleware/             # CORS, JWT tokens, and constant-time password verification
│   ├── storage/                # Thread-safe persistent file store & seed data
│   ├── handlers/               # HTTP endpoints (Auth, Breeds, Products, Inquiries, Flocks)
│   ├── README.md               # Backend documentation
│   └── go.mod                  # Go module definition (Zero external dependencies)
│
└── README.md                   # Full-stack documentation
```

---

## ✨ Features Breakdown

### 🐣 1. Poultry Breeds & Genetics Directory
- Profiles for **Heritage Kienyeji, Fast-Growth Broilers (Cobb 500, Ross 308), Commercial Layers (ISA Brown, Lohmann), Improved Dual-Purpose (Kuroiler, Kenbro, Sasso), Turkeys, and Ducks**.
- Detailed agronomic specifications:
  - Feed conversion ratios (FCR) & nutrition strategies
  - Maturity periods and egg-laying yields
  - Housing, floor space, and ventilation requirements
  - Climate adaptability and disease resilience ratings

### 🛒 2. Agri-Marketplace
- **Eggs (KES 490 / Crate)**: Fresh table eggs and certified fertile hatching eggs.
- **Veterinary Medicines & Vaccines**: Toltrazuril, Enrofloxacin, Newcastle Lasota, and Gumboro vaccines.
- **Day-Old Chicks (DOCs)**: Pre-vaccinated commercial and heritage chicks.
- **Equipment & Incubators**: Solar/AC automated egg incubators, automatic bell drinkers, and feeders.
- Direct buyer-seller order inquiry modal with instant supplier notification.

### 🛡️ 3. Farm Management & Extension Services
- **Flock Batch Tracking**: Register batches by breed, housing type, and initial bird count.
- **Daily Production Logs**: Record daily mortality, feed consumption (kg), and egg collection.
- **Emergency Veterinary Advisory**: Automatic symptom triage for acute flock disease inquiries.

### 👥 4. Multi-Role Authentication
- **Farmers**: Access flock management, track production records, and list harvests.
- **Agrovets & Feed Millers**: Showcase verified inputs, medicines, and equipment.
- **Veterinary Professionals**: Offer extension guidance and disease alerts.
- **Bulk Off-Takers**: Source high-volume poultry meat and eggs directly from certified farms.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** (v18+)
- **Go** (v1.22+)
- **Git**

---

### Step 1: Start the Backend Service

```bash
cd kukulink-backend
go run main.go
```
The backend API starts on **`http://localhost:8080`**.
To run automated backend tests:
```bash
go test -v ./...
```

---

### Step 2: Start the Frontend Application

In a new terminal window:
```bash
cd kukulink-frontend
npm install
npm run dev
```
Open **`http://localhost:5173`** in your browser to interact with the full platform!

---

## ☁️ Deploy to Render

The repository includes a Render Blueprint at [render.yaml](render.yaml). It provisions the Go API, the Vite static site, and PostgreSQL. The API uses PostgreSQL when `DATABASE_URL` is set and uses local JSON storage for development.

1. Push this repository to GitHub or GitLab.
2. In Render, choose **New → Blueprint**, connect the repository, and apply the `render.yaml` configuration.
3. Wait for the database, API, and frontend deploys to finish. Open the frontend's `onrender.com` URL; its API base URL is wired to the API service automatically.
4. Check `https://<your-api-service>.onrender.com/api/health` to verify the API is healthy.

The Blueprint uses Render's free plans for a demo deployment. Free services can sleep or have limited persistence/availability; upgrade the web service and PostgreSQL plans for production. The PostgreSQL free plan may expire, so use a paid database for data you need to keep.

Account registration requires M-Pesa configuration. After deployment, set `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_SHORTCODE`, `MPESA_PASSKEY`, and `MPESA_CALLBACK_URL` on the API service. Set the callback to `https://<your-api-service>.onrender.com/api/payments/callback`. Keep `MPESA_ENV=sandbox` for testing; use `production` only with live Daraja credentials and a publicly reachable HTTPS callback URL. The Blueprint generates `JWT_SECRET` automatically; do not replace it with a public/default value.

---

## 📡 API Reference Overview

| Endpoint | Method | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Service status, uptime & inventory stats | No |
| `/api/auth/register` | `POST` | Register a new user (farmer/supplier/vet/buyer) | No |
| `/api/auth/login` | `POST` | Authenticate with email/phone & password | No |
| `/api/auth/profile` | `GET` | Get current user profile | **Yes** (Bearer JWT) |
| `/api/categories` | `GET` | List all poultry classes | No |
| `/api/breeds` | `GET` | List breed profiles (supports `?category=...&search=...`) | No |
| `/api/breeds/{id}` | `GET` | Specific breed agronomic details | No |
| `/api/products` | `GET` | List marketplace items (filters: category, search, county, price) | No |
| `/api/products` | `POST` | Create a new marketplace product listing | **Yes** (Bearer JWT) |
| `/api/inquiries` | `POST` | Submit a direct buyer order or inquiry | No |
| `/api/flocks` | `GET`, `POST`| List and register active poultry flocks | **Yes** (Bearer JWT) |
| `/api/flocks/{id}/logs` | `POST`, `GET`| Record and view daily mortality, feed, and egg logs | **Yes** (Bearer JWT) |
| `/api/contact` | `POST` | Submit support inquiries or emergency vet requests | No |

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Lucide React, Modern CSS3 System |
| **Backend** | Go (Golang) 1.22 Standard Library HTTP Routing |
| **Authentication** | HMAC-SHA256 JWT, Salted SHA-256 Hashing |
| **Persistence** | Thread-safe in-memory cache with atomic JSON disk snapshots |
| **Linter & Tests** | Oxlint (Frontend), `go test` (Backend) |

---

## 🤝 Pre-Seeded Demo Credentials

For quick testing and evaluation, you can use any of these pre-configured accounts:
- **Farmer Profile**: `farmer@kukulink.com` / `password123`
- **Supplier Profile**: `supplier@kukulink.com` / `password123`
- **Veterinary Consultant**: `vet@kukulink.com` / `password123`

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
