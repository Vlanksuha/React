import { useState } from "react";

function capturadorTexto() {
  const [texto, setTexto] = useState("");

  const manejarCambio = (e) => {
    setTexto(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        value={texto}
        onChange={manejarCambio}
        placeholder="Escribí algo..."
      />
      <p>Texto en tiempo real: {texto}</p>
    </div>
  );
}

export default capturadorTexto;