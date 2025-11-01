import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    setMsg("Login successful ✅");
    navigate("/dashboard");
  } catch (err) {
    console.log("Login error:", err.response?.data); // 🛠️ See actual backend message
    setMsg(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", backgroundColor: "#1e1e1e", color: "white"
    }}>
      <div style={{ background: "#2c2c2c", padding: "30px", borderRadius: "8px", width: "300px" }}>
        <h1 style={{ textAlign: "center" }}>AutoParichay 🔐</h1>
        
        <h2 style={{ textAlign: "center" }}>Login</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }}
          />
          <button type="submit" style={{
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Login
          </button>
        </form>

        {msg && <p style={{ marginTop: "10px", textAlign: "center" }}>{msg}</p>}

        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Don't have an account? <Link to="/register" style={{ color: "#00bfff" }}>Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
