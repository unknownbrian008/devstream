# 🚀 DevStream

A social platform for developers to showcase their projects, share demos, and discover what others are building.

---

## 🌍 Overview

DevStream is a full-stack web application where developers can:

* 📸 Upload and showcase their projects
* 🔗 Share GitHub repositories and live demos
* 📰 Browse a feed of developer projects
* 🔐 Create accounts and manage posts

---

## ✨ Features

* 🔐 Authentication (JWT-based login/register)
* 📝 Create and publish projects
* 🖼️ Image uploads via Cloudinary
* 📰 Project feed (latest first)
* ⚡ API with Express + MongoDB
* 🎨 Clean React frontend

---

## 🧱 Tech Stack

### Frontend

* React (Vite)
* React Router
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### Services

* Cloudinary (image hosting)
* Redis (caching - optional)
* Nodemailer (emails - optional)

---

## 📁 Project Structure

```
client/
  src/
    pages/
    components/
    api/

server/
  models/
  routes/
  controllers/
  middleware/
  config/
```

---

## ⚙️ Environment Variables

Create a `.env` file in the `server/` directory:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret

CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

REDIS_URL=your_redis_url

EMAIL_USER=your_email
EMAIL_PASS=your_password
```

---

## 🚀 Getting Started

### 1. Clone the repository

```
git clone https://github.com/unknownbrian008/devstream.git
cd devstream
```

---

### 2. Install dependencies

#### Client

```
cd client
npm install
```

#### Server

```
cd server
npm install
```

---

### 3. Run the app

#### Start backend

```
cd server
npm run dev
```

#### Start frontend

```
cd client
npm run dev
```

---

## 🔐 Authentication Flow

* User registers → account created
* User logs in → receives JWT token
* Token stored in localStorage
* Protected routes require authentication

---

## 📸 Image Upload Flow

1. User selects image
2. Image sent via FormData
3. Backend uploads to Cloudinary
4. URL saved in MongoDB
5. Displayed in project feed

---

## 🧠 Future Improvements

* ❤️ Like & comment system
* 👤 User profiles
* 🔎 Search & filters
* 🌙 Dark mode
* 🌍 Deployment (Vercel + Render)

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a pull request.

---

## 📄 License

MIT License

---

## 👨‍💻 Author

Built with passion by you 🚀

---

