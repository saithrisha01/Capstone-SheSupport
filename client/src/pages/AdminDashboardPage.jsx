
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "https://capstone-shesupport.onrender.com/api";

function AdminDashboardPage() {
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("adminToken");

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/resources`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load resources."
        );
      }

      setResources(data.resources || []);

    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin-login");
      return;
    }

    fetchResources();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/resources/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete resource."
        );
      }

      setResources((previous) =>
        previous.filter((item) => item._id !== id)
      );

      alert("Resource deleted successfully!");

    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  return (
    <div className="admin-dashboard">

      <header className="dashboard-header">
        <Link to="/" className="logo">
          🌸 SheSupport
        </Link>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        <p className="small-heading">
          ADMINISTRATION
        </p>

        <h1>Admin Dashboard</h1>

        <p className="dashboard-description">
          Manage women support and awareness resources.
        </p>

        <div className="dashboard-summary">

          <div className="summary-card">
            <span>📚</span>
            <h2>{resources.length}</h2>
            <p>Total Resources</p>
          </div>

          <div className="summary-card">
            <span>⚖️</span>
            <h2>
              {resources.filter(
                (item) => item.category === "Women Rights"
              ).length}
            </h2>
            <p>Women's Rights</p>
          </div>

          <div className="summary-card">
            <span>📞</span>
            <h2>
              {resources.filter(
                (item) => item.category === "Helplines"
              ).length}
            </h2>
            <p>Helplines</p>
          </div>

        </div>

        <div className="dashboard-resource-heading">

          <h2>Manage Resources</h2>

          <button
            className="add-resource-btn"
            onClick={() =>
              navigate("/admin-add-resource")
            }
          >
            + Add Resource
          </button>

        </div>

        {loading && (
          <p>Loading resources...</p>
        )}

        {error && (
          <p className="login-error">{error}</p>
        )}

        {!loading && !error && resources.length === 0 && (
          <div className="empty-resources">
            <span>🌸</span>
            <h3>No Resources Added Yet</h3>
            <p>
              Use Add Resource to create your first resource.
            </p>
          </div>
        )}

        <div className="dashboard-resource-list">

          {resources.map((resource) => (
            <article
              className="dashboard-resource-card"
              key={resource._id}
            >

              <div>

                <span className="resource-category-label">
                  {resource.category}
                </span>

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

              </div>

              <div className="dashboard-actions">

                <button
                  onClick={() =>
                    navigate(
                      `/admin-edit-resource/${resource._id}`
                    )
                  }
                  className="edit-btn"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(resource._id)
                  }
                  className="delete-btn"
                >
                  Delete
                </button>

              </div>

            </article>
          ))}

        </div>

      </main>

    </div>
  );
}

export default AdminDashboardPage;
