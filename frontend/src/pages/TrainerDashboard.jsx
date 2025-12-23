import { useEffect, useState } from "react";
import axios from "axios";
import TrainerSidebar from "../components/TrainerSidebar";

export default function TrainerDashboard() {
  const token = localStorage.getItem("token");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetchAssignedMembers();
  }, []);

  const fetchAssignedMembers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/trainer/members",
        { headers: { Authorization: token } }
      );
      setMembers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <TrainerSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* MAIN CONTENT */}
      <div className="admin-content">
        {/* 🔑 CONTAINER FIX */}
        <div className="dashboard-container">

          {/* PAGE TITLE */}
          <h1 className="page-title">
            {activeTab === "dashboard"
              ? "Trainer Dashboard"
              : "Assigned Members"}
          </h1>

          {/* DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Assigned Members</h3>
                <p>{members.length}</p>
              </div>

              <div className="stat-card">
                <h3>Active Plans</h3>
                <p>
                  {members.filter(m => m.membershipPlan).length}
                </p>
              </div>

              <div className="stat-card">
                <h3>Today</h3>
                <p>Sessions</p>
              </div>
            </div>
          )}

          {/* ASSIGNED MEMBERS TABLE */}
          {activeTab === "members" && (
            <div className="admin-card">
              <h3>My Assigned Members</h3>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Plan</th>
                  </tr>
                </thead>

                <tbody>
                  {members.map((m) => (
                    <tr key={m._id}>
                      <td>{m.name}</td>
                      <td>{m.email}</td>
                      <td>{m.membershipPlan || "Not Assigned"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
