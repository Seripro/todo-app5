import { Navigate, Outlet } from "react-router-dom";
import { authClient } from "../lib/auth-client";

export const GuestRoute = () => {
  const { data: session, isPending, error } = authClient.useSession();
  if (isPending) return <p>Loading...</p>;
  if (session) return <Navigate to="/home" replace />;
  if (error) return <p>認証に失敗しました</p>;
  return <Outlet />;
};
