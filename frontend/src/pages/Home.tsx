import React from "react";
import { useNavigate } from "react-router-dom";
import { FaMobileAlt, FaUsers, FaFileInvoice, FaCogs } from "react-icons/fa";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const modules = [
    {
      name: "Celulares",
      description: "Administra el catálogo completo de dispositivos.",
      icon: <FaMobileAlt className="text-blue-500 text-4xl mb-3" />,
      path:"/celulares",
    },
    {
      name: "Usuarios",
      description: "Gestiona los usuarios del sistema y sus roles.",
      icon: <FaUsers className="text-green-500 text-4xl mb-3" />,
      path: "/usuarios",
    },
    {
      name: "Facturas",
      description: "Consulta y genera facturas fácilmente.",
      icon: <FaFileInvoice className="text-yellow-500 text-4xl mb-3" />,
      path: "/facturas",
    },
    {
      name: "Configuraciones",
      description: "Personaliza la aplicación y ajusta parámetros.",
      icon: <FaCogs className="text-purple-500 text-4xl mb-3" />,
      path: "/configuracion",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Bienvenido a la pagina Cachaya 📱
        </h1>
        <p className="text-gray-600">
          Selecciona un módulo para comenzar a gestionar la información.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        {modules.map((mod) => (
          <div
            key={mod.name}
            onClick={() => navigate(mod.path)}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer flex flex-col items-center"
          >
            {mod.icon}
            <h2 className="text-xl font-semibold mb-2">{mod.name}</h2>
            <p className="text-gray-500 text-sm text-center">
              {mod.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
