import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Fitness Club</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin Panel</Link>
        <Link to="/members">Members</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/plans">Plans</Link>
        <Link to="/logout">Logout</Link>
      </nav>
    </div>
  );
}
