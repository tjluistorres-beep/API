import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRandomByBreed, getImagesByBreed } from "../services/api";

export default function BreedDetail() {
  const { breedName } = useParams();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getRandomByBreed(breedName);
        setImages(data.message || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [breedName]);

  async function loadAll() {
    setLoading(true);
    setError(null);
    try {
      const data = await getImagesByBreed(breedName);
      setImages(data.message.slice(0,30));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 style={{textTransform:'capitalize'}}>{breedName}</h2>
      <div style={{display:'flex', gap:12, marginBottom:12}}>
        <button className="btn-pri" onClick={() => window.location.reload()}>Recargar aleatorias</button>
        <button className="btn-pri" onClick={loadAll}>Ver todas (hasta 30)</button>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p style={{color:'red'}}>Error: {error}</p>}

      <div className="grid" style={{marginTop:12}}>
        {images.map((src, i) => (
          <div key={i} className="card">
            <img src={src} alt={`dog-${i}`} className="img" />
          </div>
        ))}
      </div>
    </div>
  );
}
