
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddResourcePage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "Women Rights",
    description: "",
    contactNumber: "",
    websiteLink: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/resources", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add resource.");
      }

      alert("Resource added successfully!");
      navigate("/admin-dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-form-page">

      <div className="admin-form-navigation">
        <Link to="/" className="form-home-link">
          🌸 SheSupport
        </Link>

        <Link to="/admin-dashboard" className="back-home">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="admin-form-card">
        <p className="small-heading">RESOURCE MANAGEMENT</p>

        <h1>Add New Resource</h1>

        <p>Enter the details of the resource below.</p>

        <form onSubmit={handleSubmit}>
          <label>Resource Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter resource title"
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
            placeholder="Enter resource description"
            rows="5"
            required
          />

          <label>Contact Number</label>
          <input
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="Enter contact number"
          />

          <label>Website Link</label>
          <input
            type="url"
            name="websiteLink"
            value={formData.websiteLink}
            onChange={handleChange}
            placeholder="https://example.com"
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Resource"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddResourcePage;
