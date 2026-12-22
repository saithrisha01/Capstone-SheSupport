
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const categories = {
  "/women-rights": "Women Rights",
  "/schemes": "Government Schemes",
  "/helplines": "Helplines",
  "/organizations": "Support Organizations",
};

function CategoryPage() {
  const location = useLocation();
  const category = categories[location.pathname];

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/resources"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load resources.");
        }

        setResources(
          (data.resources || []).filter(
            (item) => item.category === category
          )
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (category) {
      fetchResources();
    } else {
      setLoading(false);
    }
  }, [category]);

  if (!category) {
    return (
      <div className="content-page">
        <h1>Category Not Found</h1>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="content-page">
      <div className="page-heading">
        <Link to="/" className="page-back">
          ← Back to Home
        </Link>

        <p className="page-label">EXPLORE SHESUPPORT</p>
        <h1>{category}</h1>
        <p>
          Discover useful information, guidance and support related
          to {category.toLowerCase()}.
        </p>
      </div>

      {loading && <p className="page-message">Loading resources...</p>}

      {error && <p className="page-message error-message">{error}</p>}

      {!loading && !error && (
        <>
          <p className="resource-count">
            {resources.length} resources available
          </p>

          {resources.length === 0 ? (
            <div className="empty-state">
              <div>🌸</div>
              <h2>No Resources Available Yet</h2>
              <p>
                The administrator can add resources to this category.
              </p>
              <Link to="/resources" className="page-button">
                View All Resources
              </Link>
            </div>
          ) : (
            <div className="resource-cards">
              {resources.map((resource) => (
                <article className="resource-item" key={resource._id}>
                  <span className="resource-tag">{category}</span>

                  <h2>{resource.title}</h2>

                  <p>{resource.description}</p>

                  {resource.contactNumber && (
                    <p>
                      <strong>Contact:</strong>{" "}
                      {resource.contactNumber}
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

export default CategoryPage;
