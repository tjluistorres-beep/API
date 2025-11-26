import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Breeds from "./pages/Breeds";
import BreedDetail from "./pages/BreedDetail";

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Dog Gallery 🐶</h1>
        <nav>
          <Link to="/">Home</Link> {" | "} <Link to="/breeds">Breeds</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/breeds" element={<Breeds />} />
        <Route path="/breeds/:breedName" element={<BreedDetail />} />
      </Routes>
    </div>
  );
}
