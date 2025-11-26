import React, { useEffect, useState } from "react";
import { getAllBreeds } from "../services/api";
import { Link } from "react-router-dom";

export default function Breeds() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getAllBreeds();
        const list = Object.keys(data.message);
        setBreeds(list);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p style={{color:'red'}}>Error: {error}</p>;

  return (
    <div>
      <h2>Listado de razas</h2>
      <div className="grid" style={{marginTop:12}}>
        {breeds.map(b => (
          <div key={b} className="card">
            <h3 style={{textTransform:'capitalize'}}>{b}</h3>
            <Link to={`/breeds/${b}`} className="btn-1" style={{display:'inline-block', marginTop:8}}>Ver imágenes</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
