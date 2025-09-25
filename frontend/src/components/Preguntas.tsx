import { useState } from "react";
import { createPregunta } from "../api";

interface Props {
  token: string;
}

export default function Preguntas({ token }: Props) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [celularId, setCelularId] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = await createPregunta(token, titulo, descripcion, celularId);
    console.log("Pregunta creada:", data);
    alert(data.error ? data.error : "Pregunta creada!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} />
      <input placeholder="Descripción" value={descripcion} onChange={e => setDescripcion(e.target.value)} />
      <input type="number" placeholder="ID Celular" value={celularId} onChange={e => setCelularId(Number(e.target.value))} />
      <button type="submit">Crear Pregunta</button>
    </form>
  );
}
