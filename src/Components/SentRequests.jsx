import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SentRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      skill: "Graphic Design",
      date: "05 Dec 2026",
      status: "Pending",
    },
    {
      id: 2,
      name: "Priya Sharma",
      skill: "Video Editing",
      date: "04 Dec 2026",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Aman Singh",
      skill: "Python",
      date: "03 Dec 2026",
      status: "Rejected",
    },
  ]);

  const handleCancel = (id) => {
    setRequests(
      requests.map((request) =>
        request.id === id
          ? { ...request, status: "Cancelled" }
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
        <h1>Sent Requests</h1>
        <p>Track the skill exchange requests you have sent to other students.</p>
      </div>

      {/* Request List */}
      <div style={styles.requestBox}>
        <h3>My Sent Requests ({requests.length})</h3>

        {requests.length === 0 ? (
          <p>You have not sent any requests yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request.id} style={styles.requestCard}>

              <div>
                <h3 style={styles.studentName}>
                  {request.name}
                </h3>

                <p style={styles.details}>
                  Skill to Learn: <b>{request.skill}</b>
                </p>

                <p style={styles.details}>
                  Request Date: {request.date}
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
              </div>

              {request.status === "Pending" && (
                <button
                  style={styles.cancelButton}
                  onClick={() => handleCancel(request.id)}
                >
                  Cancel Request
                </button>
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

  cancelButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default SentRequests;