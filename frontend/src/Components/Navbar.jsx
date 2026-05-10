import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">WorkshopHub</Link>

        <div className="collapse navbar-collapse">
          <div className="navbar-nav ms-auto">

            <Link className="nav-link text-white" to="/">Home</Link>

            {isLoggedIn && (
              <>
                <Link className="nav-link text-white" to="/dashboard">
                  Dashboard
                </Link>
                {user?.isAdmin && (
                  <Link className="nav-link text-white" to="/admin">
                    Admin
                  </Link>
                )}
              </>
            )}

            {!isLoggedIn ? (
              <>
                <Link className="nav-link text-white" to="/login">
                  Login
                </Link>
                <Link className="nav-link text-white" to="/register">
                  Register
                </Link>
              </>
            ) : (
              <button
                className="btn btn-light ms-3"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}
