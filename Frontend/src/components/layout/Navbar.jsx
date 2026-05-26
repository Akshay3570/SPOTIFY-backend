import { Link, NavLink, useNavigate } from "react-router-dom";
import { Disc3, LogOut, Menu, Upload } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isArtist, logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/">
          <Disc3 size={28} />
          <span>SoundShelf</span>
        </Link>

        <button
          className="icon-button mobile-menu"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <Menu size={22} />
        </button>

        <nav className={`nav-links ${open ? "is-open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>
            Browse
          </NavLink>
          {isArtist && (
            <>
              <NavLink to="/artist/upload" onClick={() => setOpen(false)}>
                Upload
              </NavLink>
              <NavLink to="/artist/albums/new" onClick={() => setOpen(false)}>
                New Album
              </NavLink>
            </>
          )}
          <div className="nav-actions">
            {isAuthenticated ? (
              <>
                <span className="user-pill">{user?.username || user?.email}</span>
                {isArtist && (
                  <Link className="button button-primary compact" to="/artist/upload">
                    <Upload size={16} />
                    Upload
                  </Link>
                )}
                <button className="button button-ghost compact" type="button" onClick={handleLogout}>
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="button button-ghost compact" to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link className="button button-primary compact" to="/register" onClick={() => setOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
