import { FaBell, FaUserCircle, FaSignOutAlt, FaHome } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Topbar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const username = localStorage.getItem("user") || "User";

  return (
    <div className="d-flex justify-content-between align-items-center bg-white shadow-sm p-3 rounded">

      <div>
        <h3 className="fw-bold mb-0">Dashboard</h3>
      </div>

      <div className="d-flex align-items-center">

        <Link to="/" className="btn btn-outline-primary me-3">
          <FaHome className="me-2" />
          Home
        </Link>

        <FaBell
          size={22}
          className="me-4 text-primary"
          style={{ cursor: "pointer" }}
        />

        <div className="d-flex align-items-center me-4">

          <FaUserCircle size={35} className="text-primary me-2" />

          <span className="fw-semibold">
            {username}
          </span>

        </div>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Topbar;