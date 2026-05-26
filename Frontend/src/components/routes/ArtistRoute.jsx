import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function ArtistRoute() {
  const { isArtist } = useAuth();

  if (!isArtist) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
