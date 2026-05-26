import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import TextField from "../components/forms/TextField.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [values, setValues] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.username.trim() && !values.email.trim()) {
      nextErrors.username = "Enter username or email.";
    }
    if (!values.password) nextErrors.password = "Password is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login(values);
      toast.success("Logged in successfully");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-header">
          <p className="eyebrow">Welcome back</p>
          <h1>Login</h1>
        </div>
        <TextField
          label="Username"
          name="username"
          value={values.username}
          onChange={updateField}
          placeholder="artistname"
          error={errors.username}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={updateField}
          placeholder="you@example.com"
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={updateField}
          placeholder="Your password"
          error={errors.password}
        />
        <button className="button button-primary full-width" type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
        <p className="form-note">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
