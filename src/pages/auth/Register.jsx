
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import "../../styles/auth/Register.css";

function Register() {
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [program, setProgram] = useState("");

  const handleRegister = (event) => {
    event.preventDefault();

    if (!accountType) {
      toast.error("Please select an account type.");
      return;
    }

    if (accountType === "Faculty" && !program) {
      toast.error("Please select your college/program.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    const requests = JSON.parse(
      localStorage.getItem("arcmsRegistrationRequests") || "[]"
    );

    const emailExists = requests.some(
      (request) => request.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (emailExists) {
      toast.error("A registration request with this email already exists.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      fullName,
      email: email.trim(),
      username,
      accountType,
      program: accountType === "Faculty" ? program : "",
      date: new Date().toLocaleString(),
      status: "Pending",
    };

    requests.push(newRequest);

    localStorage.setItem(
      "arcmsRegistrationRequests",
      JSON.stringify(requests)
    );

    toast.success("Registration request submitted for OQAMS approval.");

    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>Create an ARCMS Account</h1>

        <p>
          Submit your registration details for OQAMS administrator approval.
        </p>

        <form onSubmit={handleRegister}>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label htmlFor="email">Institutional Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            required
          />

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Create a username"
            required
          />

          <label htmlFor="accountType">Account Type</label>
          <select
            id="accountType"
            value={accountType}
            onChange={(event) => {
              setAccountType(event.target.value);
              setProgram("");
            }}
            required
          >
            <option value="">Select account type</option>
            <option value="Faculty">Faculty</option>
            <option value="External Accreditor">External Accreditor</option>
          </select>

          {accountType === "Faculty" && (
            <>
              <label htmlFor="program">College / Program</label>
              <select
                id="program"
                value={program}
                onChange={(event) => setProgram(event.target.value)}
                required
              >
                <option value="">Select your program</option>
                <option value="BSIT">BSIT</option>
                <option value="BSHM">BSHM</option>
                <option value="BSHRM">BSHRM</option>
                <option value="BSMM">BSMM</option>
              </select>
            </>
          )}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Create a password"
            minLength={8}
            required
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm your password"
            minLength={8}
            required
          />

          <button type="submit">Submit Registration</button>
        </form>

        <button
          type="button"
          className="register-back"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default Register;
