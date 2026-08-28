"use client";

import { useState } from "react";

export default function Home() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <main>
      <h1>Achados e Perdidos</h1>

      <p>Encontre objetos perdidos dentro do campus.</p>

      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? "Esconder objeto" : "Ver objeto encontrado"}
      </button>

      {mostrar && (
        <div>
          <h2>Mochila encontrada</h2>
          <p>Local: Biblioteca</p>
          <p>Data: 17/08/2026</p>

          <button>Tenho interesse</button>
        </div>
      )}
    </main>
  );
}