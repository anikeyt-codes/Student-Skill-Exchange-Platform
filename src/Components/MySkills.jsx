import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MySkills() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [skillTopics, setSkillTopics] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [newTopic, setNewTopic] = useState("");
  const [draftTopics, setDraftTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const loadSkills = async () => {
    try {
      const [profileRes, topicsRes] = await Promise.all([
        fetch("http://localhost:5000/api/profile", { headers }),
        fetch("http://localhost:5000/api/skills/topics", { headers })
      ]);

      const profileData = await profileRes.json();
      const topicsData = await topicsRes.json();

      if (!profileRes.ok) {
        throw new Error(profileData.message || "Skills could not load");
      }

      if (!topicsRes.ok) {
        throw new Error(topicsData.message || "Topics could not load");
      }

      setSkills(profileData.user?.teachSkills || []);
      setSkillTopics(topicsData.skillTopics || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      setMessage("Please login first.");
      setLoading(false);
      return;
    }

    loadSkills();
  }, []);

  const handleSave = async () => {
    const skill = newSkill.trim();

    if (!skill) {
      alert("Please enter a skill.");
      return;
    }

    try {
      const url = editIndex !== null
        ? `http://localhost:5000/api/skills/${editIndex}`
        : "http://localhost:5000/api/skills";

      const response = await fetch(url, {
        method: editIndex !== null ? "PATCH" : "POST",
        headers,
        body: JSON.stringify({ skill })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save skill");
      }

      setNewSkill("");
      setEditIndex(null);
      await loadSkills();
      alert(editIndex !== null ? "Skill updated!" : "Skill added!");

    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (index) => {
    setNewSkill(skills[index]);
    setEditIndex(index);
  };

  const handleDelete = async (index) => {
    if (!window.confirm("Are you sure you want to delete this skill and its topics?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/skills/${index}`,
        { method: "DELETE", headers }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete skill");
      }

      await loadSkills();
      setSelectedIndex(null);
      alert("Skill deleted!");

    } catch (error) {
      alert(error.message);
    }
  };

  const openTopics = (index) => {
    const skill = skills[index];

    const existing = skillTopics.find(
      x => x.skill.toLowerCase() === skill.toLowerCase()
    );

    setSelectedIndex(index);
    setDraftTopics(existing ? [...existing.topics] : []);
    setNewTopic("");
  };

  const addTopic = () => {
    const topic = newTopic.trim();

    if (!topic) return;

    if (draftTopics.some(x => x.toLowerCase() === topic.toLowerCase())) {
      alert("This topic already exists.");
      return;
    }

    setDraftTopics(prev => [...prev, topic]);
    setNewTopic("");
  };

  const removeTopic = (index) => {
    setDraftTopics(prev => prev.filter((_, i) => i !== index));
  };

  const saveTopics = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/skills/${selectedIndex}/topics`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({ topics: draftTopics })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Topics could not be saved");
      }

      await loadSkills();
      setSelectedIndex(null);
      alert("Topics saved successfully!");

    } catch (error) {
      alert(error.message);
    }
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
        <h1>My Skills</h1>
        <p>Manage your skills and add topics you can teach.</p>
      </div>

      <div style={styles.addBox}>
        <h3>{editIndex !== null ? "Edit Skill" : "Add New Skill"}</h3>

        <input
          type="text"
          placeholder="Enter your skill"
          value={newSkill}
          onChange={e => setNewSkill(e.target.value)}
          style={styles.input}
        />

        <button style={styles.addButton} onClick={handleSave}>
          {editIndex !== null ? "Update Skill" : "Add Skill"}
        </button>

        {editIndex !== null && (
          <button
            style={styles.cancelButton}
            onClick={() => {
              setEditIndex(null);
              setNewSkill("");
            }}
          >
            Cancel
          </button>
        )}
      </div>

      <div style={styles.skillsBox}>
        <h3>My Skills ({skills.length})</h3>

        {message && <p style={{ color: "red" }}>{message}</p>}

        {loading ? (
          <p>Loading skills...</p>
        ) : skills.length === 0 ? (
          <p>No skills added yet.</p>
        ) : (
          skills.map((skill, index) => {
            const topicItem = skillTopics.find(
              x => x.skill.toLowerCase() === skill.toLowerCase()
            );

            return (
              <div key={index} style={styles.skillItem}>
                <div style={{ flex: 1 }}>
                  <strong>{skill}</strong>
                  <p style={{ color: "#64748b", fontSize: "13px" }}>
                    {topicItem?.topics?.length || 0} topics added
                  </p>
                </div>

                <div style={styles.actions}>
                  <button
                    style={styles.topicButton}
                    onClick={() => openTopics(index)}
                  >
                    Manage Topics
                  </button>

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
            );
          })
        )}
      </div>

      {selectedIndex !== null && (
        <div style={styles.topicBox}>
          <h3>Topics for {skills[selectedIndex]}</h3>
          <p>Add the topics you can teach in this skill.</p>

          <div style={styles.topicInputRow}>
            <input
              type="text"
              placeholder="Enter a topic"
              value={newTopic}
              onChange={e => setNewTopic(e.target.value)}
              style={styles.input}
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTopic();
                }
              }}
            />
            <button style={styles.addButton} onClick={addTopic}>
              Add Topic
            </button>
          </div>

          {draftTopics.length === 0 ? (
            <p>No topics added yet.</p>
          ) : (
            draftTopics.map((topic, index) => (
              <div key={index} style={styles.topicItem}>
                <span>{topic}</span>
                <button
                  style={styles.deleteButton}
                  onClick={() => removeTopic(index)}
                >
                  Remove
                </button>
              </div>
            ))
          )}

          <button style={styles.addButton} onClick={saveTopics}>
            Save Topics
          </button>

          <button
            style={styles.cancelButton}
            onClick={() => setSelectedIndex(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f4f6fb",
    padding: "25px",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: "15px 25px",
    borderRadius: "10px",
    flexWrap: "wrap",
    gap: "10px"
  },
  logo: { color: "#2563eb", margin: 0 },
  backButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  heading: { marginTop: "30px", marginBottom: "20px" },
  addBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px"
  },
  input: {
    width: "100%",
    maxWidth: "400px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    marginRight: "10px",
    boxSizing: "border-box"
  },
  addButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px"
  },
  cancelButton: {
    marginLeft: "10px",
    padding: "12px 20px",
    cursor: "pointer"
  },
  skillsBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px"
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
    gap: "10px"
  },
  actions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap"
  },
  topicButton: {
    backgroundColor: "#7c3aed",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  editButton: {
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  topicBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px"
  },
  topicInputRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    alignItems: "center"
  },
  topicItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    marginTop: "10px",
    gap: "10px"
  }
};

export default MySkills;