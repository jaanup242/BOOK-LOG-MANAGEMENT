
import "./Dashboard.css";
import { Link } from "react-router-dom";

function Dashboard() {

  const logout = () => {

    alert("Logged Out!");

    window.location.href = "/";

  };

  return (

    <div className="dashboard">

      <aside className="sidebar">

        <h2>📚 BookTrack</h2>

        <ul>

          <li className="active">
            <Link to="/dashboard">🏠 Dashboard</Link>
          </li>

          <li>
            <Link to="/books">📚 My Books</Link>
          </li>

          <li>
            <Link to="/goals">🎯 Reading Goals</Link>
          </li>

          <li>
            <Link to="/progress">📈 Progress</Link>
          </li>

          <li>
            <Link to="/settings">⚙️ Settings</Link>
          </li>

          <li>
            <Link to="/admin">🛠️ Admin Panel</Link>
          </li>

        </ul>

      </aside>

      <main className="main-content">

        <div className="dashboard-banner">

          <div className="banner-left">

            <h1>🌸 Welcome Back!</h1>

            <p>
              Continue your reading journey today
              and discover new worlds through books.
            </p>

            <div className="reading-tip">

              <h3>☕ Reading Tip</h3>

              <p>
                Reading just 20 pages a day can help
                you finish over 12 books a year.
              </p>

            </div>

          </div>

          <div className="banner-right">

            <img
              src="https://cdn-icons-png.flaticon.com/512/4207/4207247.png"
              alt="Reading"
              className="reading-image"
            />

          </div>

          <button onClick={logout}>
            Logout
          </button>

        </div>

        <div className="card-container">

          <div className="card purple-card">

            <h3>Total Books</h3>

            <p>48</p>

          </div>

          <div className="card blue-card">

            <h3>Completed</h3>

            <p>21</p>

          </div>

          <div className="card pink-card">

            <h3>Currently Reading</h3>

            <p>4</p>

          </div>

        </div>

        <div className="favorites-box">

          <h2>⭐ Favorite Reads</h2>

          <div className="favorite-books">

            <div className="favorite-card">
              📖 Atomic Habits
            </div>

            <div className="favorite-card">
              🌸 Ikigai
            </div>

            <div className="favorite-card">
              ☕ Deep Work
            </div>

          </div>

        </div>

        <div className="quote-box">

          <h2>📖 Quote of the Day</h2>

          <p>
            “A reader lives a thousand lives before he dies.”
          </p>

        </div>

        <div className="achievement-box">

          <h2>🏆 Reading Journey</h2>

          <div className="badges">

            <span>📚 First Book</span>

            <span>⭐ Favorite Reader</span>

            <span>🔥 Reading Streak</span>

            <span>🎯 Goal Setter</span>

          </div>

        </div>

        <div className="table-box">

          <h2>📚 Recent Reading Logs</h2>

          <table>

            <thead>

              <tr>

                <th>Book</th>
                <th>Author</th>
                <th>Progress</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td>Atomic Habits</td>
                <td>James Clear</td>
                <td>100%</td>

                <td>
                  <span className="completed">
                    Completed
                  </span>
                </td>

              </tr>

              <tr>

                <td>Ikigai</td>
                <td>Hector Garcia</td>
                <td>45%</td>

                <td>
                  <span className="reading">
                    Reading
                  </span>
                </td>

              </tr>

              <tr>

                <td>The Silent Patient</td>
                <td>Alex Michaelides</td>
                <td>70%</td>

                <td>
                  <span className="reading">
                    Reading
                  </span>
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </main>

    </div>

  );

}

export default Dashboard;

