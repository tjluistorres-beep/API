import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch(q.trim());
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: "8px" }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar libro..."
        style={{ flex: 1, padding: "8px" }}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
