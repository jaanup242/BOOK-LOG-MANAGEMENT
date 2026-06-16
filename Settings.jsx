import { Link } from "react-router-dom";
import { useState } from "react";

function Settings({ darkMode, setDarkMode }) {

  const [notifications, setNotifications] = useState(true);

  const [username, setUsername] = useState("Jaanvii");

  const [profilePic, setProfilePic] = useState(null);

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if(file){

      setProfilePic(URL.createObjectURL(file));

    }

  };

  return (

    <div
      style={{
        padding:"30px",
        minHeight:"100vh",
        background: darkMode
        ? "#111827"
        : "linear-gradient(135deg,#fde68a,#fca5a5,#f9a8d4)",

        color: darkMode ? "white" : "black"
      }}
    >

      <Link
        to="/dashboard"
        style={{
          color: darkMode ? "white" : "#4338ca"
        }}
      >
        ← Back to Dashboard
      </Link>

      {/* Banner */}

      <div
        style={{
          background:
          "linear-gradient(135deg,#f59e0b,#ef4444)",

          color:"white",
          padding:"35px",
          borderRadius:"25px",
          marginTop:"20px"
        }}
      >

        <h1>⚙️ Settings</h1>

        <p style={{marginTop:"10px"}}>
          Customize your BookTrack experience.
        </p>

      </div>

      {/* Profile */}

      <div
        style={{
          background: darkMode ? "#1f2937" : "white",
          padding:"30px",
          borderRadius:"22px",
          marginTop:"35px",
          boxShadow:"0 8px 20px rgba(0,0,0,0.08)"
        }}
      >

        <div
          style={{
            display:"flex",
            alignItems:"center",
            gap:"20px",
            flexWrap:"wrap"
          }}
        >

          {/* Profile Pic */}

          <div>

            {profilePic ? (

              <img
                src={profilePic}
                alt="Profile"
                style={{
                  width:"90px",
                  height:"90px",
                  borderRadius:"50%",
                  objectFit:"cover"
                }}
              />

            ) : (

              <div
                style={{
                  width:"90px",
                  height:"90px",
                  borderRadius:"50%",
                  background:"#7c3aed",
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center",
                  color:"white",
                  fontSize:"34px"
                }}
              >

                👤

              </div>

            )}

          </div>

          {/* User Info */}

          <div>

            <h2>{username}</h2>

            <p style={{marginTop:"8px"}}>
              Passionate Reader 📚
            </p>

            <input
              type="file"
              onChange={handleImageChange}
              style={{marginTop:"15px"}}
            />

          </div>

        </div>

      </div>

      {/* Cards */}

      <div
        style={{
          display:"grid",
          gridTemplateColumns:
          "repeat(auto-fit,minmax(250px,1fr))",

          gap:"20px",
          marginTop:"35px"
        }}
      >

        {/* Username */}

        <div style={cardStyle(darkMode)}>

          <h3>👤 Change Username</h3>

          <input
            type="text"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }

            style={{
              marginTop:"15px",
              padding:"12px",
              width:"100%",
              borderRadius:"12px",
              border:"1px solid #ccc"
            }}
          />

        </div>

        {/* Dark Mode */}

        <div style={cardStyle(darkMode)}>

          <h3>🌙 Dark Mode</h3>

          <p style={{marginTop:"10px"}}>
            Toggle dark theme for all pages.
          </p>

          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }

            style={{
              marginTop:"20px",
              padding:"14px 20px",
              border:"none",
              borderRadius:"14px",
              background:
              "linear-gradient(135deg,#4338ca,#7c3aed)",

              color:"white",
              cursor:"pointer"
            }}
          >

            {darkMode
              ? "Disable Dark Mode"
              : "Enable Dark Mode"}

          </button>

        </div>

        {/* Notifications */}

        <div style={cardStyle(darkMode)}>

          <h3>🔔 Notifications</h3>

          <p style={{marginTop:"10px"}}>
            Enable reading reminders.
          </p>

          <div style={{marginTop:"20px"}}>

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

            <span style={{marginLeft:"10px"}}>

              {notifications
                ? "Enabled"
                : "Disabled"}

            </span>

          </div>

        </div>

        {/* Stats */}

        <div style={cardStyle(darkMode)}>

          <h3>📊 Reading Stats</h3>

          <p style={{marginTop:"15px"}}>
            Books Completed: 12
          </p>

          <p style={{marginTop:"10px"}}>
            Reading Streak: 8 Days 🔥
          </p>

          <p style={{marginTop:"10px"}}>
            Hours Read: 64 hrs
          </p>

        </div>

      </div>

    </div>

  );
}

const cardStyle = (darkMode) => ({
  background: darkMode ? "#1f2937" : "white",
  padding:"25px",
  borderRadius:"22px",
  boxShadow:"0 8px 20px rgba(0,0,0,0.08)"
});

export default Settings;