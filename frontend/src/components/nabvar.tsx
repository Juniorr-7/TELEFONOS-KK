import { Link, useNavigate } from "react-router-dom";

interface Props {
  token: string;
  logout: () => void;
}

export default function Navbar({ token, logout }: Props) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/home" className="text-xl font-bold">Mi App de Celulares</Link>
        <div className="flex gap-4">
          {token ? (
            <>
              <Link to="/home" className="hover:underline">Home</Link>
              <button onClick={handleLogout} className="hover:underline">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="hover:underline">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}