# 🎬 CineStream

CineStream is a modern movie search web application built with **React + Vite** that allows users to:

* 🔎 Search movies in real-time
* 🔥 Browse popular movies
* ♾️ Infinite scroll results
* ⚡ Debounced search input
* 🎨 Clean dark UI

Powered by **The Movie Database (TMDB) API**.

---

## 🚀 Live Demo

*(Add your deployed link here once deployed)*

---

## 🛠️ Tech Stack

* ⚛️ React
* ⚡ Vite
* 🌐 Axios
* 🎬 TMDB API
* 🎨 CSS

---

## 📦 Features

### 🔎 Movie Search

* Debounced search (500ms delay)
* Real-time results from TMDB

### 🔥 Popular Movies

* Loads trending/popular movies on homepage

### ♾️ Infinite Scroll

* Automatically loads more movies when scrolling

### 📱 Responsive Design

* Works on mobile and desktop

---

## 🔐 Environment Setup

This project uses environment variables for the TMDB API key.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/cine-stream.git
cd cine-stream
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create a `.env` file in the root directory

```env
VITE_TMDB_API_KEY=your_tmdb_v3_api_key_here
```

⚠️ Do NOT add quotes
⚠️ Do NOT commit `.env` to GitHub

### 4️⃣ Start the development server

```bash
npm run dev
```

---

## 🌐 TMDB API

This app uses:

* `/movie/popular`
* `/search/movie`

You need a free API key from:

👉 https://www.themoviedb.org/settings/api

---

## 📁 Project Structure

```
cine-stream/
│
├── src/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── pages/
│   └── App.jsx
│
├── .env
├── package.json
└── vite.config.js
```

---

## 🚀 Future Improvements

* ⭐ Add to Favorites (localStorage)
* 🎬 Movie Details Page
* 🎭 Genre Filtering
* 🌙 Dark/Light Mode Toggle
* 🚀 Deployment to Vercel
* 🔐 Backend proxy for API security

---

## 🧠 What I Learned

* Environment variable handling in Vite
* Debouncing search input
* Infinite scroll using Intersection Observer
* Handling API authentication (401 errors)
* React hooks architecture

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙌 Acknowledgements

* TMDB for providing the movie API
* React & Vite community

---

⭐ If you like this project, consider giving it a star!
