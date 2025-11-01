// src/pages/RequestForm.jsx
import { useState } from "react";
import axios from "axios";

function RequestForm() {
  const [form, setForm] = useState({
    aadhar: "", serviceType: "", location: "", description: ""
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/request/submit", form);
      setMsg("✅ Request submitted successfully!");
      setForm({ aadhar: "", serviceType: "", location: "", description: "" });
    } catch (err) {
      setMsg("❌ Submission failed.");
    }
  };

  return (
    <div>
      <h2>Local Service Verification</h2>
      <form onSubmit={handleSubmit}>
        <input name="aadhar" placeholder="Aadhar Number" onChange={handleChange} required />
        <input name="serviceType" placeholder="Service Type" onChange={handleChange} required />
        <input name="location" placeholder="Location" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>
        <button type="submit">Submit</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}

export default RequestForm;
