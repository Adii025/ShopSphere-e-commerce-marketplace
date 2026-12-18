# ShopSphere – Advanced E-Commerce Platform

A full-stack Amazon/Flipkart-style e-commerce platform built with **React, Tailwind CSS, Node.js, Express, SQLite (`node:sqlite`), JWT, PDFKit, Nodemailer, and Razorpay Payment Gateway (Test Mode)**.

## Features
- **Customer Module**: Registration & Login (JWT), Profile & Saved Addresses, Browse Categories, Search & Multi-Faceted Filtering, Wishlist, Shopping Cart, Coupon Discounts (`WELCOME10`, `SPHERE500`), Razorpay Checkout (UPI, Cards, NetBanking), Order History, Live Order Tracking, and downloadable GST Tax Invoices (PDF).
- **Admin Module**: Sales Analytics Dashboard, CSV Sales Reports, Product CRUD, Category CRUD, Inventory Management, Customer Directory, Order Status & Tracking Updates, Razorpay Transaction Ledger, Full/Partial Refund Processing, Email Confirmation Logs, and Contact Support Inbox.
- **Razorpay Integration**: Supports official **Razorpay Test Mode** (`rzp_test_*` keys in `server/.env`) as well as an out-of-the-box **Razorpay Test Simulator** with HMAC-SHA256 signature verification, payment failure simulation & retry, transaction logs, refunds, and confirmation emails.
- **Razorpay Compliance Pages**:
  - Return & Refund Policy (`/return-refund-policy`)
  - Privacy Policy (`/privacy-policy`)
  - Disclaimer (`/disclaimer`)
  - About Us (`/about-us`)
  - Contact Us (`/contact-us`)

## Quick Start

1. Install dependencies (if not already installed):
   ```bash
   npm install
   npm install --prefix server
   npm install --prefix client
   ```
2. Build the frontend:
   ```bash
   npm run build
   ```
3. Run the application:
   - Development (Frontend Vite on `:5173` + Backend API on `:5000`):
     ```bash
     npm run dev
     ```
   - Production (Single server serving API & built frontend on `:5000`):
     ```bash
     npm start
     ```

## Demo Credentials
- **Customer**: `arjun@shopsphere.in` / `Customer@123`
- **Admin**: `admin@shopsphere.in` / `Admin@123`

## Switching to Live Razorpay Test Keys
Edit `server/.env` and replace `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` with your `rzp_test_*` credentials from the Razorpay Dashboard.
