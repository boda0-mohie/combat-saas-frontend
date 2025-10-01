// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <h1 className="text-3xl font-bold mb-4">
        Welcome, {user?.name || "User"} 👋
      </h1>
      <p className="mb-2">Email: {user?.email}</p>
      <p className="mb-2">Role: {user?.role}</p>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
