import React from "react";

function coverUrl(doc, size = "M") {
  const isbn = doc.isbn && doc.isbn[0];
  if (isbn) return `https://covers.openlibrary.org/b/ISBN/${isbn}-${size}.jpg`;
  if (doc.cover_edition_key) return `https://covers.openlibrary.org/b/olid/${doc.cover_edition_key}-${size}.jpg`;
  if (doc.cover_i) return `https://covers.openlibrary.org/b/id/${doc.cover_i}-${size}.jpg`;
  return null;
}

export default function BookList({ books }) {
  if (!books || books.length === 0) return <p>No hay resultados.</p>;

  return (
    <div style={{ display: "grid", gap: "12px" }}>
      {books.map((b) => (
        <div key={b.key} style={{ border: "1px solid #ccc", padding: "10px", display: "flex", gap: "12px" }}>
          <img
            src={coverUrl(b) || "https://via.placeholder.com/128x190?text=No+cover"}
            alt={b.title}
            style={{ width: 80, height: 120, objectFit: "cover" }}
            onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/128x190?text=No+cover")}
          />
          <div>
            <h3>{b.title}</h3>
            <p>{b.author_name ? b.author_name.join(", ") : "Autor desconocido"}</p>
            <p>Año: {b.first_publish_year || "—"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
