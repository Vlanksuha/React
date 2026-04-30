import { useState } from "react";

function BotonMensajeInvisible() {
  const [visible, setVisible] = useState(false);

  const alternar = () => {
    setVisible(!visible);
  };

  return (
    <div>
      <button onClick={alternar}>
        {visible ? "Ocultar" : "Mostrar"} mensaje
      </button>

      {visible && <p>Hola Javier!</p>}
    </div>
  );
}

export default BotonMensajeInvisible;