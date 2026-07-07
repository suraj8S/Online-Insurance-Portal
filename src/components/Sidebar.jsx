import {
  FaHome,
  FaFileAlt,
  FaMoneyCheckAlt,
  FaClipboardList,
  FaUser,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "250px",
        background: "#0d6efd",
        color: "white",
        minHeight: "100vh",
      }}
    >

      <h3 className="text-center py-4">
        Insurance Portal
      </h3>

      <ul className="list-unstyled">

        <Link to="/" className="text-white text-decoration-none">
          <li className="p-3">
            <FaHome className="me-2" />
            Home
          </li>
        </Link>

        <Link to="/dashboard" className="text-white text-decoration-none">
          <li className="p-3">
            <FaHome className="me-2" />
            Dashboard
          </li>
        </Link>

        <Link to="/policies" className="text-white text-decoration-none">
          <li className="p-3">
            <FaFileAlt className="me-2" />
            My Policies
          </li>
        </Link>

        <Link to="/payments" className="text-white text-decoration-none">
          <li className="p-3">
            <FaMoneyCheckAlt className="me-2" />
            Payments
          </li>
        </Link>

        <Link to="/claims" className="text-white text-decoration-none">
          <li className="p-3">
            <FaClipboardList className="me-2" />
            Claims
          </li>
        </Link>

        <Link to="/profile" className="text-white text-decoration-none">
          <li className="p-3">
            <FaUser className="me-2" />
            Profile
          </li>
        </Link>

        <Link to="/settings" className="text-white text-decoration-none">
          <li className="p-3">
            <FaCog className="me-2" />
            Settings
          </li>
        </Link>

        <li
          className="p-3"
          style={{ cursor: "pointer" }}
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;