

### 🐾 Pet-X – Pet Care in Winter
📌 Description

Pet-X  is a modern, winter-focused pet care single-page application (SPA) designed to help pet owners keep their furry companions warm, safe, and healthy during the cold season. The platform offers curated winter pet care services, expert advice, and secure booking features within a clean and responsive interface.


### 🌐 Live Project

### 🔗 Live URL:
https://b12-a9-pet-x-hasanlabib.netlify.app

### 🖼️ Project Screenshot



### 🎯 Project Purpose

To create a cozy, user-friendly winter pet care platform where users can:

Explore winter pet services

View service details securely

Book services after authentication

Learn winter care tips from experts

Providing happiness in the wintertime to our little furry friend is the motto.

### 🚀 Key Features
## 🌟 Core Functionality

Fully responsive SPA (Mobile, Tablet, Desktop)

Firebase authentication (Email/Password & Google Login)

Protected routes with redirect-after-login

Secure Firebase environment variables

Route reload-safe deployment (Netlify)

## 🏠 Home Page

Winter-themed hero slider using Swiper

Popular winter pet care services (JSON-based)

Extra sections:

Winter Care Tips for Pets

Meet Our Expert Vets

Additional winter-focused informational section

## 🐕 Services

Dynamic service cards displaying:

Image

Service name

Rating

Price

Protected Service Details Page

Booking form with success toast notification

## 🔐 Authentication

Login & Signup with validation

Google Social Login

Password visibility toggle (eye icon)

Forgot Password with email prefill

Redirect to Gmail after password reset

## 👤 My Profile

Display user name, email, and photo

Update profile functionality using updateProfile()

## 🔔 UX Enhancements

Toast notifications for success & errors

Smooth animations using AOS & Framer Motion

Minimalist and modern UI design

### 🧰 Technologies Used Frontend

--React

--React Router DOM

--Tailwind CSS

--DaisyUI

### Backend & Auth

Firebase Authentication

Firebase Hosting (config-ready)

Animations & UI Libraries

Swiper.js

AOS (Animate On Scroll)

Framer Motion

React Icons

## 📦 NPM Dependencies

- react

- react-router-dom

- firebase

- react-hot-toast

- swiper

- aos

- framer-motion

- react-icons

- react-spinners

## ⚙️ Environment Variables

Firebase keys are securely stored using environment variables:

VITE_API_KEY=your_api_key
VITE_AUTH_DOMAIN=your_auth_domain
VITE_PROJECT_ID=your_project_id
VITE_STORAGE_BUCKET=your_storage_bucket
VITE_MESSAGING_SENDER_ID=your_sender_id
VITE_APP_ID=your_app_id

# Step 1: Clone the Repository
git clone https://github.com/your-username/warm-paws.git

# Step 2: Navigate to Project Directory
cd warm-paws

# Step 3: Install Dependencies
npm install

# Step 4: Start Development Server
npm run dev
