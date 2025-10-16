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

        {/* Enlaces de navegación */}
        <div className="flex gap-4 items-center">
          {token ? (
            <>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
      
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
