import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyProfile() {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    college: "",
    course: "",
    year: "",
    teachSkills: "",
    learnSkills: "",
  });

  const [savedProfile, setSavedProfile] = useState(null);

  // Load logged-in student's profile
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/Login", { replace: true });
      return;
    }

    const loadProfile = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        const user = data.user;

        const userProfile = {
          name: user.name || "",
          email: user.email || "",
          college: user.college || "",
          course: user.course || "",
          year: user.year || "",
          teachSkills: (user.teachSkills || []).join(", "),
          learnSkills: (user.learnSkills || []).join(", "),
        };

        setProfile(userProfile);
        setSavedProfile(userProfile);
        localStorage.setItem("user", JSON.stringify(user));
      } catch (error) {
        setMessage(error.message);

        if (
          error.message.toLowerCase().includes("token") ||
          error.message.toLowerCase().includes("unauthorized")
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/Login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Save changes to MongoDB
  const handleSave = async () => {
    const token = localStorage.getItem("token");

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
       `http://localhost:5000/api/profile`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: profile.name,
            college: profile.college,
            course: profile.course,
            year: profile.year,
            teachSkills: profile.teachSkills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean),
            learnSkills: profile.learnSkills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      const user = data.user;

      const updatedProfile = {
        name: user.name || "",
        email: user.email || "",
        college: user.college || "",
        course: user.course || "",
        year: user.year || "",
        teachSkills: (user.teachSkills || []).join(", "),
        learnSkills: (user.learnSkills || []).join(", "),
      };

      setProfile(updatedProfile);
      setSavedProfile(updatedProfile);
      localStorage.setItem("user", JSON.stringify(user));

      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setProfile(savedProfile);
    setIsEditing(false);
    setMessage("");
  };

  const initials = profile.name
    ? profile.name
        .split(" ")
        .filter(Boolean)
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ST";

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Profile...</h2>;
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

      {/* Page Heading */}
      <div style={styles.heading}>
        <h1>My Profile</h1>
        <p>View and manage your student profile information.</p>
      </div>

      {/* Profile Card */}
      <div style={styles.profileCard}>

        <div style={styles.profileTop}>
          <div style={styles.avatar}>{initials}</div>

          <div>
            <h2 style={styles.name}>{profile.name}</h2>
            <p style={styles.subtitle}>Student Account</p>
          </div>
        </div>

        <hr style={styles.line} />

        {/* Personal Information */}
        <h3 style={styles.sectionTitle}>Personal Information</h3>

        <div style={styles.detailsGrid}>
          {[
            ["Full Name", "name"],
            ["Email Address", "email"],
            ["College Name", "college"],
            ["Course / Branch", "course"],
            ["Academic Year", "year"],
          ].map(([label, key]) => (
            <div key={key} style={styles.field}>
              <label style={styles.label}>{label}</label>

              {isEditing && key !== "email" ? (
                <input
                  name={key}
                  value={profile[key]}
                  onChange={handleChange}
                  style={styles.input}
                />
              ) : (
                <p style={styles.value}>
                  {profile[key] || "Not added"}
                </p>
              )}
            </div>
          ))}
        </div>

        <hr style={styles.line} />

        {/* Skills Information */}
        <h3 style={styles.sectionTitle}>Skills Information</h3>

        <div style={styles.field}>
          <label style={styles.label}>Skills I Can Teach</label>

          {isEditing ? (
            <input
              name="teachSkills"
              value={profile.teachSkills}
              onChange={handleChange}
              style={styles.input}
              placeholder="HTML, CSS, JavaScript"
            />
          ) : (
            <p style={styles.value}>
              {profile.teachSkills || "Not added"}
            </p>
          )}
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Skills I Want to Learn</label>

          {isEditing ? (
            <input
              name="learnSkills"
              value={profile.learnSkills}
              onChange={handleChange}
              style={styles.input}
              placeholder="React JS, Python"
            />
          ) : (
            <p style={styles.value}>
              {profile.learnSkills || "Not added"}
            </p>
          )}
        </div>

        {isEditing && (
          <p style={{ color: "#64748b", fontSize: "13px" }}>
            Multiple skills enter karne ke liye comma (,) use karo.
          </p>
        )}

        {message && (
          <p style={{
            color: message.includes("successfully") ? "green" : "red",
            marginTop: "15px"
          }}>
            {message}
          </p>
        )}

        {/* Buttons */}
        <div style={styles.buttonGroup}>
          {isEditing ? (
            <>
              <button
                style={styles.saveButton}
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                style={styles.cancelButton}
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              style={styles.editButton}
              onClick={() => {
                setMessage("");
                setIsEditing(true);
              }}
            >
              Edit Profile
            </button>
          )}
        </div>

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

  profileCard: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
    maxWidth: "900px",
    margin: "auto",
  },

  profileTop: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    backgroundColor: "#2563eb",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    fontWeight: "bold",
  },

  name: {
    margin: "0 0 5px 0",
    color: "#1f2937",
  },

  subtitle: {
    color: "#777",
    margin: 0,
  },

  line: {
    border: "none",
    borderTop: "1px solid #e5e7eb",
    margin: "25px 0",
  },

  sectionTitle: {
    color: "#2563eb",
    marginBottom: "20px",
  },

  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "20px",
  },

  field: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    color: "#666",
    fontSize: "14px",
    marginBottom: "8px",
  },

  value: {
    color: "#222",
    fontWeight: "bold",
    margin: 0,
    padding: "10px",
    backgroundColor: "#f8fafc",
    borderRadius: "6px",
  },

  input: {
    width: "100%",
    padding: "11px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    boxSizing: "border-box",
    fontSize: "14px",
  },

  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "25px",
    flexWrap: "wrap",
  },

  editButton: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  saveButton: {
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  cancelButton: {
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default MyProfile;