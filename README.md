# Inventory-Tracking-System

This is an Inventory Tracking System (MediShop RX Setup) with client and server components.

## Project Structure

- `client`: React-based frontend application (Vite, TailwindCSS)
- `server`: Node.js/Express backend API

---

## 🛠️ Technology Stack

### **Frontend (`client/`)**
*   **Vite + React.js**: Lightweight and fast development configuration for the Single Page Application (SPA).
*   **TailwindCSS**: CSS framework for modern, responsive, and responsive styling.
*   **React Router Dom**: Dynamic navigation with independent routing for categories, dashboards, checkout, etc.
*   **Axios**: Connects the frontend to the backend REST API with built-in JWT interceptors for authorization.

### **Backend (`server/`)**
*   **Node.js & Express**: Extensible server runtime and web framework.
*   **MongoDB & Mongoose**: Object Data Modeling (ODM) to interact with a flexible Document-based database.
*   **Redis**: Used for high-speed caching and sessions (e.g., OTP limits or rate-limiting).
*   **Socket.io**: Real-time server communication, enabling instantaneous notifications (e.g., order events, prescription updates).
*   **JWT (JSON Web Tokens)**: Secures client authorization for users and administrators.
*   **Nodemailer**: Dispatches OTPs and order status updates to users' emails.
*   **Multer / Cloudinary**: Handles file uploads (such as user-submitted doctor prescriptions).

---

## 🗄️ Database Architecture (MongoDB Models)
The database structure consists of several interconnected collections:
1.  **`User`**: Profiles for both customers and administrators (access rights, login info).
2.  **`Product`**: Tracks inventory details (name, pricing, description, category, quantity in stock, and images).
3.  **`Category`**: Configures product classifications (e.g., *Vitamins, Homeopathy, Hair Care*).
4.  **`Order`**: Details purchase transactions, order totals, delivery coordinates, and current status (Pending, Shipped, Delivered).
5.  **`PrescriptionRequest`**: Manages uploaded medical files and their review workflow.
6.  **`DiagnosticTest` & `LabBooking`**: Allows users to schedule lab checkups and diagnostics.
7.  **`Otp`**: Stores secure short-lived tokens to verify logins.
8.  **`Complaint` & `CallbackRequest`**: Drives customer service tickets and call-backs.

---

## 🌟 Key Application Features

### **1. Customer E-Commerce Experience**
*   **Dynamic Mega Menu**: Users can navigate directly through multi-tier categories (e.g., Sexual Wellness, Immunity Boosters, Fitness & Health).
*   **Active Shopping Cart**: Interactive item staging, quantity adjustments, and pricing calculations.
*   **Secure Checkout & Payments**: Mock payment gateways allowing completion of orders.
*   **Prescription Portal**: Upload physical prescriptions for custom orders that require verification.
*   **Lab Tests**: Book diagnostic services directly online.

### **2. Administration & Inventory Dashboard**
Admins have access to a dedicated dashboard panel to coordinate fulfillment:
*   **Analytics Graphing**: Visualization of sales statistics, active users, and inventory flow.
*   **Inventory Control**: Read, update, add, or delete products and categorize stock levels.
*   **Order Fulfillment**: Update order statuses in real-time.
*   **Prescription Audits**: Inspect uploaded files and attach them to customer orders.

### **3. Infrastructure & Deployment Configurations**
*   **Docker Containerization**: Includes standard Dockerfiles for both Client & Server, and a `docker-compose.yml` to compile and launch the React app, Node.js server, MongoDB database, and Redis cache with one command.
*   **GitHub Actions CI/CD**: Staged inside `.github/workflows/main.yml` to run automated tests and build images on new git commits.

---

## 🚀 Getting Started

### Install Dependencies
To install dependencies for both the frontend and backend:
```bash
npm run install:all
```

### Run Locally
To run both client and server concurrently:
```bash
npm run dev
```
