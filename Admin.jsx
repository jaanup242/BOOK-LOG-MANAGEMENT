
import "./Dashboard.css";

function Admin() {

  const deleteReview = () => {
    alert("Review Deleted Successfully!");
  };

  const logout = () => {
    window.location.href = "/";
  };

  return (

    <div className="dashboard">

      <main
        className="main-content"
        style={{ width: "100%" }}
      >

        <h1>🛠️ Admin Dashboard</h1>

        <br />

        <div className="card-container">

          <div className="card purple-card">
            <h3>👥 Total Users</h3>
            <p>25</p>
          </div>

          <div className="card blue-card">
            <h3>📚 Total Books</h3>
            <p>180</p>
          </div>

          <div className="card pink-card">
            <h3>⭐ Reviews</h3>
            <p>64</p>
          </div>

        </div>

        <div className="table-box">

          <h2>👥 Registered Users</h2>

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Jaanu</td>
                <td>jaanu@gmail.com</td>
              </tr>

              <tr>
                <td>Reader 1</td>
                <td>reader1@gmail.com</td>
              </tr>

            </tbody>

          </table>

        </div>

        <div className="favorites-box">

          <h2>📚 Books Added</h2>

          <div className="favorite-books">

            <div className="favorite-card">
              Atomic Habits
            </div>

            <div className="favorite-card">
              Ikigai
            </div>

            <div className="favorite-card">
              Deep Work
            </div>

          </div>

        </div>

        <div className="achievement-box">

          <h2>⚙️ Admin Actions</h2>

          <div className="badges">

            <span
              onClick={deleteReview}
              style={{ cursor: "pointer" }}
            >
              ❌ Delete Review
            </span>

            <span>
              📊 View Statistics
            </span>

            <span>
              ⚙️ Manage Settings
            </span>

            <span
              onClick={logout}
              style={{ cursor: "pointer" }}
            >
              🚪 Logout
            </span>

          </div>

        </div>

      </main>

    </div>

  );

}

export default Admin;

