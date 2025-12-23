import { useEffect, useState } from "react";
import axios from "axios";

export default function Trainers() {
  const token = localStorage.getItem("token");

  const [trainers, setTrainers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/admin/trainers",
      { headers: { Authorization: token } }
    );
    setTrainers(res.data);
  };

  /* ================= ADD TRAINER ================= */
  const addTrainer = async () => {
    if (!name || !email || !specialization || !experience || !phone) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/admin/trainers",
        {
          name,
          email,
          specialization,
          experience,
          phone
        },
        { headers: { Authorization: token } }
      );

      setName("");
      setEmail("");
      setSpecialization("");
      setExperience("");
      setPhone("");

      fetchTrainers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add trainer");
    }
  };

  return (
    <div className="admin-card">
      <h2>Add Trainer</h2>

      {/* ADD TRAINER */}
      <div className="form-row">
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
          placeholder="Specialization"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        />

        <input
          placeholder="Experience (years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="primary" onClick={addTrainer}>
          Add Trainer
        </button>
      </div>

      {/* TRAINER LIST */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Specialization</th>
            <th>Experience</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {trainers.map((t) => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.specialization || "-"}</td>
              <td>{t.experience || "-"}</td>
              <td>{t.phone || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
