import { useEffect, useState } from "react";
import { getPreguntasByCelular, createPregunta } from "../api";

interface CelularDetailProps {
  celular: any;
  token: string;
}

export default function CelularDetail({ celular, token }: CelularDetailProps) {
  const [preguntas, setPreguntas] = useState<any[]>([]);
  const [newPreguntaTitulo, setNewPreguntaTitulo] = useState("");
  const [newPreguntaDesc, setNewPreguntaDesc] = useState("");

  useEffect(() => {
    getPreguntasByCelular(celular.id).then((data) => {
      console.log("Preguntas obtenidas:", data);
      setPreguntas(data);
    }).catch((err) => console.error("Error al obtener preguntas:", err));
  }, [celular.id]);

  const handleCreatePregunta = async () => {
    try {
      await createPregunta(token, newPreguntaTitulo, newPreguntaDesc, celular.id);
      setNewPreguntaTitulo("");
      setNewPreguntaDesc("");
      getPreguntasByCelular(celular.id).then(setPreguntas);
    } catch (err) {
      console.error("Error al crear pregunta:", err);
    }
  };

  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{celular.marca} {celular.modelo}</h3>
      <p className="text-gray-600">RAM: {celular.ram} | Almacenamiento: {celular.almacenamiento} | Batería: {celular.bateria}</p>
      <p className="text-gray-600">Otros: {celular.otros || "N/A"}</p>
      <h4 className="text-lg font-semibold mt-4">Preguntas y Respuestas</h4>
      {preguntas.length === 0 ? (
        <p>No hay preguntas para este celular.</p>
      ) : (
        preguntas.map((p) => (
          <div key={p.id} className="mt-4 border-b pb-4">
            <strong className="text-blue-600">{p.titulo} ({p.usuario.nombre})</strong>
            <p>{p.descripcion}</p>
            <ul className="ml-4 list-disc">
              {p.respuestas.map((r: any) => (
                <li key={r.id} className="text-gray-600">{r.respuesta} ({r.usuario.nombre})</li>
              ))}
            </ul>
          </div>
        ))
      )}
      <h4 className="text-lg font-semibold mt-6">Hacer una Pregunta</h4>
      <div className="flex flex-col gap-2 mt-2">
        <input
          placeholder="Título de la pregunta"
          value={newPreguntaTitulo}
          onChange={(e) => setNewPreguntaTitulo(e.target.value)}
          className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Descripción"
          value={newPreguntaDesc}
          onChange={(e) => setNewPreguntaDesc(e.target.value)}
          className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleCreatePregunta}
          className="p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Preguntar
        </button>
      </div>
    </div>
  );
}