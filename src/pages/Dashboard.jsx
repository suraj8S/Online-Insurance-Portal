import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardCards from "../components/DashboardCards";
import RecentActivity from "../components/RecentActivity";
import QuickActions from "../components/QuickActions";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (

    <div className="d-flex">

      <Sidebar />

      <div
        className="flex-grow-1 p-4"
        style={{
          background: "#eef2f7",
          minHeight: "100vh",
        }}
      >

        <Topbar />

        <DashboardCards />

        <div className="row">

          <div className="col-md-8">
            <RecentActivity />
          </div>

          <div className="col-md-4">
            <QuickActions />
          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;