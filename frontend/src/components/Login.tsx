import { useState } from "react";
import { loginUser } from "../api";
import { Link, useNavigate } from "react-router-dom";

interface Props {
  setToken: (token: string) => void;
}

export default function Login({ setToken }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Por favor llena todos los campos");
      return;
    }
    try {
      const data = await loginUser(email, password);
      if (data.token) {
        setToken(data.token);
        setError("");
        navigate("/home", { replace: true });
      } else {
        setError(data.error || "Error al loguear");
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
      console.error("Error en login:", err);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Video de fondo */}
      <video
        autoPlay
        loop
        muted
        playsInline
  className="fixed top-0 left-0 w-screen h-screen object-cover z-0"
>
  <source src="/videos/junior.mp4" type="video/mp4" />
</video>


      {/* Capa oscura para mejor contraste */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Caja del login */}
      <div className="relative bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl p-8 w-full max-w-md border border-white/20">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6 drop-shadow-md">
          CRISTIAN JAVIER ROJAS MEDINA
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <p className="text-red-400 text-sm text-center bg-red-900/40 p-2 rounded-md">
              {error}
            </p>
          )}
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
          <button
            type="submit"
            className="p-3 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-lg font-semibold hover:opacity-90 transition transform hover:scale-105 shadow-lg"
          >
            Iniciar Sesión
          </button>
        </form>
        <p className="text-center text-sm mt-6 text-gray-200">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-pink-400 font-medium hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
