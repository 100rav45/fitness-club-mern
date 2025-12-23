import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaHome,
  FaUser,
  FaDumbbell,
  FaUserShield,
  FaSignOutAlt
} from "react-icons/fa";

export default function MemberSidebar({ activeTab, setActiveTab }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside className={`member-sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* ================= HEADER ================= */}
      <div className="sidebar-header">
        {!collapsed && <h2 className="sidebar-title">Member Panel</h2>}
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(prev => !prev)}
        >
          <FaBars />
        </button>
      </div>

      {/* ================= MENU ================= */}
      <ul className="sidebar-menu">
        <li
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          <FaHome />
          {!collapsed && <span>Dashboard</span>}
        </li>

        <li
          className={activeTab === "profile" ? "active" : ""}
          onClick={() => setActiveTab("profile")}
        >
          <FaUser />
          {!collapsed && <span>My Profile</span>}
        </li>

        <li
          className={activeTab === "trainers" ? "active" : ""}
          onClick={() => setActiveTab("trainers")}
        >
          <FaDumbbell />
          {!collapsed && <span>Trainers</span>}
        </li>

        <li
          className={activeTab === "admins" ? "active" : ""}
          onClick={() => setActiveTab("admins")}
        >
          <FaUserShield />
          {!collapsed && <span>Admins</span>}
        </li>
      </ul>

      {/* ================= LOGOUT ================= */}
      <div className="sidebar-footer" onClick={logout}>
        <FaSignOutAlt />
        {!collapsed && <span>Logout</span>}
      </div>
    </aside>
  );
}
