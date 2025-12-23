import { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import Members from "./Members";
import Trainers from "./Trainers";
import Plans from "./Plans";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("members");
  const [showSidebar, setShowSidebar] = useState(true);

  const getTitle = () => {
    if (activePage === "members") return "Members Management";
    if (activePage === "trainers") return "Trainers Management";
    if (activePage === "plans") return "Membership Plans";
  };

  return (
    <div className="admin-root">
      {/* SIDEBAR */}
      {showSidebar && (
        <AdminSidebar
          activePage={activePage}
          setActivePage={setActivePage}
          closeSidebar={() => setShowSidebar(false)}
        />
      )}

      {/* MAIN CONTENT */}
      <div className="admin-main">
        {!showSidebar && (
          <button
            className="open-sidebar-btn"
            onClick={() => setShowSidebar(true)}
          >
            ☰
          </button>
        )}

        <h1 className="page-title">{getTitle()}</h1>

        {activePage === "members" && <Members />}
        {activePage === "trainers" && <Trainers />}
        {activePage === "plans" && <Plans />}
      </div>
    </div>
  );
}
