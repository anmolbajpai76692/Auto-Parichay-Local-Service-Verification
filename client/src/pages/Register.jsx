import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", backgroundColor: "#1e1e1e", color: "white"
    }}>
      <div style={{ background: "#2c2c2c", padding: "30px", borderRadius: "8px", width: "300px" }}>
        <h1 style={{ textAlign: "center" }}>AutoParichay 🔐</h1>

        <h2 style={{ textAlign: "center" }}>Register</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }}
          />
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
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Register
          </button>
        </form>

        {msg && <p style={{ marginTop: "10px", textAlign: "center" }}>{msg}</p>}

        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Already have an account? <Link to="/" style={{ color: "#00bfff" }}>Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
