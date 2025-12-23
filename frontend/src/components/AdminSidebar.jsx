import { useNavigate } from "react-router-dom";

export default function AdminSidebar({ activePage, setActivePage, closeSidebar }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h2>Admin Panel</h2>
        <button className="close-btn" onClick={closeSidebar}>✖</button>
      </div>

      <button
        className={activePage === "members" ? "active" : ""}
        onClick={() => setActivePage("members")}
      >
        👥 Members
      </button>

      <button
        className={activePage === "trainers" ? "active" : ""}
        onClick={() => setActivePage("trainers")}
      >
        🧑‍🏫 Trainers
      </button>

      <button
        className={activePage === "plans" ? "active" : ""}
        onClick={() => setActivePage("plans")}
      >
        💳 Plans
      </button>

      <button className="logout-btn" onClick={logout}>
        🚪 Logout
      </button>
    </aside>
  );
}
