import { useEffect, useState } from "react";
import axios from "axios";
import ModalCelular from "../components/ModalCelular";

export default function CelularesPage() {
  const [celulares, setCelulares] = useState<any[]>([]);
  const [nuevoCelular, setNuevoCelular] = useState({
    marca: "",
    modelo: "",
    ram: "",
    almacenamiento: "",
    bateria: "",
    otros: "",
  });
  const [editando, setEditando] = useState<number | null>(null);
  const [modalAbierto, setModalAbierto] = useState(false);

  const obtenerCelulares = async () => {
    try {
      const res = await axios.get("http://localhost:3000/celulares");
      setCelulares(res.data);
    } catch (error) {
      console.error("Error al obtener celulares:", error);
    }
  };

  useEffect(() => {
    obtenerCelulares();
  }, []);

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editando) {
        await axios.put(`http://localhost:3000/celulares/${editando}`, nuevoCelular);
      } else {
        await axios.post("http://localhost:3000/celulares", nuevoCelular);
      }
      setNuevoCelular({ marca: "", modelo: "", ram: "", almacenamiento: "", bateria: "", otros: "" });
      setEditando(null);
      setModalAbierto(false);
      obtenerCelulares();
    } catch (error) {
      console.error("Error al guardar celular:", error);
    }
  };

  const eliminarCelular = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este celular?")) return;
    try {
      await axios.delete(`http://localhost:3000/celulares/${id}`);
      obtenerCelulares();
    } catch (error) {
      console.error("Error al eliminar celular:", error);
    }
  };

  const editarCelular = (celular: any) => {
    setNuevoCelular({
      marca: celular.marca,
      modelo: celular.modelo,
      ram: celular.ram || "",
      almacenamiento: celular.almacenamiento || "",
      bateria: celular.bateria || "",
      otros: celular.otros || "",
    });
    setEditando(celular.id);
    setModalAbierto(true);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">📱 Gestión de Celulares</h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setModalAbierto(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          ➕ Nuevo Celular
        </button>
      </div>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-blue-100 text-blue-800">
              <th className="p-2 border">Marca</th>
              <th className="p-2 border">Modelo</th>
              <th className="p-2 border">RAM</th>
              <th className="p-2 border">Almacenamiento</th>
              <th className="p-2 border">Batería</th>
              <th className="p-2 border">Otros</th>
              <th className="p-2 border">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {celulares.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center p-4 text-gray-500">
                  No hay celulares registrados.
                </td>
              </tr>
            ) : (
              celulares.map((celular) => (
                <tr key={celular.id} className="hover:bg-gray-100">
                  <td className="p-2 border">{celular.marca}</td>
                  <td className="p-2 border">{celular.modelo}</td>
                  <td className="p-2 border">{celular.ram || "-"}</td>
                  <td className="p-2 border">{celular.almacenamiento || "-"}</td>
                  <td className="p-2 border">{celular.bateria || "-"}</td>
                  <td className="p-2 border">{celular.otros || "-"}</td>
                  <td className="p-2 border text-center space-x-2">
                    <button
                      onClick={() => editarCelular(celular)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => eliminarCelular(celular.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <ModalCelular
        isOpen={modalAbierto}
        onClose={() => {
          setModalAbierto(false);
          setEditando(null);
        }}
        onSubmit={manejarEnvio}
        celular={nuevoCelular}
        setCelular={setNuevoCelular}
        editando={!!editando}
      />
    </div>
  );
}
