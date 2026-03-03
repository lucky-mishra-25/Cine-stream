# 🎯 CineStream – Project Prompt

## 📌 Project Overview

Build a modern movie browsing web application using **React + Vite** that integrates with the **TMDB (The Movie Database) API**.

The application should allow users to search for movies, browse popular titles, and load more content dynamically.

---

## 🚀 Core Requirements

### 1️⃣ Movie Search

* Create a search input field
* Fetch movie results from TMDB `/search/movie`
* Implement **debounced search (500ms delay)**
* Display results in a responsive grid layout

---

### 2️⃣ Popular Movies

* On initial load, fetch movies from `/movie/popular`
* Display movie cards with:

  * Poster image
  * Movie title
  * Release year
  * Rating (optional)

---

### 3️⃣ Infinite Scroll

* Implement infinite scrolling using:

  * Intersection Observer API
* Automatically load more movies when user scrolls to bottom
* Maintain page state properly

---

### 4️⃣ API Integration

* Use **Axios** for API requests

* Store TMDB API key in a `.env` file

* Use Vite environment variables:

  ```env
  VITE_TMDB_API_KEY=your_api_key_here
  ```

* Handle API errors properly (including 401 authentication errors)

---

### 5️⃣ Component Structure

Recommended structure:

```bash
src/
│
├── components/
│   ├── SearchBar.jsx
│   ├── MovieCard.jsx
│   └── MovieGrid.jsx
│
├── hooks/
│   ├── useMovies.js
│   ├── useDebounce.js
│   └── useInfiniteScroll.js
│
├── services/
│   └── tmdb.js
│
└── pages/
    └── Home.jsx
```

---

## 🧠 Technical Concepts to Practice

* React Hooks
* Custom Hooks
* Debouncing
* Infinite Scrolling
* Environment Variables in Vite
* API Authentication
* Axios configuration
* Error handling
* Clean component architecture

---

## 🎨 UI Requirements

* Dark theme
* Responsive layout (mobile + desktop)
* Clean and modern design
* Loading indicator while fetching data

---

## ⭐ Bonus Features (Optional)

* Add to Favorites (localStorage)
* Movie Details Page
* Genre filtering
* Loading skeleton UI
* Deploy to Vercel

---

## 🏁 Expected Outcome

A fully functional movie search web app that:

* Fetches real movie data from TMDB
* Supports real-time search
* Handles pagination automatically
* Uses clean, reusable React architecture
* Properly manages API keys and environment variables

---

## 📌 Goal

Demonstrate understanding of:

* Frontend API integration
* React application architecture
* Performance optimization (debounce)
* Scalable UI design
