import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f4f7fb",
      fontFamily: "Arial, sans-serif",
      color: "#1e293b"
    }}>

      {/* Navbar */}

      <nav style={{
        backgroundColor: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>

        <h2 style={{
          color: "#2563eb",
          margin: 0
        }}>
          Skill Exchange
        </h2>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </nav>

      {/* Welcome Section */}

      <section style={{
        padding: "40px"
      }}>

        <h1 style={{
          fontSize: "30px",
          marginBottom: "12px"
        }}>
          Welcome, Student!
        </h1>

        <p style={{
          color: "#64748b",
          fontSize: "16px"
        }}>
          Learn new skills and share your knowledge
          with other students.
        </p>

      </section>

      {/* Dashboard Cards */}

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "0 40px"
      }}>

        <div
  style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/MySkills")}
>
  <h3>My Skills</h3>
  <h2 style={{ color: "#2563eb" }}>05</h2>
</div>

        <div
  style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/ReceivedRequests")}
>
  <h3>Received Requests</h3>
  <h2 style={{ color: "#2563eb" }}>08</h2>
</div>

        <div
  style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/SentRequests")}
>
  <h3>Sent Requests</h3>
  <h2 style={{ color: "#2563eb" }}>03</h2>
</div>

      </section>

      {/* Quick Access */}

      <section style={{
        padding: "40px"
      }}>

        <h2 style={{ marginBottom: "20px" }}>
          Quick Access
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>

          <div
  style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/MyProfile")}
>
  <h3>My Profile</h3>
  <h2 style={{ color: "#2563eb" }}>View</h2>
</div>

          <div
  style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/ExploreSkills")}
>
  <h3>Explore Skills</h3>
  <h2 style={{ color: "#2563eb" }}>Explore</h2>
</div>

          <div
            style={{
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }}
  onClick={() => navigate("/MyRequests")}
>
  <h3>My Requests</h3>
  <h2 style={{ color: "#2563eb" }}>View All</h2>
</div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;