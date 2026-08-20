# ReShare | Community Resource Redistribution & Affordable Reuse Platform

> **"Give useful resources a second life."**

ReShare is a complete, responsive, production-ready MERN web application connecting people and organizations that have usable resources with individuals, NGOs, schools, institutions, and communities in need.

---

## 🌟 Key Features

1. **FREE Resource Redistribution**: Price = ₹0 for books, food, furniture, clothes, educational supplies, electronics, household items.
2. **AFFORDABLE Second-Hand Exchange**: Providers can list usable second-hand items at reasonable prices (e.g. used laptop ₹8,500).
3. **Transparent Delivery Model**:
   - **SELF PICKUP**: Resource = Price, Delivery = ₹0.
   - **REQUEST DELIVERY**: Resource Price and Delivery Fee are ALWAYS displayed separately (e.g., Free resource ₹0 + Delivery Fee ₹85 = Total ₹85 with clear notice *"The resource is FREE. You are paying only for transportation."*).
4. **Delivery Partner Role**: Transportation partners receive delivery tasks, view pickup/delivery coordinates, and perform 4-digit **OTP Handshakes** (Provider Pickup OTP & Recipient Delivery OTP).
5. **Role-Specific Dashboards**:
   - **INDIVIDUAL** (`/app/dashboard`): Active requests, money saved, recommended free resources, wishlist.
   - **PROVIDER** (`/provider/dashboard`): Listed items manager, request accept/reject, pickup OTPs, impact stats.
   - **NGO** (`/ngo/dashboard`): Publish resource needs (e.g. 50 school notebooks), receive donations.
   - **DELIVERY PARTNER** (`/delivery/dashboard`): Available tasks, active transit tracker, delivery history, earnings.
   - **ADMIN** (`/admin/dashboard`): User management, verification queue, resource moderation, abuse reports, audit logs.
6. **Eight Major Categories**:
   - FOOD & GROCERIES (with automated past expiry filtering)
   - BOOKS
   - EDUCATIONAL SUPPLIES
   - ELECTRONICS & DIGITAL DEVICES (specialized fields for Laptops/Mobiles)
   - FURNITURE (dimensions & disassembly requirements)
   - CLOTHING & ESSENTIALS
   - HOUSEHOLD & COMMUNITY ITEMS
   - TOOLS, SPORTS & REUSABLE EQUIPMENT
7. **Interactive Leaflet Maps**: OpenStreetMap integration displaying location pins for free vs affordable listings.
8. **Realtime Socket.IO Notifications**: Instant toast alerts for request status changes, task assignments, and OTP verifications.

---

## 🔑 Pre-seeded Demo Accounts

| Role | Email | Password | Dashboard URL |
| :--- | :--- | :--- | :--- |
| **Individual Recipient** | `user@reshare.demo` | `password123` | `/app/dashboard` |
| **Resource Provider** | `provider@reshare.demo` | `password123` | `/provider/dashboard` |
| **NGO Organization** | `ngo@reshare.demo` | `password123` | `/ngo/dashboard` |
| **Delivery Partner** | `delivery@reshare.demo` | `password123` | `/delivery/dashboard` |
| **Administrator** | `admin@reshare.demo` | `password123` | `/admin/dashboard` |

> *Note: On the `/login` page, you can also click the quick one-click demo login buttons to log in as any role instantly!*

---

## 🛠️ Technology Stack

- **Frontend**: Vite + React (JSX) + Tailwind CSS + Axios + Leaflet + Socket.IO Client + Lucide React + React Router DOM
- **Backend**: Node.js + Express.js + Mongoose + Socket.IO + JWT + bcryptjs + Cors + dotenv
- **Database**: MongoDB (Mongoose schemas with GeoJSON 2dsphere indexing & in-memory server fallback)

---

## 🚀 Quick Setup & Installation

### 1. Install All Dependencies
```bash
npm run install:all
```

### 2. Seed Database with Demo Accounts & Sample Resources
```bash
npm run seed
```

### 3. Start Frontend & Backend Development Servers
```bash
npm run dev
```

- **Frontend App**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`
