import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/home.css";

/* ===== IMAGES ===== */
import logo from "../assets/gym/gym5.jpg";
import gym1 from "../assets/gym/gym1.jpg";
import gym2 from "../assets/gym/gym2.jpg";
import gym3 from "../assets/gym/gym3.jpg";
import gym4 from "../assets/gym/gym4.jpg";

export default function Home() {

  /* ================= BMR CALCULATOR ================= */
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmr, setBmr] = useState(null);

  const calculateBMR = () => {
    let result = 0;
    if (gender === "male") {
      result = 88.36 + (13.4 * weight) + (4.8 * height) - (5.7 * age);
    } else {
      result = 447.6 + (9.2 * weight) + (3.1 * height) - (4.3 * age);
    }
    setBmr(result.toFixed(2));
  };

  return (
    <div className="home">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src={logo} alt="Powerhouse Logo" />
          <span>Powerhouse</span>
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#bmr">BMR</a>
          <a href="#contact">Contact</a>
          <Link to="/login" className="nav-btn">Login</Link>
        </div>
      </nav>

      {/* ================= HERO (gym1 background) ================= */}
      <section
        className="hero bg-section"
        style={{ backgroundImage: `url(${gym1})` }}
      >
        <div className="overlay">
          <h1>
            Start Your Fitness Journey with <span>Powerhouse</span>
          </h1>
          <p>
            Smart fitness club management for admins, trainers, and members.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn primary">Get Started</Link>
            <Link to="/login" className="btn outline">Login</Link>
          </div>
        </div>
      </section>

      {/* ================= DASHBOARD PREVIEW ================= */}
      <section className="preview">
        <h2>Powerful Dashboards</h2>
        <p>Admin, Trainer, and Member dashboards designed for clarity.</p>

        <div className="preview-cards">
          <div className="preview-card">Admin Dashboard</div>
          <div className="preview-card">Trainer Dashboard</div>
          <div className="preview-card">Member Dashboard</div>
        </div>
      </section>

      {/* ================= MEMBERSHIP PLANS ================= */}
<section className="plans-home">
  <h2>Membership Plans</h2>
  <p className="plans-subtitle">
    Choose a plan that fits your fitness journey
  </p>

  <div className="plans-grid">
    <div className="plan-card">
      <h3>Basic</h3>
      <p className="price">₹999 / month</p>
      <ul>
        <li>Gym Access</li>
        <li>Basic Support</li>
        <li>No Trainer</li>
      </ul>
      <Link to="/register" className="btn primary">
        Get Started
      </Link>
    </div>

    <div className="plan-card popular">
      <h3>Gold</h3>
      <p className="price">₹1999 / month</p>
      <ul>
        <li>Full Gym Access</li>
        <li>Trainer Support</li>
        <li>Diet Guidance</li>
      </ul>
      <Link to="/register" className="btn primary">
        Most Popular
      </Link>
    </div>

    <div className="plan-card">
      <h3>Platinum</h3>
      <p className="price">₹2999 / month</p>
      <ul>
        <li>Personal Trainer</li>
        <li>Premium Support</li>
        <li>Priority Assistance</li>
      </ul>
      <Link to="/register" className="btn primary">
        Get Started
      </Link>
    </div>
  </div>
</section>


      {/* ================= WHY CHOOSE US (gym2 background) ================= */}
      <section
        id="features"
        className="why bg-section"
        style={{ backgroundImage: `url(${gym2})` }}
      >
        <div className="overlay">
          <h2>Why Choose Powerhouse?</h2>
          <div className="why-grid">
            <div className="why-card">Role Based Access</div>
            <div className="why-card">Professional Equipments</div>
            <div className="why-card">Trainer Assignment</div>
            <div className="why-card">Membership Tracking</div>
            <div className="why-card">Cardio & Zoomba Training</div>
            <div className="why-card">Personalised Diet Plans</div>
            <div className="why-card">Remote Training</div>
            <div className="why-card">Secure Authentication</div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS (gym3 background) ================= */}
      <section
        className="testimonials bg-section"
        style={{ backgroundImage: `url(${gym3})` }}
      >
        <div className="overlay">
          <h2>Success Stories</h2>

          <div className="testimonial-grid">
            <div className="testimonial-card">
              “Powerhouse transformed how we manage our gym.”
              <span>- Gym Owner</span>
            </div>
            <div className="testimonial-card">
              “Trainer assignments are effortless now.”
              <span>- Senior Trainer</span>
            </div>
            <div className="testimonial-card">
              “I love tracking my progress digitally.”
              <span>- Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BMR CALCULATOR ================= */}
      <section id="bmr" className="bmr">
        <h2>BMR Calculator</h2>

        <div className="bmr-box">
          <select onChange={(e) => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <input placeholder="Age" onChange={(e) => setAge(e.target.value)} />
          <input placeholder="Height (cm)" onChange={(e) => setHeight(e.target.value)} />
          <input placeholder="Weight (kg)" onChange={(e) => setWeight(e.target.value)} />
          <button onClick={calculateBMR}>Calculate</button>

          {bmr && <p>Your BMR: <strong>{bmr}</strong> kcal/day</p>}
        </div>
      </section>

      {/* ================= CONTACT (gym4 background) ================= */}
      <section
        id="contact"
        className="contact bg-section"
        style={{ backgroundImage: `url(${gym4})` }}
      >
        <div className="overlay">
          <h2>Contact & Support</h2>
          <p>Email: support@powerhouse.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </section>

      <footer className="footer">
        © 2025 Powerhouse Fitness Club
      </footer>
    </div>
  );
}
