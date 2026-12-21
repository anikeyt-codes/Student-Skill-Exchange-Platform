import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyRequests() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Sent");
  const [sentRequests, setSentRequests] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Load requests from MongoDB
  const loadRequests = async () => {
    try {
      const [sentResponse, receivedResponse] = await Promise.all([
        fetch("http://localhost:5000/api/requests?type=sent", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),

        fetch("http://localhost:5000/api/requests?type=received", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      const sentData = await sentResponse.json();
      const receivedData = await receivedResponse.json();

      if (!sentResponse.ok || !receivedResponse.ok) {
        throw new Error("Unable to load requests");
      }

      setSentRequests(sentData.requests || []);
      setReceivedRequests(receivedData.requests || []);
    } catch (error) {
      setMessage(error.message);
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
  }, [navigate]);

  // Update request status in MongoDB
  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    setMessage("");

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
        throw new Error(data.message || "Status update failed");
      }

      await loadRequests();
      setMessage(`Request ${status.toLowerCase()} successfully!`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Status Color
  const getStatusColor = (status) => {
    if (status === "Accepted") return "green";
    if (status === "Rejected") return "red";
    if (status === "Cancelled") return "gray";
    return "#d97706";
  };

  const currentRequests =
    activeTab === "Sent" ? sentRequests : receivedRequests;

  if (loading) {
    return (
      <h2 style={{ textAlign: "center" }}>
        Loading Requests...
      </h2>
    );
  }

  return (
    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.logo}>Skill Exchange</h2>

        <button
          style={styles.backButton}
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>

      {/* Heading */}
      <div style={styles.heading}>
        <h1>My Requests</h1>
        <p>Manage all your sent and received skill exchange requests.</p>
      </div>

      {/* Request Summary */}
      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <h3>Sent Requests</h3>
          <h2>{sentRequests.length}</h2>
        </div>

        <div style={styles.summaryCard}>
          <h3>Received Requests</h3>
          <h2>{receivedRequests.length}</h2>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tabButton,
            backgroundColor:
              activeTab === "Sent" ? "#2563eb" : "white",
            color: activeTab === "Sent" ? "white" : "#333",
          }}
          onClick={() => setActiveTab("Sent")}
        >
          Sent Requests
        </button>

        <button
          style={{
            ...styles.tabButton,
            backgroundColor:
              activeTab === "Received" ? "#2563eb" : "white",
            color: activeTab === "Received" ? "white" : "#333",
          }}
          onClick={() => setActiveTab("Received")}
        >
          Received Requests
        </button>
      </div>

      {/* Message */}
      {message && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}

      {/* Requests List */}
      <div style={styles.requestBox}>
        <h3>
          {activeTab === "Sent"
            ? "My Sent Requests"
            : "My Received Requests"}
        </h3>

        {currentRequests.length === 0 ? (
          <p>No requests available.</p>
        ) : (
          currentRequests.map((request) => {
            const student =
              activeTab === "Sent"
                ? request.receiver
                : request.sender;

            return (
              <div key={request._id} style={styles.requestCard}>

                <div>
                  <h3 style={styles.studentName}>
                    {student?.name || "Student"}
                  </h3>

                  <p style={styles.details}>
                    Skill to Learn: <b>{request.learnSkill}</b>
                  </p>

                  <p style={styles.details}>
                    Skill Offered: <b>{request.offerSkill}</b>
                  </p>

                  <p style={styles.status}>
                    Status:{" "}
                    <span style={{
                      color: getStatusColor(request.status)
                    }}>
                      {request.status}
                    </span>
                  </p>

                  <p style={styles.date}>
                    {request.createdAt
                      ? new Date(request.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>

                {/* Sent Request Button */}
                {activeTab === "Sent" &&
                  request.status === "Pending" && (
                    <button
                      style={styles.rejectButton}
                      disabled={updatingId === request._id}
                      onClick={() =>
                        updateStatus(request._id, "Cancelled")
                      }
                    >
                      {updatingId === request._id
                        ? "Updating..."
                        : "Cancel Request"}
                    </button>
                  )}

                {/* Received Request Buttons */}
                {activeTab === "Received" &&
                  request.status === "Pending" && (
                    <div style={styles.actions}>
                      <button
                        style={styles.acceptButton}
                        disabled={updatingId === request._id}
                        onClick={() =>
                          updateStatus(request._id, "Accepted")
                        }
                      >
                        Accept
                      </button>

                      <button
                        style={styles.rejectButton}
                        disabled={updatingId === request._id}
                        onClick={() =>
                          updateStatus(request._id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </div>
                  )}

              </div>
            );
          })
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
    flexWrap: "wrap",
    gap: "10px",
  },

  logo: {
    color: "#2563eb",
    margin: 0,
  },

  backButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  heading: {
    marginTop: "30px",
    marginBottom: "20px",
  },

  summary: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "25px",
  },

  summaryCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
  },

  tabs: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  tabButton: {
    padding: "12px 20px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
  },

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

  studentName: {
    color: "#1f2937",
    margin: "0 0 10px 0",
  },

  details: {
    color: "#555",
    margin: "7px 0",
  },

  status: {
    fontWeight: "bold",
    marginBottom: 0,
  },

  date: {
    color: "#777",
    fontSize: "13px",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  acceptButton: {
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  rejectButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default MyRequests;