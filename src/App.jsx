import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Home from "./Pages/home";
import Favorites from "./Pages/favorites";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/">CineStream</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;