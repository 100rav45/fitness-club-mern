import MemberSidebar from "../components/MemberSidebar";
import "../styles/member.css";

export default function MemberDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="member-layout">
      <MemberSidebar />

      <div className="member-content">
        <h1>Welcome, {user?.name} 👋</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Membership</h3>
            <p>{user?.membershipPlan || "Not Assigned"}</p>
          </div>

          <div className="stat-card">
            <h3>Plan Expiry</h3>
            <p>
              {user?.planExpiry
                ? new Date(user.planExpiry).toDateString()
                : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
