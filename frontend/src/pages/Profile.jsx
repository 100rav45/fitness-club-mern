import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/users/me", {
        headers: { Authorization: token }
      })
      .then(res => setUser(res.data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard-main">
      <h2>My Profile</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Membership:</b> {user.membershipPlan || "None"}</p>
      <p>
        <b>Plan Expiry:</b>{" "}
        {user.planExpiry
          ? new Date(user.planExpiry).toDateString()
          : "N/A"}
      </p>
    </div>
  );
}
