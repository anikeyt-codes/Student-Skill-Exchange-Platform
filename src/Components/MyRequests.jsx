import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function MyRequests() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Sent");

  const [sentRequests, setSentRequests] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      skill: "Graphic Design",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Sharma",
      skill: "Video Editing",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Aman Singh",
      skill: "Python",
      status: "Rejected",
    },
  ]);

  const [receivedRequests, setReceivedRequests] = useState([
    {
      id: 4,
      name: "Neha Verma",
      skill: "HTML",
      status: "Pending",
    },
    {
      id: 5,
      name: "Rohit Kumar",
      skill: "JavaScript",
      status: "Pending",
    },
    {
      id: 6,
      name: "Pooja Singh",
      skill: "React JS",
      status: "Accepted",
    },
  ]);

  // Cancel Sent Request
  const handleCancel = (id) => {
    setSentRequests(
      sentRequests.map((request) =>
        request.id === id
          ? { ...request, status: "Cancelled" }
          : request
      )
    );
  };

  // Accept Received Request
  const handleAccept = (id) => {
    setReceivedRequests(
      receivedRequests.map((request) =>
        request.id === id
          ? { ...request, status: "Accepted" }
          : request
      )
    );
  };

  // Reject Received Request
  const handleReject = (id) => {
    setReceivedRequests(
      receivedRequests.map((request) =>
        request.id === id
          ? { ...request, status: "Rejected" }
          : request
      )
    );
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
          currentRequests.map((request) => (
            <div key={request.id} style={styles.requestCard}>

              <div>
                <h3 style={styles.studentName}>
                  {request.name}
                </h3>

                <p style={styles.details}>
                  Skill: <b>{request.skill}</b>
                </p>

                <p style={styles.status}>
                  Status:{" "}
                  <span style={{
                    color: getStatusColor(request.status)
                  }}>
                    {request.status}
                  </span>
                </p>
              </div>

              {/* Sent Request Buttons */}
              {activeTab === "Sent" &&
                request.status === "Pending" && (
                  <button
                    style={styles.rejectButton}
                    onClick={() => handleCancel(request.id)}
                  >
                    Cancel Request
                  </button>
                )}

              {/* Received Request Buttons */}
              {activeTab === "Received" &&
                request.status === "Pending" && (
                  <div style={styles.actions}>
                    <button
                      style={styles.acceptButton}
                      onClick={() => handleAccept(request.id)}
                    >
                      Accept
                    </button>

                    <button
                      style={styles.rejectButton}
                      onClick={() => handleReject(request.id)}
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