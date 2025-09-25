import { Link } from "react-router-dom";
import Register from "../components/Register";

export default function RegisterPage() {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Registro</h2>
      <Register />
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
    </div>
  );
}