
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Login Successful!");

    navigate("/dashboard");

  };

  return (

    <div className="login-container">

      <div className="login-left">

        <h1>📚 BookTrack</h1>

        <p>
          Read • Learn • Grow
          <br /><br />
          Track your reading journey, manage books,
          and achieve your reading goals with ease.
        </p>

      </div>

      <div className="login-right">

        <div className="login-box">

          <h2>
            Welcome Back Reader
          </h2>

          <p className="subtitle">
            Continue your magical reading journey ✨
          </p>

          <form onSubmit={handleSubmit}>

            <div className="input-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter email"
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                title="Enter valid email like user@gmail.com"
                required
              />

            </div>

            <div className="input-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  required
                />

                <span
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>

              </div>

            </div>

            <div className="options">

              <label>

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() =>
                    setRemember(!remember)
                  }
                />

                Remember Me

              </label>

              <a href="#">
                Forgot Password?
              </a>

            </div>

            <button type="submit">
              Login
            </button>

          </form>

          <div className="social-login">

            <button
              type="button"
              className="google-btn"
            >
              Continue with Google
            </button>

            <button
              type="button"
              className="facebook-btn"
            >
              Continue with Facebook
            </button>

          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "20px"
            }}
          >

            <p>

              New User?{" "}

              <Link
                to="/register"
                style={{
                  color: "#c084fc",
                  fontWeight: "bold",
                  textDecoration: "none"
                }}
              >
                Register Here
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;

