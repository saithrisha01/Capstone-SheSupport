
import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <div className="about-us-page">

      <header className="about-us-header">
        <Link to="/" className="about-back-link">
          ← Back to Home
        </Link>

        <p className="about-eyebrow">GET TO KNOW US</p>

        <h1>About SheSupport</h1>

        <p className="about-subtitle">
          Empowering women through awareness, knowledge and support.
        </p>
      </header>

      <main className="about-us-content">

        <section className="about-intro-card">
          <div className="about-icon">🌸</div>

          <h2>Welcome to SheSupport</h2>

          <p>
            SheSupport is a women support and awareness platform
            created to make important information easily accessible.
            We bring together information about women's rights,
            government schemes, helplines and support organizations
            in one place.
          </p>
        </section>

        <section className="about-values-section">

          <div className="about-section-heading">
            <p>WHAT WE STAND FOR</p>
            <h2>Our Commitment to Women</h2>
          </div>

          <div className="about-values-grid">

            <article className="about-value-card">
              <div className="about-value-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To provide women with reliable information,
                awareness and resources that help them understand
                their rights and access available support.
              </p>
            </article>

            <article className="about-value-card">
              <div className="about-value-icon">💜</div>
              <h2>Our Vision</h2>
              <p>
                To create a society where every woman feels
                informed, confident, safe and empowered to
                build her future.
              </p>
            </article>

            <article className="about-value-card">
              <div className="about-value-icon">🤝</div>
              <h2>Our Purpose</h2>
              <p>
                To connect women with useful resources,
                support services and awareness information
                through a simple digital platform.
              </p>
            </article>

          </div>
        </section>

        <section className="about-cta-section">
          <h2>Knowledge Creates Empowerment</h2>

          <p>
            Explore information and support available through SheSupport.
          </p>

          <Link to="/resources" className="about-explore-button">
            Explore Resources →
          </Link>
        </section>

      </main>
    </div>
  );
}

export default AboutPage;
