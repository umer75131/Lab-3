import { useState } from "react";

export default function SignUpForm({ onSignUp, message, setMessage }) {
  // "Remember me" stores only the user name, never the password
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = userName.trim();
    if (!name) return setMessage("Please enter a user name.");
    if (password.length < 6) return setMessage("Password needs at least 6 characters.");

    if (onSignUp(name)) {
      if (remember) localStorage.setItem("userName", name);
      else localStorage.removeItem("userName");
      setUserName("");
      setPassword("");
    }
  };

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <h2>SIGN UP</h2>

      <label htmlFor="userName">User Name</label>
      <input id="userName" value={userName} autoComplete="username"
        onChange={(e) => setUserName(e.target.value)} />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" value={password} autoComplete="new-password"
        onChange={(e) => setPassword(e.target.value)} />

      <div className="row">
        <button type="submit" className="submit">Submit</button>
        <div className="options">
          <label className="remember">
            <input type="checkbox" checked={remember}
              onChange={(e) => setRemember(e.target.checked)} />
            Remember me
          </label>
          <button type="button" className="link"
            onClick={() => setMessage("A password reset link would be sent to you.")}>
            Forgot Password ?
          </button>
        </div>
      </div>

      <button type="button" className="show"
        onClick={() => setMessage(`Hello ${userName.trim() || "Guest"}, welcome to the sign-up page!`)}>
        Display Message
      </button>
      <p className="message" role="status">{message}</p>
    </form>
  );
}
