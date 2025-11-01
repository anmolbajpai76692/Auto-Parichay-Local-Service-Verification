import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{
      backgroundColor: "#111", color: "white", padding: "10px 20px",
      display: "flex", justifyContent: "space-between", alignItems: "center"
    }}>
      <h3>AutoParichay 🔐</h3>
      <button onClick={handleLogout} style={{
        backgroundColor: "#dc3545", color: "white", border: "none",
        padding: "8px 12px", borderRadius: "5px", cursor: "pointer"
      }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;
