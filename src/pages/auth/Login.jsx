
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  User,
  FileCheck,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { toast } from "react-hot-toast";
import "../../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [isAccreditorLogin, setIsAccreditorLogin] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      toast.error("Please enter your username and password.");
      return;
    }

    if (isAdminLogin) {
      navigate("/admin/dashboard");
      return;
    }

    if(isAccreditorLogin) {
      navigate("/accreditor/dashboard");
      return;
    }

    toast("Login is currently a frontend prototype.", {
      icon: "ℹ️",
    });
  };

  const handleAdminMode = () => {
    setIsAdminLogin(true);
    setUsername("");
    setPassword("");
    setShowPassword(false);
  };

  const handleRegularMode = () => {
    setIsAdminLogin(false);
    setUsername("");
    setPassword("");
    setShowPassword(false);
  };

  const handleAccreditorMode = () => {
    setIsAdminLogin(false);  
    setIsAccreditorLogin(true);
    setUsername("");
    setPassword("");
    setShowPassword(false);
    };

  return (
    <div className="login-page">
      <header className="login-header">
        <div className="login-brand">
          <img
            src="/msu-logo.png"
            alt="MSU–Naawan logo"
            className="login-logo"
          />
          <span>ARCMS</span>
        </div>
      </header>

      <main className="login-main">
        <section className="login-introduction">
          <span className="login-badge">
            MSU-Naawan • OQAMS
          </span>

          <h1>
            ARCMS: An Accreditation Readiness and Compliance
            Monitoring System
          </h1>

          <p className="login-description">
            One institutional workspace for AACCUP accreditation
            instruments, evidence, and readiness monitoring.
          </p>

          <div className="login-accent-line"></div>

          <div className="login-features">
            <div className="login-feature">
              <FileCheck size={30} />
              <p>Monitor evidence across accreditation areas</p>
            </div>

            <div className="login-feature">
              <ClipboardList size={30} />
              <p>Upload and link evidence to exact indicators</p>
            </div>

            <div className="login-feature">
              <ShieldCheck size={30} />
              <p>Review documents and monitor preparation</p>
            </div>
          </div>

          <div className="login-access-notice">
            <strong>INSTITUTIONAL ACCESS ONLY</strong>
            <p>
              Accounts are reviewed by an OQAMS administrator
              before access is granted.
            </p>
          </div>
        </section>

        <section className="login-card">
          <div className="login-card-heading">
            <span className="login-card-label">
              {isAdminLogin
                ? "AUTHORIZED ADMINISTRATOR ACCESS"
                : "AUTHORIZED INSTITUTIONAL ACCESS"}
            </span>

            <h2>
              {isAdminLogin
                ? "Administrator Sign-in"
                : "Sign in to ARCMS"}
            </h2>

            <p>
              {isAdminLogin
                ? "Please use your authorized administrator account to continue."
                : "Please use your approved institutional account to continue."}
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="login-field">
              <label htmlFor="username">
                {isAdminLogin
                  ? "Administrator username or email"
                  : "Username or institutional email"}
              </label>

              <div className="login-input-wrapper">
                <User size={17} />

                <input
                  id="username"
                  type="text"
                  placeholder={
                    isAdminLogin
                      ? "Enter your administrator username or email"
                      : "Enter your username or email"
                  }
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="login-input-wrapper">
                <Lock size={17} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            <div className="login-forgot">
              <span>
                {isAdminLogin
                  ? "Administrator account"
                  : "Institutional account"}
              </span>

              <button
                type="button"
                onClick={() =>
                  toast(
                    "Please contact OQAMS personnel for password assistance."
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="login-submit">
              {isAdminLogin
                ? "Sign in as Administrator"
                : "Sign in"}
              <ArrowRight size={15} />
            </button>
          </form>

          {!isAdminLogin && (
            <>
              <div className="login-register">
                <button
                  type="button"
                  onClick={() =>
                    toast(
                      "Please contact OQAMS personnel for account registration."
                    )
                  }
                >
                  New to ARCMS? Create an account
                </button>
              </div>

              <div className="login-account-notice">
                <strong>OQAMS-managed workspace</strong>
                <p>
                  New accounts require administrator approval.
                  An approval notification will confirm when you can sign in.
                </p>
              </div>
            </>
          )}

 {!isAdminLogin && !isAccreditorLogin && (
  <>
    <button
      type="button"
      className="login-admin"
      onClick={handleAdminMode}
    >
      <Lock size={14} />
      Administrator sign in
    </button>

    <button
      type="button"
      className="login-accreditor"
      onClick={handleAccreditorMode}
    >
      <ShieldCheck size={14} />
       Accreditor sign in
    </button>
  </>
)}

{(isAdminLogin || isAccreditorLogin) && (
  <button
    type="button"
    className="login-admin"
    onClick={handleRegularMode}
  >
    Back to Regular Sign-in
  </button>
)}
        </section>
      </main>

      <footer className="login-footer">
        <div className="footer-left">
          <strong>Mindanao State University at Naawan</strong>
          <p>
            Office of the Quality Assurance and Management System
          </p>
        </div>

        <div className="footer-right">
          © 2026 MSU-Naawan
        </div>
      </footer>
    </div>
  );
}

export default Login;
