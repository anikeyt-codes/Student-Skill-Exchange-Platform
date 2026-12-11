import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function MySkills() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState([
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
  ]);

  const [newSkill, setNewSkill] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSave = () => {
    if (newSkill.trim() === "") return;

    if (editIndex !== null) {
      const updatedSkills = [...skills];
      updatedSkills[editIndex] = newSkill;
      setSkills(updatedSkills);
      setEditIndex(null);
    } else {
      setSkills([...skills, newSkill]);
    }

    setNewSkill("");
  };

  const handleEdit = (index) => {
    setNewSkill(skills[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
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

      {/* Page Title */}
      <div style={styles.heading}>
        <h1>My Skills</h1>
        <p>Manage the skills you can teach to other students.</p>
      </div>

      {/* Add Skill */}
      <div style={styles.addBox}>
        <h3>{editIndex !== null ? "Edit Skill" : "Add New Skill"}</h3>

        <input
          type="text"
          placeholder="Enter your skill"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          style={styles.input}
        />

        <button style={styles.addButton} onClick={handleSave}>
          {editIndex !== null ? "Update Skill" : "Add Skill"}
        </button>
      </div>

      {/* Skills List */}
      <div style={styles.skillsBox}>
        <h3>My Skills ({skills.length})</h3>

        {skills.length === 0 ? (
          <p>No skills added yet.</p>
        ) : (
          skills.map((skill, index) => (
            <div key={index} style={styles.skillItem}>
              <span>{skill}</span>

              <div style={styles.actions}>
                <button
                  style={styles.editButton}
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </div>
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
    backgroundColor: "#ffffff",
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

  addBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px",
  },

  input: {
    width: "100%",
    maxWidth: "400px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    marginRight: "10px",
    boxSizing: "border-box",
  },

  addButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },

  skillsBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
  },

  skillItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    border: "1px solid #e5e7eb",
    borderRadius: "7px",
    marginTop: "12px",
    flexWrap: "wrap",
    gap: "10px",
  },

  actions: {
    display: "flex",
    gap: "8px",
  },

  editButton: {
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default MySkills;