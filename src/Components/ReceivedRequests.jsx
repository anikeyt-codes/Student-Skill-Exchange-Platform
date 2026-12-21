import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ReceivedRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openTopics, setOpenTopics] = useState({});

  const token = localStorage.getItem("token");

  const loadRequests = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/requests?type=received`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load requests");
      }

      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/Login", { replace: true });
      return;
    }

    loadRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      if (status === "Accepted") {
        await loadRequests();
      } else {
        setRequests((prev) =>
          prev.map((request) =>
            request._id === id
              ? { ...request, status: data.request.status }
              : request
          )
        );
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const toggleTopics = (id) => {
    setOpenTopics((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.logo}>Skill Exchange</h2>

        <button
          style={styles.backButton}
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>

      <div style={styles.heading}>
        <h1>Received Requests</h1>
        <p>Manage skill exchange requests received from other students.</p>
      </div>

      <div style={styles.requestBox}>
        <h3>All Requests ({requests.length})</h3>

        {loading ? (
          <p>Loading requests...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : requests.length === 0 ? (
          <p>No requests received yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request._id} style={styles.requestCard}>
              <div>
                <h3 style={styles.studentName}>
                  {request.sender?.name || "Student"}
                </h3>

                <p style={styles.details}>
                  Wants to learn: <b>{request.learnSkill}</b>
                </p>

                <p style={styles.details}>
                  Can teach: <b>{request.offerSkill}</b>
                </p>

                <p style={styles.status}>
                  Status:{" "}
                  <span
                    style={{
                      color:
                        request.status === "Accepted"
                          ? "green"
                          : request.status === "Rejected"
                          ? "red"
                          : request.status === "Cancelled"
                          ? "gray"
                          : "#d97706",
                    }}
                  >
                    {request.status}
                  </span>
                </p>

                {request.status === "Accepted" && (
                  <button
                    style={styles.topicButton}
                    onClick={() => toggleTopics(request._id)}
                  >
                    {openTopics[request._id] ? "Hide Topics" : "View Topics"}
                  </button>
                )}

                {request.status === "Accepted" &&
                  openTopics[request._id] && (
                    <div style={styles.topicsBox}>
                      <h4>
                        {request.sender?.name}'s {request.offerSkill} Topics
                      </h4>

                      {request.unlockedTopics?.offerSkillTopics?.length > 0 ? (
                        <ul>
                          {request.unlockedTopics.offerSkillTopics.map(
                            (topic, index) => (
                              <li key={index}>{topic}</li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p>No topics added yet.</p>
                      )}
                    </div>
                  )}
              </div>

              {request.status === "Pending" && (
                <div style={styles.actions}>
                  <button
                    style={styles.acceptButton}
                    onClick={() => updateStatus(request._id, "Accepted")}
                  >
                    Accept
                  </button>

                  <button
                    style={styles.rejectButton}
                    onClick={() => updateStatus(request._id, "Rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f4f6fb",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "15px 25px",
    borderRadius: "10px",
  },
  logo: { color: "#2563eb", margin: 0 },
  backButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  heading: { marginTop: "30px", marginBottom: "20px" },
  requestBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
  },
  requestCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    marginTop: "15px",
  },
  studentName: { margin: "0 0 10px 0", color: "#1f2937" },
  details: { color: "#555", margin: "7px 0" },
  status: { marginBottom: 0, fontWeight: "bold" },
  actions: { display: "flex", gap: "10px" },
  acceptButton: {
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  rejectButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  topicButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "9px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "12px",
  },
  topicsBox: {
    backgroundColor: "#eff6ff",
    padding: "12px 18px",
    borderRadius: "8px",
    marginTop: "12px",
    color: "#1f2937",
  },
};

export default ReceivedRequests;