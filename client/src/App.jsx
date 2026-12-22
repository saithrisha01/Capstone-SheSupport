
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import CategoryPage from "./pages/CategoryPage";
import AboutPage from "./pages/AboutPage";
import ResourcesPage from "./pages/ResourcesPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AddResourcePage from "./pages/AddResourcePage";
import EditResourcePage from "./pages/EditResourcePage";

// Protect admin-only pages
function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("adminToken");

  return token ? children : <Navigate to="/admin-login" replace />;
}

function Home() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          SheSupport
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/women-rights">Women's Rights</Link>
          <Link to="/schemes">Schemes</Link>
          <Link to="/helplines">Helplines</Link>
          <Link to="/organizations">Organizations</Link>
          <Link to="/admin-login">Admin</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">EMPOWER • SUPPORT • INSPIRE</p>
          <h1>
            Empowering Women.
            <br />
            Building a Better Tomorrow.
          </h1>
          <p>
            Discover women's rights, government schemes, emergency
            helplines and support organizations in one place.
          </p>
          <Link to="/resources" className="hero-button">
            Explore Resources
          </Link>
        </div>
      </section>

      <section className="about-section">
        <p className="section-label">ABOUT SHESUPPORT</p>
        <h2>Knowledge is the First Step Towards Empowerment</h2>
        <p>
          SheSupport is a women support and awareness portal created
          to provide easy access to important information, support
          services and opportunities for women.
        </p>
        <Link to="/about" className="section-button">
          Learn More
        </Link>
      </section>

      <section className="resources-section">
        <p className="section-label">EXPLORE OUR PORTAL</p>
        <h2>Explore Support & Information</h2>
        <p>
          Find the information and support you need through our
          resource categories.
        </p>

        <div className="resource-grid">
          <Link to="/women-rights" className="resource-card">
            <span>⚖️</span>
            <h3>Women's Rights</h3>
            <p>Learn about women's legal rights and protections.</p>
          </Link>

          <Link to="/schemes" className="resource-card">
            <span>🏛️</span>
            <h3>Government Schemes</h3>
            <p>Discover government schemes and opportunities.</p>
          </Link>

          <Link to="/helplines" className="resource-card">
            <span>☎️</span>
            <h3>Helplines</h3>
            <p>Find important emergency and support contacts.</p>
          </Link>

          <Link to="/organizations" className="resource-card">
            <span>🤝</span>
            <h3>Support Organizations</h3>
            <p>Connect with organizations providing assistance.</p>
          </Link>
        </div>

        <Link to="/resources" className="section-button">
          View All Resources
        </Link>
      </section>

      <footer className="footer">
        <h2>SheSupport</h2>
        <p>Empowering Women Through Awareness and Support.</p>
        <p>© 2026 SheSupport. All Rights Reserved.</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resources" element={<ResourcesPage />} />

        <Route path="/women-rights" element={<CategoryPage />} />
        <Route path="/schemes" element={<CategoryPage />} />
        <Route path="/helplines" element={<CategoryPage />} />
        <Route path="/organizations" element={<CategoryPage />} />

        {/* Public admin login */}
        <Route path="/admin-login" element={<AdminLoginPage />} />

        {/* Protected admin pages */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboardPage />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin-add-resource"
          element={
            <ProtectedAdminRoute>
              <AddResourcePage />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin-edit-resource/:id"
          element={
            <ProtectedAdminRoute>
              <EditResourcePage />
            </ProtectedAdminRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
