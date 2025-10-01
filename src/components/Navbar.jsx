// src/components/Navbar.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center">
      <h1 className="text-white font-bold">Combat SaaS</h1>
      <div>
        {user ? (
          <>
            <span className="text-white mr-4">Hi, {user.name}</span>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded text-white"
            >
              Logout
            </button>
          </>
        ) : (
          <a
            href="/login"
            className="bg-blue-500 px-3 py-1 rounded text-white"
          >
            Login
          </a>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
