import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ExploreSkills() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      college: "VGU Jaipur",
      teachSkill: "Graphic Design",
      learnSkill: "HTML",
      status: "Not Sent",
    },
    {
      id: 2,
      name: "Priya Sharma",
      college: "VGU Jaipur",
      teachSkill: "Video Editing",
      learnSkill: "CSS",
      status: "Not Sent",
    },
    {
      id: 3,
      name: "Aman Singh",
      college: "VGU Jaipur",
      teachSkill: "Python",
      learnSkill: "JavaScript",
      status: "Not Sent",
    },
    {
      id: 4,
      name: "Neha Verma",
      college: "VGU Jaipur",
      teachSkill: "React JS",
      learnSkill: "UI/UX Design",
      status: "Not Sent",
    },
  ]);

  const handleRequest = (id) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, status: "Request Sent" }
          : student
      )
    );
  };

  const filteredStudents = students.filter((student) =>
    (
      student.name +
      student.teachSkill +
      student.learnSkill
    ).toLowerCase().includes(search.toLowerCase())
  );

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
        <h1>Explore Skills</h1>
        <p>Discover students and exchange skills with them.</p>
      </div>

      {/* Search Bar */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search by student name or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <button style={styles.searchButton}>
          Search
        </button>
      </div>

      {/* Students List */}
      <div style={styles.studentSection}>
        <h3>Available Students ({filteredStudents.length})</h3>

        {filteredStudents.length === 0 ? (
          <p>No students or skills found.</p>
        ) : (
          <div style={styles.studentGrid}>
            {filteredStudents.map((student) => (
              <div key={student.id} style={styles.studentCard}>

                <div style={styles.avatar}>
                  {student.name.charAt(0)}
                </div>

                <h3 style={styles.studentName}>
                  {student.name}
                </h3>

                <p style={styles.college}>
                  {student.college}
                </p>

                <div style={styles.skillInfo}>
                  <p>
                    <b>Can Teach:</b> {student.teachSkill}
                  </p>

                  <p>
                    <b>Wants to Learn:</b> {student.learnSkill}
                  </p>
                </div>

                <button
                  style={{
                    ...styles.requestButton,
                    backgroundColor:
                      student.status === "Request Sent"
                        ? "#16a34a"
                        : "#2563eb",
                  }}
                  disabled={student.status === "Request Sent"}
                  onClick={() => handleRequest(student.id)}
                >
                  {student.status === "Request Sent"
                    ? "Request Sent"
                    : "Send Request"}
                </button>

              </div>
            ))}
          </div>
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

  searchBox: {
    display: "flex",
    gap: "10px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    flexWrap: "wrap",
  },

  searchInput: {
    flex: 1,
    minWidth: "200px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  },

  searchButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  studentSection: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px",
  },

  studentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  studentCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "20px",
    textAlign: "center",
  },

  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "25px",
    fontWeight: "bold",
    margin: "auto",
  },

  studentName: {
    marginBottom: "5px",
    color: "#1f2937",
  },

  college: {
    color: "#777",
    fontSize: "14px",
  },

  skillInfo: {
    backgroundColor: "#f8fafc",
    padding: "10px",
    borderRadius: "6px",
    textAlign: "left",
    fontSize: "14px",
    marginTop: "15px",
  },

  requestButton: {
    width: "100%",
    color: "white",
    border: "none",
    padding: "11px",
    borderRadius: "6px",
    marginTop: "15px",
    cursor: "pointer",
  },
};

export default ExploreSkills;