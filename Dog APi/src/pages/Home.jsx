import React, { useEffect, useState } from "react";
import { getRandomImage } from "../services/api";

export default function Home() {
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchRandom() {
    setLoading(true);
    setError(null);
    try {
      const data = await getRandomImage();
      setImg(data.message);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchRandom(); }, []);

  return (
    <div>
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
        <h2>Foto aleatoria</h2>
        <button className='btn-2' onClick={fetchRandom}>Otra</button>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p style={{color:'red'}}>Error: {error}</p>}
      {img && (
        <div className="card">
          <img src={img} alt="dog" className="img" />
          <p style={{marginTop:8}}>Fuente: dog.ceo</p>
        </div>
      )}
    </div>
  );
}
