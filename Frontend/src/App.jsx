import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import ProtectedRoute from "./components/routes/ProtectedRoute.jsx";
import ArtistRoute from "./components/routes/ArtistRoute.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AlbumDetails from "./pages/AlbumDetails.jsx";
import UploadMusic from "./pages/UploadMusic.jsx";
import CreateAlbum from "./pages/CreateAlbum.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/albums/:albumId" element={<AlbumDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<ArtistRoute />}>
            <Route path="/artist/upload" element={<UploadMusic />} />
            <Route path="/artist/albums/new" element={<CreateAlbum />} />
          </Route>
        </Route>
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
