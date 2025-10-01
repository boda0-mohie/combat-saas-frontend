import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Welcome to Combat SaaS</h1>
      <p className="mb-6 text-gray-600">Please login or register to continue</p>
      <div className="flex gap-4">
        <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Login
        </Link>
        <Link to="/register" className="px-4 py-2 bg-green-600 text-white rounded-lg">
          Register
        </Link>
      </div>
    </div>
  );
}
