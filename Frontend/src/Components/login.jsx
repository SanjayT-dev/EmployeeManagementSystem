import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ setLogin }) {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  
  async function handleLogin(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("token", data.token);
      setLogin(true);
      navigate("/dashboard");
    } else {
      const errorMessage = await response.text();
      setMessage(errorMessage);
    }
  } catch (error) {
    setMessage("Server connection failed");
  }
}
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Employee Login</h2>
      <form className="row g-3" onSubmit={handleLogin}>
        <div className="col-12">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        </div>
        <div className="col-12">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Login</button>
        </div>
        <p className="text-danger text-center">{message}</p>
        <p className="text-center">Don't have an account? <Link to="/">Register</Link></p>
      </form>
    </div>
  );
}
export default Login;
