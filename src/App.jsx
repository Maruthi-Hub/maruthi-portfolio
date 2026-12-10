import './App.css';
import { useState, useEffect, useRef } from 'react';

function App() {
  const [firstLine, setFirstLine] = useState('');
const [secondLine, setSecondLine] = useState('');

useEffect(() => {
  const firstText = 'Turning Data Into';
  const secondText = 'Meaningful Insights.';

  let i = 0;
  let j = 0;
  let secondTimer;
  let startSecondTimer;

  setFirstLine('');
  setSecondLine('');

  const firstTimer = setInterval(() => {
    i++;
    setFirstLine(firstText.slice(0, i));

    if (i >= firstText.length) {
      clearInterval(firstTimer);

      startSecondTimer = setTimeout(() => {
        secondTimer = setInterval(() => {
          j++;
          setSecondLine(secondText.slice(0, j));

          if (j >= secondText.length) {
            clearInterval(secondTimer);
          }
        }, 75);
      }, 350);
    }
  }, 75);

  return () => {
    clearInterval(firstTimer);
    clearInterval(secondTimer);
    clearTimeout(startSecondTimer);
  };
}, []);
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

          <h2 className="typewriter-heading">
  <span>Turning Data Into</span>
  <span className="typing-blue">Meaningful Insights.</span>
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

     {/* Projects Section */}
<section className="projects-section" id="projects">

  <div className="section-heading">
    <span>MY WORK</span>
    <h2>Featured Projects.</h2>
    <p>Turning data into meaningful business insights.</p>
  </div>

  <div className="projects-grid">

    <div className="project-card">
      <span>01 / DATA ANALYTICS</span>
      <h3>Zomato Data Analysis</h3>
      <p>
        Analyzed restaurant data to identify customer preferences,
        ratings, pricing patterns and business trends.
      </p>
      <div className="project-tools">
        Excel · SQL · Power BI · Tableau
      </div>
    </div>

    <div className="project-card">
      <span>02 / BUSINESS INTELLIGENCE</span>
      <h3>MIS Dashboard</h3>
      <p>
        Developed reporting dashboards to track operational
        performance, KPIs and business progress.
      </p>
      <div className="project-tools">
        Excel · Power BI · Google Sheets
      </div>
    </div>

    <div className="project-card">
      <span>03 / DATA VISUALIZATION</span>
      <h3>Sales Performance Analysis</h3>
      <p>
        Analyzed sales performance and created visual reports
        to identify trends and key business metrics.
      </p>
      <div className="project-tools">
        Excel · SQL · Power BI
      </div>
    </div>

  </div>

</section>

      {/* Footer */}
      <footer>
        <p>© 2026 Maruthi. All rights reserved.</p>
        <p>Designed with purpose. Built with passion.</p>
      </footer>

    </div>
  );
}

function AnalyticsVisual() {
  const [animationKey, setAnimationKey] = useState(0);
  const chartRef = useRef(null);
  const wasVisible = useRef(false);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;

        if (isVisible && !wasVisible.current) {
          setAnimationKey((key) => key + 1);
        }

        wasVisible.current = isVisible;
      },
      { threshold: 0.3 }
    );

    observer.observe(chart);

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: 'EXCEL', height: 170, color: '#21A366', logo: 'excel' },
    { name: 'SQL', height: 110, color: '#00A6D6', logo: 'sql' },
    { name: 'POWER BI', height: 135, color: '#F2C811', logo: 'powerbi' },
    { name: 'PYTHON', height: 110, color: '#3776AB', logo: 'python' },
    { name: 'ANALYSIS', height: 165, color: '#8B5CF6', logo: 'analysis' },
  ];

  const logos = {
    excel: (
      <svg viewBox="0 0 48 48">
        <rect x="4" y="5" width="40" height="38" rx="5" fill="#21A366" />
        <path d="M13 14L20 24L13 34H19L23 28L27 34H33L26 24L33 14H27L23 20L19 14Z" fill="white" />
      </svg>
    ),
    sql: (
      <svg viewBox="0 0 48 48">
        <ellipse cx="24" cy="11" rx="17" ry="7" fill="#00A6D6" />
        <path d="M7 11V35C7 39 41 39 41 35V11" fill="#00A6D6" />
        <path d="M7 20C7 25 41 25 41 20M7 28C7 33 41 33 41 28" fill="none" stroke="white" strokeWidth="2" />
      </svg>
    ),
    powerbi: (
      <svg viewBox="0 0 48 48">
        <rect x="5" y="25" width="9" height="17" rx="2" fill="#F2C811" />
        <rect x="18" y="15" width="9" height="27" rx="2" fill="#F2C811" />
        <rect x="31" y="6" width="9" height="36" rx="2" fill="#F2C811" />
      </svg>
    ),
    python: (
      <svg viewBox="0 0 48 48">
        <path d="M24 4C14 4 14 9 14 14V20H28V23H9C4 23 4 29 4 34C4 40 9 44 15 44H21V36C21 31 25 28 30 28H36V14C36 7 31 4 24 4Z" fill="#3776AB" />
        <path d="M24 44C34 44 34 39 34 34V28H20V25H39C44 25 44 19 44 14C44 8 39 4 33 4H27V12C27 17 23 20 18 20H12V34C12 41 17 44 24 44Z" fill="#FFD43B" />
      </svg>
    ),
    analysis: (
      <svg viewBox="0 0 48 48">
        <path d="M7 38V27H15V38M20 38V17H28V38M33 38V7H41V38" fill="#8B5CF6" />
        <path d="M7 20L19 13L27 17L41 5" stroke="#8B5CF6" strokeWidth="3" fill="none" />
      </svg>
    ),
  };

  return (
    <div className="skill-visual" ref={chartRef}>
      <div key={animationKey} className="skill-visual-inner">

        {skills.map((skill, index) => (
          <div className="skill-bar-column" key={skill.name}>

            <div className="skill-bar-track">
              <div
                className="skill-bar-fill"
                style={{
                  height: `${skill.height}px`,
                  background: skill.color,
                  boxShadow: `0 0 12px ${skill.color}, 0 0 25px ${skill.color}66`,
                  animationDelay: `${index * 0.4}s`,
                }}
              >
                <div className="skill-logo">
                  {logos[skill.logo]}
                </div>
              </div>
            </div>

            <span>{skill.name}</span>

          </div>
        ))}

      </div>
    </div>
  );
}

export default App;
