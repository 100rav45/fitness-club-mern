import { useEffect, useState } from "react";
import axios from "axios";

export default function Plans() {
  const [plans, setPlans] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [features, setFeatures] = useState("");

  const token = localStorage.getItem("token");

  const fetchPlans = async () => {
    const res = await axios.get("http://localhost:5000/api/plans", {
      headers: { Authorization: token }
    });
    setPlans(res.data);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const addPlan = async () => {
    await axios.post(
      "http://localhost:5000/api/plans",
      { name, price, duration, features },
      { headers: { Authorization: token } }
    );
    setName("");
    setPrice("");
    setDuration("");
    setFeatures("");
    fetchPlans();
  };

  const deletePlan = async (id) => {
    if (!window.confirm("Delete plan?")) return;

    await axios.delete(`http://localhost:5000/api/plans/${id}`, {
      headers: { Authorization: token }
    });
    fetchPlans();
  };

  return (
    <div className="dashboard-main">
      <h2></h2>

      <div className="stat-card">
        <h3>Add Plan</h3>
        <input placeholder="Plan Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <input placeholder="Duration (e.g. 3 Months)" value={duration} onChange={e => setDuration(e.target.value)} />
        <input placeholder="Features" value={features} onChange={e => setFeatures(e.target.value)} />
        <button onClick={addPlan}>Add Plan</button>
      </div>

      <div className="activity-card">
        <h3>All Plans</h3>
        <ul>
          {plans.map(p => (
            <li key={p._id}>
              {p.name} – ₹{p.price} ({p.duration})
              <button onClick={() => deletePlan(p._id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
