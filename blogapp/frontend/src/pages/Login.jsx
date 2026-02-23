import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();


    if (username === "mani" && password === "1234") {
      setIsLoggedIn(true);
      navigate("/tasks");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>Login</h2>

        <form autoComplete="off" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            autoComplete="off"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;