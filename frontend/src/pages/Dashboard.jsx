import { useEffect, useState } from "react";
import axios from "axios";
import MemberSidebar from "../components/MemberSidebar";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [trainers, setTrainers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  /* ================= PROFILE ================= */
  const fetchProfile = async () => {
    const res = await axios.get("http://localhost:5000/api/users/me", {
      headers: { Authorization: token }
    });
    setUser(res.data);
    setEditName(res.data.name);
    setEditEmail(res.data.email);
  };

  /* ================= TRAINERS ================= */
  const fetchTrainers = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/role/trainer",
      { headers: { Authorization: token } }
    );
    setTrainers(res.data);
  };

  /* ================= ADMINS ================= */
  const fetchAdmins = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/role/admin",
      { headers: { Authorization: token } }
    );
    setAdmins(res.data);
  };

  useEffect(() => {
    fetchProfile();
    fetchTrainers();
    fetchAdmins();
  }, []);

  /* ================= UPDATE PROFILE ================= */
  const updateProfile = async () => {
    await axios.put(
      "http://localhost:5000/api/users/update",
      { name: editName, email: editEmail },
      { headers: { Authorization: token } }
    );
    alert("Profile updated ✅");
    fetchProfile();
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard-layout">
      <MemberSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="dashboard-content">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <>
            <h2>Welcome, {user.name} 👋</h2>

            <div className="stats">
              <div className="stat-card">
                <h3>Membership</h3>
                <p>{user.membershipPlan || "Not Assigned"}</p>
              </div>

              <div className="stat-card">
                <h3>Plan Expiry</h3>
                <p>
                  {user.planExpiry
                    ? new Date(user.planExpiry).toDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
          </>
        )}

        {/* PROFILE */}
        {activeTab === "profile" && (
          <div className="admin-card">
            <h3>Edit Profile</h3>
            <input value={editName} onChange={e => setEditName(e.target.value)} />
            <input value={editEmail} onChange={e => setEditEmail(e.target.value)} />
            <button className="primary" onClick={updateProfile}>
              Save Changes
            </button>
          </div>
        )}

        {/* TRAINERS */}
        {activeTab === "trainers" && (
          <div className="admin-card">
            <h3>Our Trainers</h3>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {trainers.map(t => (
                  <tr key={t._id}>
                    <td>{t.name}</td>
                    <td>{t.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ADMINS */}
        {activeTab === "admins" && (
          <div className="admin-card">
            <h3>Club Admins</h3>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {admins.map(a => (
                  <tr key={a._id}>
                    <td>{a.name}</td>
                    <td>{a.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
