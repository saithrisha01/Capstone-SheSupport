
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ResourcesPage() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
"https://capstone-shesupport.onrender.com/api/resources"        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load resources.");
        }

        setResources(data.resources || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || resource.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="content-page">
      <div className="page-heading">
        <Link to="/" className="page-back">
          ← Back to Home
        </Link>

        <p className="page-label">DISCOVER AND LEARN</p>
        <h1>Explore Resources</h1>
        <p>
          Find useful information, services and support for women
          in one place.
        </p>
      </div>

      <div className="resource-toolbar">
        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Women Rights">Women's Rights</option>
          <option value="Government Schemes">Government Schemes</option>
          <option value="Helplines">Helplines</option>
          <option value="Support Organizations">
            Support Organizations
          </option>
        </select>
      </div>

      {loading && <p className="page-message">Loading resources...</p>}

      {error && <p className="page-message error-message">{error}</p>}

      {!loading && !error && (
        <>
          <p className="resource-count">
            Showing {filteredResources.length} resources
          </p>

          {filteredResources.length === 0 ? (
            <div className="empty-state">
              <div>🌸</div>
              <h2>No Resources Found</h2>
              <p>
                Try another search or category. Resources can also be
                added by the administrator.
              </p>
            </div>
          ) : (
            <div className="resource-cards">
              {filteredResources.map((resource) => (
                <article className="resource-item" key={resource._id}>
                  <span className="resource-tag">
                    {resource.category}
                  </span>

                  <h2>{resource.title}</h2>
                  <p>{resource.description}</p>

                  {resource.contactNumber && (
                    <p>
                      <strong>Contact:</strong> {resource.contactNumber}
                    </p>
                  )}

                  {resource.websiteLink && (
                    <a
                      href={resource.websiteLink}
                      target="_blank"
                      rel="noreferrer"
                      className="resource-link"
                    >
                      Visit Website →
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ResourcesPage;
