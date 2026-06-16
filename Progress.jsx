import { Link } from "react-router-dom";

function Progress({ books = [] }) {

  const completedBooks =
    books.filter(
      (book) => book.progress === 100
    ).length;

  const readingBooks =
    books.filter(
      (book) =>
        book.progress > 0 &&
        book.progress < 100
    ).length;

  const averageProgress = books.length
    ? Math.round(
        books.reduce(
          (sum, book) => sum + book.progress,
          0
        ) / books.length
      )
    : 0;

  return (

    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ede9fe,#ddd6fe,#f5d0fe)"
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
            "linear-gradient(135deg,#7c3aed,#9333ea)",
          color: "white",
          padding: "35px",
          borderRadius: "25px",
          marginTop: "20px"
        }}
      >

        <h1>📈 Reading Progress</h1>

        <p style={{ marginTop: "10px" }}>
          Track your reading achievements and goals.
        </p>

      </div>

      {/* Statistics */}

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
          <h3>📚 Total Books</h3>
          <h1>{books.length}</h1>
        </div>

        <div style={statCard}>
          <h3>✅ Completed</h3>
          <h1>{completedBooks}</h1>
        </div>

        <div style={statCard}>
          <h3>📖 Reading</h3>
          <h1>{readingBooks}</h1>
        </div>

        <div style={statCard}>
          <h3>📊 Average</h3>
          <h1>{averageProgress}%</h1>
        </div>

      </div>

      {/* Motivation */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "22px",
          marginTop: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.08)"
        }}
      >

        <h2 style={{ color: "#7c3aed" }}>
          ☕ Reading Motivation
        </h2>

        <p style={{ marginTop: "10px" }}>
          Every page you read today becomes
          knowledge you keep forever.
        </p>

      </div>

      {/* Achievements */}

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "22px",
          marginTop: "30px",
          boxShadow:
            "0 8px 20px rgba(0,0,0,0.08)"
        }}
      >

        <h2 style={{ color: "#7c3aed" }}>
          🏆 Reading Achievements
        </h2>

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "20px"
          }}
        >

          <span style={badge}>
            📚 First Book
          </span>

          <span style={badge}>
            ⭐ Active Reader
          </span>

          <span style={badge}>
            🔥 Reading Streak
          </span>

          <span style={badge}>
            🎯 Goal Chaser
          </span>

        </div>

      </div>

      {/* Progress Cards */}

      <div style={{ marginTop: "35px" }}>

        {books.length === 0 ? (

          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "22px",
              boxShadow:
                "0 8px 20px rgba(0,0,0,0.08)"
            }}
          >

            <h2>📚 No Books Added Yet</h2>

            <p style={{ marginTop: "10px" }}>
              Add books from the My Books page.
            </p>

          </div>

        ) : (

          books.map((book, index) => (

            <div
              key={index}
              style={{
                background: "white",
                padding: "25px",
                marginBottom: "25px",
                borderRadius: "22px",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,0.08)"
              }}
            >

              <h2 style={{ color: "#7c3aed" }}>
                📚 {book.title}
              </h2>

              <p style={{ marginTop: "10px" }}>
                Progress: {book.progress || 0}%
              </p>

              <div
                style={{
                  width: "100%",
                  background: "#e9d5ff",
                  height: "22px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  marginTop: "15px"
                }}
              >

                <div
                  style={{
                    width:
                      (book.progress || 0) + "%",
                    height: "100%",
                    background:
                      "linear-gradient(135deg,#ec4899,#8b5cf6)"
                  }}
                />

              </div>

              <p
                style={{
                  marginTop: "12px",
                  color: "#6b7280"
                }}
              >
                🌸 Keep going! You're making progress every day.
              </p>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

const statCard = {
  background: "white",
  padding: "25px",
  borderRadius: "22px",
  boxShadow:
    "0 8px 20px rgba(0,0,0,0.08)"
};

const badge = {
  background:
    "linear-gradient(135deg,#fbcfe8,#ddd6fe)",
  padding: "12px 18px",
  borderRadius: "20px",
  color: "#6d28d9",
  fontWeight: "600"
};

export default Progress;