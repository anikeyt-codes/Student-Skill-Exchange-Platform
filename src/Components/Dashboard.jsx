import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const navigate = useNavigate();

  const [studentName, setStudentName] = useState("Student");
  const [skillCount, setSkillCount] = useState(0);
  const [receivedCount, setReceivedCount] = useState(0);
  const [sentCount, setSentCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/Login", { replace: true });
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const loadDashboard = async () => {
      try {
        const profileResponse = await fetch(
          "http://localhost:5000/api/profile",
          { headers }
        );

        const profileData = await profileResponse.json();

        if (!profileResponse.ok) {
          throw new Error("Session expired");
        }

        setStudentName(profileData.user?.name || "Student");

        const skills = profileData.user?.teachSkills || [];
        setSkillCount(skills.length);

        localStorage.setItem(
          "user",
          JSON.stringify(profileData.user)
        );

        const [receivedResponse, sentResponse] = await Promise.all([
          fetch(
            "http://localhost:5000/api/requests?type=received",
            { headers }
          ),
          fetch(
            "http://localhost:5000/api/requests?type=sent",
            { headers }
          ),
        ]);

        const receivedData = await receivedResponse.json();
        const sentData = await sentResponse.json();

        if (!receivedResponse.ok || !sentResponse.ok) {
          throw new Error("Unable to load request counts");
        }

        setReceivedCount(receivedData.requests?.length || 0);
        setSentCount(sentData.requests?.length || 0);

      } catch (error) {
        if (error.message === "Session expired") {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          localStorage.removeItem("isLoggedIn");
          navigate("/Login", { replace: true });
        } else {
          console.error(error);
        }
      }
    };

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    navigate("/Login", { replace: true });
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f4f7fb",
      fontFamily: "Arial, sans-serif",
      color: "#1e293b"
    }}>

      <nav style={{
        backgroundColor: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>
        <h2 style={{ color: "#2563eb", margin: 0 }}>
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

      <section style={{ padding: "40px" }}>
        <h1 style={{ fontSize: "30px", marginBottom: "12px" }}>
          Welcome, {studentName}!
        </h1>

        <p style={{ color: "#64748b", fontSize: "16px" }}>
          Learn new skills and share your knowledge
          with other students.
        </p>
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        padding: "0 40px"
      }}>

        <div style={styles.card} onClick={() => navigate("/MySkills")}>
          <h3>My Skills</h3>
          <h2 style={{ color: "#2563eb" }}>{skillCount}</h2>
        </div>

        <div style={styles.card} onClick={() => navigate("/ReceivedRequests")}>
          <h3>Received Requests</h3>
          <h2 style={{ color: "#2563eb" }}>{receivedCount}</h2>
        </div>

        <div style={styles.card} onClick={() => navigate("/SentRequests")}>
          <h3>Sent Requests</h3>
          <h2 style={{ color: "#2563eb" }}>{sentCount}</h2>
        </div>

      </section>

      <section style={{ padding: "40px" }}>
        <h2 style={{ marginBottom: "20px" }}>Quick Access</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}>

          <div style={styles.card} onClick={() => navigate("/MyProfile")}>
            <h3>My Profile</h3>
            <h2 style={{ color: "#2563eb" }}>View</h2>
          </div>

          <div style={styles.card} onClick={() => navigate("/ExploreSkills")}>
            <h3>Explore Skills</h3>
            <h2 style={{ color: "#2563eb" }}>Explore</h2>
          </div>

          <div style={styles.card} onClick={() => navigate("/MyRequests")}>
            <h3>My Requests</h3>
            <h2 style={{ color: "#2563eb" }}>View All</h2>
          </div>

        </div>
      </section>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    cursor: "pointer"
  }
};

export default Dashboard;