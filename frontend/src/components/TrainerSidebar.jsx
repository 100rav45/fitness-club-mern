import { useNavigate } from "react-router-dom";

export default function TrainerSidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/"); // redirect to Home
  };

  return (
    <aside className="trainer-sidebar">
      <div className="sidebar-header">
        <h2>Trainer Panel</h2>
      </div>

      <button
        className={activeTab === "dashboard" ? "active" : ""}
        onClick={() => setActiveTab("dashboard")}
      >
        🧑‍🏫 Dashboard
      </button>

      <button
        className={activeTab === "members" ? "active" : ""}
        onClick={() => setActiveTab("members")}
      >
        👥 Assigned Members
      </button>

      <button className="logout-btn" onClick={logout}>
        🚪 Logout
      </button>
    </aside>
  );
}
