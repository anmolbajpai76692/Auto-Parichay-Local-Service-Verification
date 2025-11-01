import React, { useState } from 'react';
import Navbar from './Navbar';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    aadhar: '',
    serviceName: '',
    address: '',
    description: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    if (response.ok) {
      setMessage("Request submitted successfully ✅");
      setFormData({ aadhar: '', serviceName: '', address: '', description: '' });
    } else {
      setMessage(data.error || "Submission failed ❌");
    }
  };

  return (
    <div style={{ backgroundColor: "#1e1e1e", minHeight: "100vh", color: "white" }}>
      <Navbar />
      <div style={{
        display: "flex", justifyContent: "center", alignItems: "center",
        height: "calc(100vh - 60px)"
      }}>
        <div style={{ background: "#2c2c2c", padding: "30px", borderRadius: "8px", width: "400px" }}>
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Local Service Verification 📝</h2>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input type="text" name="aadhar" placeholder="Aadhar Number" value={formData.aadhar} onChange={handleChange} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }} />
            <input type="text" name="serviceName" placeholder="Local Service Name" value={formData.serviceName} onChange={handleChange} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }} />
            <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }} />
            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required rows="4" style={{ padding: "10px", borderRadius: "5px", border: "1px solid gray" }} />
            <button type="submit" style={{
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}>
              Submit Request
            </button>
          </form>
          {message && <p style={{ marginTop: "15px", textAlign: "center" }}>{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
