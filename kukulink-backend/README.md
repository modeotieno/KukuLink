# 🐓 KukuLink Backend Service

A high-performance, lightweight REST API service powering the **KukuLink** digital poultry management and agri-marketplace platform. Built with **Go 1.22** using standard library HTTP routing, HMAC-SHA256 JWT security, and thread-safe persistent JSON storage.

---

## ⚡ Architecture & Highlights

- **Standard Library Go 1.22 Routing**: Clean URL routing (`mux.HandleFunc("GET /api/...", ...)`) with zero external dependency bloat.
- **HMAC-SHA256 JWT Authentication**: Secure sessionless authentication with constant-time password hash verification (salt + SHA-256).
- **Persistent Thread-Safe Storage**: Automatic in-memory caching with atomic disk persistence (`data/kukulink_store.json`), pre-seeded with rich poultry breeds, categories, demo users, and marketplace products.
- **Cross-Origin Resource Sharing (CORS)**: Built-in permissive CORS middleware enabling direct connection from Vite React frontend (`http://localhost:5173`).
- **Comprehensive Poultry Models**: Dedicated endpoints for flocks, daily farm production logs (mortality, eggs, feed), marketplace inquiries, breeds catalog, and emergency veterinary advisory requests.

---

## 📂 Project Structure

```bash
kukulink-backend/
├── main.go               # Server initialization, routing & graceful setup
├── main_test.go          # Integration & unit test suite
├── go.mod                # Go module definition (Zero external dependencies)
├── models/
│   └── models.go         # Struct definitions for Users, Breeds, Products, Inquiries, Flocks, Contacts
├── middleware/
│   └── middleware.go     # CORS, JWT generation/verification, salt-based hashing & Auth guards
├── storage/
│   ├── storage.go        # Thread-safe RWMutex storage engine with disk snapshot persistence
│   └── seed_data.go      # Pre-seeded poultry breeds, marketplace products, and demo accounts
└── handlers/
    ├── helpers.go        # Standardized JSON response formatting (APIResponse envelope)
    ├── auth.go           # Registration, login, and profile management
    ├── breeds.go         # Poultry categories and breed profile queries
    ├── products.go       # Agri-marketplace product listings and queries
    ├── inquiries.go      # Direct buyer inquiries and order requests
    ├── flocks.go         # Flock batch registration & daily production logs
    ├── contact.go        # Contact submissions & urgent veterinary triage
    └── health.go         # Health status, uptime & inventory metrics
```

---

## 🚀 Getting Started

### Prerequisites
- [Go 1.22+](https://go.dev/dl/) installed.

### 1. Run the Server
From the `kukulink-backend` directory:
```bash
go run main.go
```
The server will start listening on port `8080`:
```
==================================================
 🐓 KukuLink Backend Service starting on port 8080
 Local Health: http://localhost:8080/api/health
==================================================
```

### 2. Configuration Options (Environment Variables)
| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `8080` | Port for the HTTP server to listen on |
| `DATA_PATH` | `data/kukulink_store.json` | Path to persistent JSON storage file |

### 3. Run Automated Tests
```bash
go test -v ./...
```

---

## 📡 API Reference

### 1. System Health
- `GET /api/health`
  - Returns service status, uptime, and database inventory count.

### 2. Authentication
- `POST /api/auth/register`
  - **Body**: `{ "fullName", "email", "phone", "password", "role", "region", "businessName", "flockSize", "poultryType" }`
  - **Returns**: JWT token and user profile.
- `POST /api/auth/login`
  - **Body**: `{ "loginIdentifier", "password" }` (Supports email or phone).
  - **Returns**: JWT token and user profile.
- `GET /api/auth/profile` *(Requires `Bearer <token>`)*
  - Returns authenticated user details.

> **Pre-Seeded Demo Accounts (Password: `password123`)**:
> - Farmer: `farmer@kukulink.com`
> - Supplier: `supplier@kukulink.com`
> - Vet: `vet@kukulink.com`

### 3. Breeds & Genetics
- `GET /api/categories` — List high-level poultry classes (Kienyeji, Broilers, Layers, Turkeys, etc.).
- `GET /api/breeds` — List detailed breeds with optional query params `?category=...&search=...`.
- `GET /api/breeds/{id}` — Fetch specific breed profile with feeding, vaccination, and FCR guidelines.

### 4. Agri-Marketplace Products
- `GET /api/products` — Filter products via `?category=...&search=...&location=...&min_price=...&max_price=...`.
- `GET /api/products/{id}` — Get single product listing.
- `POST /api/products` *(Requires Auth)* — Create new product listing.
- `DELETE /api/products/{id}` *(Requires Auth)* — Remove product listing.

### 5. Orders & Inquiries
- `POST /api/inquiries`
  - **Body**: `{ "productId", "buyerName", "buyerPhone", "buyerEmail", "quantity", "message" }`
  - Creates direct lead connecting farmer or buyer with vendor.
- `GET /api/inquiries` *(Requires Auth)* — List all inquiries.

### 6. Flock Management & Daily Records
- `GET /api/flocks` *(Requires Auth)* — List active flocks for the logged-in farmer.
- `POST /api/flocks` *(Requires Auth)* — Register new batch (breed, initial count, housing type).
- `POST /api/flocks/{id}/logs` *(Requires Auth)* — Record daily mortality, feed consumption (kg), and eggs collected.
- `GET /api/flocks/{id}/logs` *(Requires Auth)* — Historical daily logs for a flock.

### 7. Support & Veterinary Emergency Desk
- `POST /api/contact`
  - **Body**: `{ "name", "phone", "email", "region", "message" }`
  - Automatically flags urgent veterinary requests if keywords like "mortality", "outbreak", or "urgent" are detected.
- `GET /api/contact` *(Requires Auth)* — View support tickets.

