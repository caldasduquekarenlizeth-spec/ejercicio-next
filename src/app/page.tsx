"use client";

import { useState } from "react";

export default function Inicio() {

  // Estado para guardar la tarea que se está escribiendo
  const [tarea, setTarea] = useState("");

  // Lista inicial de tareas
  const [tareas, setTareas] = useState([
    "Estudiar Next.js",
    "Realizar el ejercicio",
    "Practicar programación",
  ]);

  function agregarTarea() {

    // Verificar que la tarea no esté vacía
    if (tarea.trim() !== "") {

      // Agregar la nueva tarea a la lista
      setTareas([...tareas, tarea]);

      // Limpiar el input después de agregar
      setTarea("");
    }
  }

  return (
    <main>
      <h1>Mis tareas</h1>

      <div className="formulario">
        <input
          type="text"
          placeholder="Escribe una tarea"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
        />

        <button onClick={agregarTarea}>
          Agregar
        </button>
      </div>

      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
      </ul>
    </main>
  );
}