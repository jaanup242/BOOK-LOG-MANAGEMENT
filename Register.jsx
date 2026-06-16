import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    alert("Registration Successful!");

    navigate("/");

  };

  return (

    <div className="login-container">

      <div className="login-left">

        <h1>📚 BookTrack</h1>

        <p>
          Read • Learn • Grow
          <br /><br />
          Create your account and begin your magical reading journey.
        </p>

      </div>

      <div className="login-right">

        <div className="login-box">

          <h2>
            Create Account
          </h2>

          <p className="subtitle">
            Join BookTrack and start reading today ✨
          </p>

          <form onSubmit={handleSubmit}>

            <div className="input-group">

              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
              />

            </div>

            <div className="input-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter email"
                required
              />

            </div>

            <div className="input-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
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

            <button type="submit">
              Register
            </button>

          </form>

          <div
            style={{
              textAlign: "center",
              marginTop: "20px"
            }}
          >

            <p>

              Already have an account?{" "}

              <Link
                to="/"
                style={{
                  color: "#c084fc",
                  fontWeight: "bold",
                  textDecoration: "none"
                }}
              >
                Login Here
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Register;