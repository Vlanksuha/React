import { useState } from "react";

function ListaTareas() {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);

  const manejarCambio = (e) => {
    setTarea(e.target.value);
  };

  const agregarTarea = () => {
    if (tarea.trim() === "") return;
    setLista([...lista, tarea]);
    setTarea("");
  };

  const eliminarTarea = (indexAEliminar) => {
    const nuevaLista = lista.filter((_, index) => index !== indexAEliminar);
    setLista(nuevaLista);
  };

  return (
    <div>
      <h2>Lista de tareas</h2>

      <input
        type="text"
        value={tarea}
        onChange={manejarCambio}
        placeholder="Nueva tarea..."
      />

      <button onClick={agregarTarea}>Agregar</button>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => eliminarTarea(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;