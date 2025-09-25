import { useEffect, useState } from "react";
import { getCelulares } from "../api";
import CelularDetail from "./CelularDetail";

interface CelularesProps {
  token: string;
}

export default function Celulares({ token }: CelularesProps) {
  const [celulares, setCelulares] = useState<any[]>([]);
  const [selectedCelular, setSelectedCelular] = useState<any>(null);

  useEffect(() => {
    getCelulares()
      .then((data) => {
        console.log("Celulares obtenidos:", data);
        setCelulares(data);
      })
      .catch((err) => console.error("Error al obtener celulares:", err));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📱 Lista de Celulares</h2>
      {celulares.length === 0 ? (
        <p className="text-gray-500">No hay celulares disponibles.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {celulares.map((c) => (
            <div
              key={c.id}
              onClick={() => setSelectedCelular(c)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 cursor-pointer border border-gray-100 hover:border-indigo-400"
            >
              {/* Imagen genérica si no tienes en BD */}
              <div className="h-40 w-full flex items-center justify-center bg-gray-50 rounded-xl mb-4">
                <span className="text-5xl">📱</span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {c.marca} {c.modelo}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                RAM: <span className="font-medium">{c.ram}</span> | 
                Almacenamiento: <span className="font-medium">{c.almacenamiento}</span>
              </p>
              <p className="text-xs text-gray-400 mt-2">Haz clic para ver más detalles</p>
            </div>
          ))}
        </div>
      )}

      {selectedCelular && (
        <div className="mt-8">
          <CelularDetail celular={selectedCelular} token={token} />
        </div>
      )}
    </div>
  );
}
