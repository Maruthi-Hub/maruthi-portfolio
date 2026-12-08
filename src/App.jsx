import './App.css';

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">

        <a href="#home" className="logo">
  MARUTH<span className="logo-i">
    I<span className="logo-dot"></span>
  </span>
</a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Connect ↗
        </a>

      </nav>

      {/* Hero Section */}
      <main className="hero" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            DATA ANALYTICS PROFESSIONAL
          </div>

          <p className="greeting">Hello, I'm</p>

          <h1>
            Maruthi<span>.</span>
          </h1>

          <h2>
            Turning Data Into <br />
            <span>Meaningful Insights.</span>
          </h2>
          <AnalyticsVisual />

          <p className="description">
            I'm a Data Analyst and MIS Professional passionate about
            transforming complex data into meaningful insights through
            analytics, visualization, and reporting.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>

          </div>

          <div className="social-links">

            <span>CONNECT WITH ME</span>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>

        </div>

        {/* Profile Image */}
        <div className="hero-image">

          <div className="image-background"></div>

          <img
            src="/Images/maruthi.webp"
            alt="Maruthi - Data Analyst"
          />

          <div className="image-label">
            <span>01 / PROFILE</span>
            <strong>Data Analyst & MIS Professional</strong>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 Maruthi. All rights reserved.</p>
        <p>Designed with purpose. Built with passion.</p>
      </footer>

    </div>
  );
}

function AnalyticsVisual() {
  const bars = [
    { skill: 'EXCEL', height: 45 },
    { skill: 'SQL', height: 65 },
    { skill: 'POWER BI', height: 85 },
    { skill: 'PYTHON', height: 105 },
    { skill: 'ANALYSIS', height: 125 },
  ];

  return (
  <div className="bar-analytics">
    <div className="bar-header">
      <div>
        <h3>Technical Skills</h3>
      </div>
      <span className="bar-badge">5 CORE SKILLS</span>
    </div>

    <div className="bar-chart">
      {bars.map((bar, index) => (
        <div className="bar-column" key={bar.skill}>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{
                height: `${bar.height}%`,
                animationDelay: `${index * 0.3}s`,
              }}
            />
          </div>
          <span>{bar.skill}</span>
        </div>
      ))}
    </div>
  </div>
);

}

export default App;