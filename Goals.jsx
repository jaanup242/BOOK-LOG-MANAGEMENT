import { Link } from "react-router-dom";
import { useState } from "react";

function Goals() {

  const [goal, setGoal] = useState("");

  const [goals, setGoals] = useState([
    {
      title: "Finish Atomic Habits",
      progress: 70
    },
    {
      title: "Complete Ikigai",
      progress: 45
    }
  ]);

  const addGoal = () => {

    if (goal.trim() !== "") {

      setGoals([
        ...goals,
        {
          title: goal,
          progress: 0
        }
      ]);

      setGoal("");

    }

  };

  return (

    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#fbcfe8,#f5d0fe,#ede9fe)"
      }}
    >

      <Link
        to="/dashboard"
        style={{
          color: "#7c3aed",
          fontWeight: "bold",
          textDecoration: "none"
        }}
      >
        ← Back to Dashboard
      </Link>

      {/* Banner */}

      <div
        style={{
          background:
            "linear-gradient(135deg,#ec4899,#8b5cf6)",
          color: "white",
          padding: "35px",
          borderRadius: "25px",
          marginTop: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
        }}
      >

        <h1>🎯 Reading Goals</h1>

        <p style={{ marginTop: "10px" }}>
          Stay focused and complete your reading targets.
        </p>

      </div>

      {/* Stats */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        <div style={statCard}>
          <h3>🎯 Goals</h3>
          <h1>{goals.length}</h1>
        </div>

        <div style={statCard}>
          <h3>📚 Active</h3>
          <h1>{goals.length}</h1>
        </div>

        <div style={statCard}>
          <h3>🌸 Motivation</h3>
          <h1>100%</h1>
        </div>

      </div>

      {/* Add Goal */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginTop: "30px"
        }}
      >

        <input
          type="text"
          placeholder="Enter your goal"
          value={goal}
          onChange={(e) =>
            setGoal(e.target.value)
          }
          style={inputGoal}
        />

        <button
          onClick={addGoal}
          style={goalButton}
        >
          Add Goal
        </button>

      </div>

      {/* Motivation */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginTop: "30px"
        }}
      >

        <h2 style={{ color: "#8b5cf6" }}>
          🌸 Daily Motivation
        </h2>

        <p style={{ marginTop: "10px" }}>
          Small progress every day creates big results.
        </p>

      </div>

      {/* Goal Cards */}

      <div style={{ marginTop: "35px" }}>

        {goals.map((item, index) => (

          <div
            key={index}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "22px",
              marginBottom: "25px",
              boxShadow:
                "0 8px 20px rgba(0,0,0,0.08)"
            }}
          >

            <h2 style={{ color: "#8b5cf6" }}>
              📚 {item.title}
            </h2>

            <p style={{ marginTop: "10px" }}>
              📖 In Progress
            </p>

            <div
              style={{
                background: "#e9d5ff",
                height: "12px",
                borderRadius: "20px",
                marginTop: "15px"
              }}
            >

              <div
                style={{
                  width: item.progress + "%",
                  height: "12px",
                  borderRadius: "20px",
                  background:
                    "linear-gradient(135deg,#ec4899,#8b5cf6)"
                }}
              />

            </div>

            <p
              style={{
                marginTop: "10px",
                color: "#7c3aed",
                fontWeight: "bold"
              }}
            >
              {item.progress}% Complete
            </p>

            <p
              style={{
                marginTop: "10px",
                color: "#6b7280"
              }}
            >
              🌟 Keep going! You're doing amazing.
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

const statCard = {
  background: "white",
  padding: "25px",
  borderRadius: "20px",
  boxShadow:
    "0 8px 20px rgba(0,0,0,0.08)"
};

const inputGoal = {
  padding: "14px",
  width: "300px",
  borderRadius: "12px",
  border: "1px solid #ccc",
  marginRight: "10px"
};

const goalButton = {
  padding: "14px 22px",
  background:
    "linear-gradient(135deg,#ec4899,#8b5cf6)",
  color: "white",
  border: "none",
  borderRadius: "12px",
  cursor: "pointer"
};

export default Goals;