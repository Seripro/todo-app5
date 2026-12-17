import { Navigate, Outlet } from "react-router-dom";
import { authClient } from "../lib/auth-client";

export const ProtectedRoute = () => {
  const { data: session, isPending, error } = authClient.useSession();
  if (isPending) return <p>Loading...</p>;
  if (error) return <p>認証に失敗しました</p>;
  if (!session) return <Navigate to="/login" replace />;
  return <Outlet />;
};
