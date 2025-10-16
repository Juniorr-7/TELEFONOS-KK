import React from "react";

interface ModalCelularProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  celular: {
    marca: string;
    modelo: string;
    ram: string;
    almacenamiento: string;
    bateria: string;
    otros: string;
  };
  setCelular: React.Dispatch<
    React.SetStateAction<{
      marca: string;
      modelo: string;
      ram: string;
      almacenamiento: string;
      bateria: string;
      otros: string;
    }>
  >;
  editando: boolean;
}

const ModalCelular: React.FC<ModalCelularProps> = ({
  isOpen,
  onClose,
  onSubmit,
  celular,
  setCelular,
  editando,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-blue-600 text-center">
          {editando ? "✏️ Editar Celular" : "➕ Nuevo Celular"}
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Marca"
            className="w-full border p-2 rounded"
            value={celular.marca}
            onChange={(e) => setCelular({ ...celular, marca: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Modelo"
            className="w-full border p-2 rounded"
            value={celular.modelo}
            onChange={(e) => setCelular({ ...celular, modelo: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="RAM"
            className="w-full border p-2 rounded"
            value={celular.ram}
            onChange={(e) => setCelular({ ...celular, ram: e.target.value })}
          />
          <input
            type="text"
            placeholder="Almacenamiento"
            className="w-full border p-2 rounded"
            value={celular.almacenamiento}
            onChange={(e) =>
              setCelular({ ...celular, almacenamiento: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Batería"
            className="w-full border p-2 rounded"
            value={celular.bateria}
            onChange={(e) => setCelular({ ...celular, bateria: e.target.value })}
          />
          <input
            type="text"
            placeholder="Otros"
            className="w-full border p-2 rounded"
            value={celular.otros}
            onChange={(e) => setCelular({ ...celular, otros: e.target.value })}
          />

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {editando ? "💾 Guardar" : "➕ Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalCelular;
