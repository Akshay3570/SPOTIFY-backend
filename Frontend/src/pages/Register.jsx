import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import TextField from "../components/forms/TextField.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.username.trim()) nextErrors.username = "Username is required.";
    if (!values.email.trim()) nextErrors.email = "Email is required.";
    if (values.password.length < 6) nextErrors.password = "Use at least 6 characters.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const user = await register(values);
      toast.success("Account created successfully");
      navigate(user.role === "artist" ? "/artist/upload" : "/", { replace: true });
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
          <p className="eyebrow">Create account</p>
          <h1>Register</h1>
        </div>
        <TextField
          label="Username"
          name="username"
          value={values.username}
          onChange={updateField}
          placeholder="yourname"
          error={errors.username}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={updateField}
          placeholder="you@example.com"
          error={errors.email}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={updateField}
          placeholder="At least 6 characters"
          error={errors.password}
        />
        <label className="field">
          <span>Account type</span>
          <select name="role" value={values.role} onChange={updateField}>
            <option value="user">Listener</option>
            <option value="artist">Artist</option>
          </select>
        </label>
        <button className="button button-primary full-width" type="submit" disabled={submitting}>
          {submitting ? "Creating account..." : "Register"}
        </button>
        <p className="form-note">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
