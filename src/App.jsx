import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CoachDashboard from "./pages/CoachDashboard";
import AthleteDashboard from "./pages/AthleteDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const role = localStorage.getItem("role"); // متخزنة بعد التسجيل أو اللوج إن
  const isLoggedIn = localStorage.getItem("token"); // مثال
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            isLoggedIn ? (
              role === "coach" ? <CoachDashboard /> : <AthleteDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
