import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ReceivedRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      skill: "Graphic Design",
      offering: "HTML",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Sharma",
      skill: "Video Editing",
      offering: "CSS",
      status: "Pending",
    },
    {
      id: 3,
      name: "Aman Singh",
      skill: "Python",
      offering: "JavaScript",
      status: "Pending",
    },
  ]);

  const handleAccept = (id) => {
    setRequests(
      requests.map((request) =>
        request.id === id
          ? { ...request, status: "Accepted" }
          : request
      )
    );
  };

  const handleReject = (id) => {
    setRequests(
      requests.map((request) =>
        request.id === id
          ? { ...request, status: "Rejected" }
          : request
      )
    );
  };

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
        <h1>Received Requests</h1>
        <p>Manage skill exchange requests received from other students.</p>
      </div>

      {/* Requests List */}
      <div style={styles.requestBox}>
        <h3>All Requests ({requests.length})</h3>

        {requests.length === 0 ? (
          <p>No requests received yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request.id} style={styles.requestCard}>

              <div>
                <h3 style={styles.studentName}>{request.name}</h3>

                <p style={styles.details}>
                  Wants to learn: <b>{request.skill}</b>
                </p>

                <p style={styles.details}>
                  Can teach: <b>{request.offering}</b>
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
                          : "#d97706",
                    }}
                  >
                    {request.status}
                  </span>
                </p>
              </div>

              {request.status === "Pending" && (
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
    margin: "0 0 10px 0",
    color: "#1f2937",
  },

  details: {
    color: "#555",
    margin: "7px 0",
  },

  status: {
    marginBottom: 0,
    fontWeight: "bold",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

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
};

export default ReceivedRequests;