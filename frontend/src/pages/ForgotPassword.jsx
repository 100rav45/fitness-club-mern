import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);

  // =========================
  // SEND OTP
  // =========================
  const sendOTP = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email: email.trim() }
      );

      // ✅ SHOW REAL BACKEND MESSAGE
      alert(res.data.msg);
      setStep(2);

    } catch (error) {
      // 🔥 SHOW REAL ERROR MESSAGE FROM BACKEND
      if (error.response && error.response.data && error.response.data.msg) {
        alert(error.response.data.msg);
      } else {
        alert("Server error. Please try again.");
      }
    }
  };

  // =========================
  // RESET PASSWORD
  // =========================
  const resetPassword = async () => {
    if (!otp || !newPassword) {
      alert("Please enter OTP and new password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/reset-password",
        {
          email: email.trim(),
          otp: otp.trim(),
          newPassword
        }
      );

      alert(res.data.msg);
      window.location.href = "/login";

    } catch (error) {
      if (error.response && error.response.data && error.response.data.msg) {
        alert(error.response.data.msg);
      } else {
        alert("Server error. Please try again.");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password</h2>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={sendOTP}>Send OTP</button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button onClick={resetPassword}>Reset Password</button>
          </>
        )}
      </div>
    </div>
  );
}
