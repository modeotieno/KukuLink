# 🐓 KukuLink

> **Growing Together. Farming Smarter.**  
> A modern digital poultry management platform, breed knowledge base, and direct agri-marketplace engineered for poultry farmers, input suppliers, and bulk off-takers.

[![React](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Go](https://img.shields.io/badge/Go-1.22-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://golang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📖 Overview

**KukuLink** bridges the gap between poultry smallholders, commercial producers, veterinarians, feed millers, and off-takers. By digitizing flock health standards, breed guides, and agricultural commerce, KukuLink helps producers increase flock productivity, reduce disease mortality through biosecurity protocols, and sell directly to verified buyers without exploitative intermediaries.

---

## ✨ Key Features

### 🐣 1. Poultry Breeds & Genetics Directory
- Comprehensive breed profiles covering **Heritage Kienyeji, Fast-Growth Broilers, High-Performance Layers, Improved Dual-Purpose (Kuroiler, Kenbro, Sasso, Rainbow Rooster), Turkeys, Ducks, Geese, and Guinea Fowls**.
- Detailed agronomic specifications:
  - Feed conversion ratios (FCR) & nutrition strategies
  - Maturity and egg-laying cycles
  - Optimal housing and ventilation requirements
  - Climate adaptability and disease resistance ratings

### 🛒 2. Agri-Marketplace
- **Live Birds & Chicks**: Day-Old Chicks (DOCs), point-of-lay pullets, mature broilers, and breeding stock.
- **Feeds & Nutrition**: Certified chick mash, growers mash, layer pellets, and nutritional supplements.
- **Equipment & Technology**: Automatic egg incubators, brooders, nipple drinkers, automated feeding lines, and battery cages.
- **Farm Direct Trade**: Direct inquiry modal connecting farmers to verified vendors and off-takers.

### 🛡️ 3. Farm Management & Extension Services
- **Biosecurity & Vaccination Schedules**: Vet-approved vaccination protocols (Marek's, Newcastle, Gumboro, Fowl Pox, Fowl Typhoid).
- **Flock Records & Profitability**: Feed consumption calculators and production metrics.
- **Agricultural Advisory Desk**: Direct access to veterinary extension officers and disease outbreak reporting.

### 👥 4. Multi-Role Portal
- **Smallholder & Commercial Farmers**: Access flock management, track records, and list harvests.
- **Agrovets & Feed Millers**: Showcase certified inputs, feeds, and equipment.
- **Bulk Buyers & Off-Takers**: Source consistent, high-volume poultry meat and eggs directly from verified farms.

---

## 🏗️ Repository Architecture

```bash
KukuLink/
├── kukulink-frontend/          # React 19 + Vite Web Application
│   ├── public/                 # Static assets, logos, and product images
│   ├── src/
│   │   ├── assets/             # Branding and SVG vectors
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Navbar.jsx      # Sticky responsive navigation with active state
│   │   │   ├── Footer.jsx      # Compact, responsive forest-green footer
│   │   │   ├── Hero.jsx        # Value proposition & quick action cards
│   │   │   ├── CockLogo.jsx    # Custom animated vector poultry logo
│   │   │   └── ProductModal.jsx# Marketplace product detail & inquiry modal
│   │   ├── pages/              # Application views
│   │   │   ├── HomePage.jsx    # Landing overview & featured sections
│   │   │   ├── BreedsPage.jsx  # In-depth poultry breed directory
│   │   │   ├── MarketPage.jsx  # Interactive poultry marketplace
│   │   │   ├── ServicesPage.jsx# Advisory, biosecurity & management tools
│   │   │   ├── AboutPage.jsx   # Mission, impact, and team background
│   │   │   ├── ContactPage.jsx # Regional extension desks & inquiry form
│   │   │   └── RegisterPage.jsx# Multi-role authentication & onboarding
│   │   ├── data/
│   │   │   └── poultryData.js  # Rich catalog data for breeds, products & services
│   │   ├── App.css             # Unified styling system & responsive design
│   │   ├── App.jsx             # Main router & modal state controller
│   │   └── main.jsx            # React root mount
│   ├── package.json            # Node.js dependencies & scripts
│   └── vite.config.js          # Vite build configuration
│
└── kukulink-backend/           # Go REST API backend (In development)
    └── go.mod                  # Go module definition
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** / **pnpm**
- **Go** (v1.22 or higher, for backend development)
- **Git**

---

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/modeotieno/KukuLink.git
   cd KukuLink
   ```

2. **Frontend Setup:**
   ```bash
   cd kukulink-frontend
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to **`http://localhost:5173`**.

4. **Build for Production:**
   ```bash
   npm run build
   ```

5. **Lint the Codebase:**
   ```bash
   npm run lint
   ```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) |
| **Tooling & Bundler** | [Vite 8](https://vitejs.dev/) |
| **Icons & Visuals** | [Lucide React](https://lucide.dev/) |
| **Styling** | Modern CSS3 (Custom Variables, Flexbox, CSS Grid, Responsive) |
| **Linter** | [Oxlint](https://oxc.rs/) |
| **Backend** | [Go (Golang) 1.22](https://go.dev/) |
| **Version Control** | Git & GitHub |

---

## 🗺️ Roadmap

- [x] Responsive landing page & multi-page platform navigation
- [x] Complete poultry breeds directory with feeding & growth profiles
- [x] Interactive agri-marketplace with category filtering & product modals
- [x] Sleek, compact responsive footer & unified brand theme
- [x] Role-based registration & onboarding workflows
- [ ] Connect Go REST API endpoints for user authentication (JWT)
- [ ] Real-time market price ticker for poultry meat & eggs
- [ ] M-Pesa / Mobile Money payment integration for direct trade
- [ ] Automated SMS & WhatsApp vaccination reminder system for farmers

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve KukuLink:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 📬 Contact & Support

- **Project Lead**: Mode Otieno ([@modeotieno](https://github.com/modeotieno))
- **Support Email**: support@kukulink.com
- **Repository**: [https://github.com/modeotieno/KukuLink](https://github.com/modeotieno/KukuLink)

