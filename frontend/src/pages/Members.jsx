import { useEffect, useState } from "react";
import axios from "axios";

export default function Members() {
  const token = localStorage.getItem("token");

  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* ===================== FETCH MEMBERS ===================== */
  const fetchMembers = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/admin/members",
      { headers: { Authorization: token } }
    );
    setMembers(res.data);
  };

  /* ===================== FETCH PLANS ===================== */
  const fetchPlans = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/plans",
      { headers: { Authorization: token } }
    );
    setPlans(res.data);
  };

  /* ===================== FETCH TRAINERS ===================== */
  const fetchTrainers = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/admin/trainers",
      { headers: { Authorization: token } }
    );
    setTrainers(res.data);
  };

  useEffect(() => {
    fetchMembers();
    fetchPlans();
    fetchTrainers();
  }, []);

  /* ===================== ADD MEMBER ===================== */
  const addMember = async () => {
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/admin/members",
      { name, email, password },
      { headers: { Authorization: token } }
    );

    setName("");
    setEmail("");
    setPassword("");
    fetchMembers();
  };

  /* ===================== DELETE MEMBER ===================== */
  const deleteMember = async (id) => {
    if (!window.confirm("Delete this member?")) return;

    await axios.delete(
      `http://localhost:5000/api/admin/members/${id}`,
      { headers: { Authorization: token } }
    );

    fetchMembers();
  };

  /* ===================== ASSIGN PLAN ===================== */
  const assignPlan = async (memberId, planName) => {
    if (!planName) return;

    const plan = plans.find((p) => p.name === planName);
    if (!plan) return;

    await axios.put(
      `http://localhost:5000/api/admin/members/${memberId}/assign-plan`,
      {
        planName: plan.name,
        durationMonths: parseInt(plan.duration)
      },
      { headers: { Authorization: token } }
    );

    fetchMembers();
  };

  /* ===================== ASSIGN TRAINER ===================== */
  const assignTrainer = async (memberId, trainerId) => {
    if (!trainerId) return;

    await axios.put(
      "http://localhost:5000/api/admin/assign-trainer",
      { memberId, trainerId },
      { headers: { Authorization: token } }
    );

    fetchMembers();
  };

  /* ===================== UI ===================== */
  return (
    <div className="admin-content full-width">

      {/* ================= ADD MEMBER ================= */}
      <div className="admin-card">
        <h3>Add Member</h3>

        <div className="form-grid">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary" onClick={addMember}>
            Add Member
          </button>
        </div>
      </div>

      {/* ================= MEMBERS TABLE ================= */}
      <div className="admin-card">
        <h3>All Members</h3>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Plan</th>
              <th>Assign Plan</th>
              <th>Trainer</th>
              <th>Assign Trainer</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m) => (
              <tr key={m._id}>
                <td>{m.name}</td>
                <td>{m.email}</td>

                <td>{m.membershipPlan || "Not Assigned"}</td>

                <td>
                  <select
                    onChange={(e) =>
                      assignPlan(m._id, e.target.value)
                    }
                  >
                    <option value="">Select</option>
                    {plans.map((p) => (
                      <option key={p._id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </td>

                <td>{m.assignedTrainer?.name || "Not Assigned"}</td>

                <td>
                  <select
                    onChange={(e) =>
                      assignTrainer(m._id, e.target.value)
                    }
                  >
                    <option value="">Select</option>
                    {trainers.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <button
                    className="danger"
                    onClick={() => deleteMember(m._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
