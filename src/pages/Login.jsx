import { useState } from "react";

function strength(password) {
  const rules = [/.{8,}/, /[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/];
  const score = rules.filter((r) => r.test(password)).length;
  if (score <= 2) return "Weak";
  return score <= 4 ? "Medium" : "Strong";
}

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});

  function submit(e) {
    e.preventDefault();
    const found = {};
    if (!username.trim()) found.username = "Username is required";
    if (!password) found.password = "Password is required";
    setErrors(found);
    if (Object.keys(found).length === 0) onLogin(username.trim(), remember);
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1>Login</h1>
      <label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} /></label>
      {errors.username && <p className="error">{errors.username}</p>}
      <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      {errors.password && <p className="error">{errors.password}</p>}
      {password && <p>Password strength: <b>{strength(password)}</b></p>}
      <span><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} id="remember" /> <label htmlFor="remember" style={{ display: "inline" }}>Remember me</label></span>
      <button>Log in</button>
    </form>
  );
}
