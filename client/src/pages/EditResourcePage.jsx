
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditResourcePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "Women Rights",
    description: "",
    contactNumber: "",
    websiteLink: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/resources/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load resource.");
        }

        const resource = data.resource;

        if (!resource) {
          throw new Error("Resource details were not found.");
        }

        setFormData({
          title: resource.title || "",
          category: resource.category || "Women Rights",
          description: resource.description || "",
          contactNumber: resource.contactNumber || "",
          websiteLink: resource.websiteLink || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/resources/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update resource.");
      }

      alert("Resource updated successfully!");
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-form-page">Loading resource...</div>;
  }

  return (
    <div className="admin-form-page">
      <Link to="/admin-dashboard" className="back-home">
        ← Back to Dashboard
      </Link>

      <div className="admin-form-card">
        <p className="small-heading">RESOURCE MANAGEMENT</p>
        <h1>Edit Resource</h1>
        <p>Update the resource information below.</p>

        <form onSubmit={handleSubmit}>
          <label>Resource Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Women Rights">Women's Rights</option>
            <option value="Government Schemes">Government Schemes</option>
            <option value="Helplines">Helplines</option>
            <option value="Support Organizations">Support Organizations</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <label>Contact Number</label>
          <input
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
          />

          <label>Website Link</label>
          <input
            type="url"
            name="websiteLink"
            value={formData.websiteLink}
            onChange={handleChange}
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Update Resource"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditResourcePage;
