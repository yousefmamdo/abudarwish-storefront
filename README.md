# 🏪 Abu Darwish Storefront

A modern **e-commerce web application** built using  
**HTML / CSS / JavaScript (Frontend)** and **Node.js / Express / SQLite (Backend)**.  
It represents a digital version of **Abu Darwish Roastery & Dairy** — a traditional family shop in Amman, Jordan — for educational and portfolio purposes.

---

## 📸 Screenshots

| Page | Preview |
|------|----------|
| 🏠 Home | ![Home](./screenshots/home.png) |
| 🛍️ Products | ![Products](./screenshots/products.png) |
| 🛒 Cart | ![Cart](./screenshots/cart.png) |
| ℹ️ About | ![About](./screenshots/about.png) |
| ⚙️ Admin Panel | ![Admin](./screenshots/admin.png) |

> All screenshots were taken after completing the full setup with real product images.

---

## 💡 Project Overview

**Abu Darwish Storefront** is a full-stack training project designed to demonstrate  
how to build a simple bilingual online store (Arabic / English) using  
**Node.js**, **Express**, and **SQLite** with a responsive frontend interface.

The store showcases real-world categories such as:
- 🥜 Fresh Nuts & Seeds  
- 🧀 Dairy Products  
- 🌿 Spices & Zaatar  
- 🍯 Honey & Local Produce  

---

## ⚙️ Technologies Used

| Layer | Technology |
|--------|-------------|
| **Frontend** | HTML5, CSS3, JavaScript (Vanilla) |
| **Backend** | Node.js, Express.js |
| **Database** | SQLite (better-sqlite3) |
| **Image Uploads** | Multer (local storage in `/backend/uploads`) |
| **Fonts** | Google Fonts (Tajawal) |
| **Environment** | dotenv (.env file for configuration) |

---

## 🗂️ Project Structure

abudarwish-storefront/
├── backend/
│ ├── server.js # Express server & API routes
│ ├── db.js # SQLite connection
│ ├── seed.js # Seeds initial data
│ ├── schema.sql # Database schema
│ └── uploads/ # Uploaded product images
│
├── frontend/
│ ├── index.html # Home page
│ ├── products.html # Product listing
│ ├── cart.html # Shopping cart
│ ├── about.html # About page
│ ├── admin.html # Admin panel (add products)
│ ├── styles.css # Styling
│ └── app.js # Main JavaScript logic
│
├── .env # Environment variables
├── package.json # npm configuration
└── README.md # This documentation

✨ Features

✅ Product listing fetched dynamically from SQLite

✅ Local shopping cart using localStorage

✅ Admin panel for adding products

✅ Real image upload with Multer

✅ Responsive design for all screen sizes

✅ Bilingual support (Arabic / English)

✅ Simple and elegant UI