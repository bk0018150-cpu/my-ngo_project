import { useState } from "react";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    setMessage("Login Successful ✅");

    console.log({
      email,
      password,
    });

    setEmail("");
    setPassword("");
  };

  return (
    <div className="container-fluid box">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="links">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit">Login</button>

          {message && <p className="message">{message}</p>}

          <p className="register">
            Don't have an account?
            <a href="#"> Create Account</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;