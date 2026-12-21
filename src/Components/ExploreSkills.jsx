import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ExploreSkills() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [myTeachSkills, setMyTeachSkills] = useState([]);
  const [selections, setSelections] = useState({});
  const [relations, setRelations] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const getId = (person) => {
    if (!person) return "";
    if (typeof person === "string") return String(person);
    return String(person.id || person._id || "");
  };

  const loadRelations = async () => {
    const headers = {
      Authorization: `Bearer ${token}`  
    };

    const [sentRes, receivedRes] = await Promise.all([
      fetch("http://localhost:5000/api/requests?type=sent", { headers }),
      fetch("http://localhost:5000/api/requests?type=received", { headers })
    ]);

    const sentData = await sentRes.json();
    const receivedData = await receivedRes.json();

    if (!sentRes.ok || !receivedRes.ok) {
      throw new Error("Request status could not load.");
    }

    const updated = {};

    (sentData.requests || []).forEach((request) => {
      const studentId = getId(request.receiver);

      if (!studentId) return;

      if (request.status === "Accepted") {
        updated[studentId] = "Friend";
      } else if (
        request.status === "Pending" &&
        updated[studentId] !== "Friend"
      ) {
        updated[studentId] = "Request Sent";
      }
    });

    (receivedData.requests || []).forEach((request) => {
      const studentId = getId(request.sender);

      if (!studentId) return;

      if (request.status === "Accepted") {
        updated[studentId] = "Friend";
      } else if (
        request.status === "Pending" &&
        !updated[studentId]
      ) {
        updated[studentId] = "Request Received";
      }
    });

    setRelations(updated);
  };

  const loadData = async () => {
    if (!token) {
      setMessage("Please login first.");
      setLoading(false);
      return;
    }

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };

      const [studentRes, profileRes] = await Promise.all([
        fetch("http://localhost:5000/api/skills", { headers }),
        fetch("http://localhost:5000/api/profile", { headers })
      ]);

      const studentData = await studentRes.json();
      const profileData = await profileRes.json();

      if (!studentRes.ok) {
        throw new Error(studentData.message || "Students could not load.");
      }

      if (!profileRes.ok) {
        throw new Error(profileData.message || "Profile could not load.");
      }

      const currentUser =
        profileData.user || profileData.profile || profileData;

      const skills = currentUser.teachSkills || [];

      setMyTeachSkills(skills);

      const savedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({ ...savedUser, ...currentUser })
      );

      setStudents(studentData.students || []);

      await loadRelations();

    } catch (error) {
      setMessage(error.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/skills?search=${encodeURIComponent(search)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed.");
      }

      setStudents(data.students || []);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (student) => {
    if (!token) {
      alert("Please login first.");
      return;
    }

    const studentId = getId(student);
    const relation = relations[studentId];

    if (relation) {
      alert(`You already have a connection status: ${relation}`);
      return;
    }

    const selected = selections[studentId] || {};

    const learnSkill =
      selected.learnSkill || student.teachSkills?.[0];

    const offerSkill =
      selected.offerSkill || myTeachSkills[0];

    if (!offerSkill) {
      alert("Please add your teaching skill in My Skills first.");
      return;
    }

    if (!learnSkill) {
      alert("This student has not added any teaching skill.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/requests",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            receiverId: studentId,
            learnSkill,
            offerSkill
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed.");
      }

      setRelations((prev) => ({
        ...prev,
        [studentId]: "Request Sent"
      }));

      alert("Request sent successfully!");

    } catch (error) {
      alert(error.message);
      await loadRelations();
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
        <h1>Explore Skills</h1>
        <p>Discover students and exchange skills with them.</p>
      </div>

      <form style={styles.searchBox} onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by student name or skill..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <button type="submit" style={styles.searchButton}>
          Search
        </button>
      </form>

      <div style={styles.studentSection}>
        <h3>Available Students ({students.length})</h3>

        {message && (
          <p style={{ color: "red" }}>{message}</p>
        )}

        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <p>No students or skills found.</p>
        ) : (
          <div style={styles.studentGrid}>
            {students.map((student) => {
              const studentId = getId(student);
              const selected = selections[studentId] || {};
              const relation = relations[studentId];

              const isDisabled =
                relation === "Friend" ||
                relation === "Request Sent" ||
                relation === "Request Received";

              return (
                <div key={studentId} style={styles.studentCard}>

                  <div style={styles.avatar}>
                    {student.name?.charAt(0)}
                  </div>

                  <h3 style={styles.studentName}>
                    {student.name}
                  </h3>

                  <p style={styles.college}>
                    {student.college || "College not added"}
                  </p>

                  <div style={styles.skillInfo}>
                    <p><b>Can Teach:</b></p>
                    {student.teachSkills?.length
                      ? student.teachSkills.join(", ")
                      : "No teaching skills added"}

                    <p><b>Wants to Learn:</b></p>
                    {student.learnSkills?.length
                      ? student.learnSkills.join(", ")
                      : "Not added"}
                  </div>

                  {!isDisabled && student.teachSkills?.length > 0 && (
                    <>
                      <label style={styles.label}>
                        Skill you want to learn
                      </label>

                      <select
                        style={styles.select}
                        value={selected.learnSkill || student.teachSkills[0]}
                        onChange={(e) =>
                          setSelections((prev) => ({
                            ...prev,
                            [studentId]: {
                              ...prev[studentId],
                              learnSkill: e.target.value
                            }
                          }))
                        }
                      >
                        {student.teachSkills.map((skill, i) => (
                          <option key={i} value={skill}>
                            {skill}
                          </option>
                        ))}
                      </select>
                    </>
                  )}

                  {!isDisabled && myTeachSkills.length > 0 && (
                    <>
                      <label style={styles.label}>
                        Skill you can offer
                      </label>

                      <select
                        style={styles.select}
                        value={selected.offerSkill || myTeachSkills[0]}
                        onChange={(e) =>
                          setSelections((prev) => ({
                            ...prev,
                            [studentId]: {
                              ...prev[studentId],
                              offerSkill: e.target.value
                            }
                          }))
                        }
                      >
                        {myTeachSkills.map((skill, i) => (
                          <option key={i} value={skill}>
                            {skill}
                          </option>
                        ))}
                      </select>
                    </>
                  )}

                  <button
                    style={{
                      ...styles.requestButton,
                      backgroundColor:
                        relation === "Friend"
                          ? "#16a34a"
                          : relation
                          ? "#64748b"
                          : "#2563eb"
                    }}
                    disabled={isDisabled || !student.teachSkills?.length}
                    onClick={() => handleRequest(student)}
                  >
                    {relation || "Send Request"}
                  </button>

                </div>
              );
            })}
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
    fontFamily: "Arial, sans-serif"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "15px 25px",
    borderRadius: "10px",
    flexWrap: "wrap",
    gap: "10px"
  },

  logo: {
    color: "#2563eb",
    margin: 0
  },

  backButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  heading: {
    marginTop: "30px",
    marginBottom: "20px"
  },

  searchBox: {
    display: "flex",
    gap: "10px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    flexWrap: "wrap"
  },

  searchInput: {
    flex: 1,
    minWidth: "200px",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px"
  },

  searchButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  studentSection: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px"
  },

  studentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },

  studentCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "20px",
    textAlign: "center"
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
    margin: "auto"
  },

  studentName: {
    marginBottom: "5px",
    color: "#1f2937"
  },

  college: {
    color: "#777",
    fontSize: "14px"
  },

  skillInfo: {
    backgroundColor: "#f8fafc",
    padding: "10px",
    borderRadius: "6px",
    textAlign: "left",
    fontSize: "14px",
    marginTop: "15px"
  },

  label: {
    display: "block",
    textAlign: "left",
    fontSize: "13px",
    marginTop: "12px",
    fontWeight: "bold"
  },

  select: {
    width: "100%",
    padding: "9px",
    marginTop: "6px",
    border: "1px solid #ccc",
    borderRadius: "6px"
  },

  requestButton: {
    width: "100%",
    color: "white",
    border: "none",
    padding: "11px",
    borderRadius: "6px",
    marginTop: "15px",
    cursor: "pointer"
  }
};

export default ExploreSkills;