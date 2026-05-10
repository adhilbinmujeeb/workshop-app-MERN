import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  // ✅ Validation function
  const validate = () => {
    let newErrors = {};
    const normalizedEmail = email.trim();

    if (!normalizedEmail) {
      newErrors.email = "Email or username is required";
    } else if (normalizedEmail !== "admin" && !/\S+@\S+\.\S+/.test(normalizedEmail)) {
      newErrors.email = "Enter a valid email or admin username";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (normalizedEmail !== "admin" && password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // ✅ Updated handleSubmit (with user check)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const loggedInUser = await login({ email: email.trim(), password });
      navigate(loggedInUser.isAdmin ? "/admin" : "/");
    } catch (error) {
      setLoginError(error.message);
    }
  };

  return (
    <div className="container mt-5 " > 
      <div className="col-md-6 mx-auto ">
        <form className="shadow p-4 rounded bg-light bg-dark text-white" onSubmit={handleSubmit}>
          <h3 className="mb-3 text-center">Login</h3>

          {loginError && (
            <div className="alert alert-danger">
              {loginError}
            </div>
          )}

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email or Username</label>
            <input
              type="text"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: "" });
              }}
              placeholder="Enter email or username"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({ ...errors, password: "" });
              }}
              placeholder="Enter password"
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

          <button className="btn btn-success w-100">
            Login
          </button>

          <p className="text-center mt-3">
          Don't have an account? <a href="/register">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}
