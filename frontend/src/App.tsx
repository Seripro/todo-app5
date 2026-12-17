import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { GuestRoute } from "./routes/GuestRoute";
import { SignUp } from "./pages/SignUp";
import { Login } from "./pages/Login";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Home />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
