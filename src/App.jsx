import './App.css';
import { useState, useEffect, useRef } from 'react';

function App() {
  const [firstLine, setFirstLine] = useState('');
  const [secondLine, setSecondLine] = useState('');

  // TYPING ANIMATION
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

  // REPEATING SCROLL CARD ANIMATION
  useEffect(() => {
    const cards = document.querySelectorAll(
      '.about-card, .skill-card, .project-card'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('show-card');

            // Restart animation
            void entry.target.offsetWidth;

            entry.target.classList.add('show-card');
          } else {
            entry.target.classList.remove('show-card');
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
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
      
{/* ABOUT SECTION */}
<section className="about-section" id="about">
  <div className="about-container">

    <div className="about-heading">
      <span className="section-label">GET TO KNOW ME</span>
     <h2>About <span>Me<span className="logo-dot"></span></span></h2>
      <p>Turning curiosity into insights and data into decisions.</p>
    </div>

    <div className="about-content">

      <div className="about-text">
        <h3>Beyond the Numbers</h3>

        <p>
          I'm an aspiring Data Analyst with a background in MIS
          and data reporting. I enjoy working with data, identifying
          patterns, and transforming raw information into meaningful
          business insights.
        </p>

        <p>
          I work with tools like Excel, SQL, Power BI, Tableau,
          and Python to analyze data and build insightful reports
          and dashboards.
        </p>

        <p>
          My goal is to continuously improve my analytical skills
          and solve real-world business problems through data.
        </p>
      </div>

      <div className="about-cards">

        <div className="about-card">
         <span className="about-card-icon">
  <svg viewBox="0 0 24 24">
    <path d="M2 9L12 3L22 9L12 15L2 9Z" />
    <path d="M6 12V16C9 19 15 19 18 16V12" />
    <path d="M22 9V15" />
  </svg>
</span>
          <div>
            <h4>Education</h4>
            <p>Pursuing M.Sc. PG at Sri Vani PG College. B.Sc. Graduate of Sri Vivekananda Degree College.</p>
          </div>
        </div>

        <div className="about-card">
          <span className="about-card-icon">
  <svg viewBox="0 0 24 24">
    <path d="M4 20V11H8V20" />
    <path d="M10 20V5H14V20" />
    <path d="M16 20V8H20V20" />
  </svg>
</span>
          <div>
            <h4>Experience</h4>
            <p>2+ years of experience in MIS Operations and 9+ months in Data Analysis.</p>
          </div>
        </div>

        <div className="about-card">
          <span className="about-card-icon">
  <svg viewBox="0 0 24 24">
    <path d="M9 18H15" />
    <path d="M10 22H14" />
    <path d="M8.5 14.5C7 13.3 6 11.7 6 9.5A6 6 0 0 1 18 9.5C18 11.7 17 13.3 15.5 14.5C15 15 15 16 15 17H9C9 16 9 15 8.5 14.5Z" />
  </svg>
</span>
          <div>
            <h4>Passion</h4>
            <p>Transforming complex datasets into clear, actionable business insights through visualization and storytelling.</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>
{/* SKILLS SECTION */}

<section className="skills-section" id="skills">

  <div className="skills-container">

    {/* SKILLS HEADING */}
    <div className="skills-heading">
      <span className="section-label">WHAT I WORK WITH</span>
      <h2>My Expertise<span className="logo-dot"></span></h2>
      <p>Tools and technologies I use to turn data into meaningful insights.</p>
    </div>

    {/* SKILLS GRID */}
    <div className="skills-grid">

      {/* 01 - DATA ANALYSIS */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <path d="M7 14l4-4 4 3 5-7" />
          </svg>
        </div>
        <h3>Data Analysis & Reporting</h3>
        <div className="skill-tags">
          <span>Advanced Excel</span>
          <span>Pivot Tables</span>
          <span>Charts</span>
          <span>Formulas & Functions</span>
          <span>LOOKUPS</span>
          <span>Conditional Formatting</span>
          <span>Data Validation</span>
          <span>Power Query & Power Pivot</span>
          <span>MIS Reports</span>
          <span>Report Automation</span>
        </div>
      </div>

      {/* 02 - DATABASE */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v14c0 4 16 4 16 0V5" />
            <path d="M4 12c0 4 16 4 16 0" />
          </svg>
        </div>
        <h3>Database & Querying</h3>
        <div className="skill-tags">
          <span>SQL</span>
          <span>Joins</span>
          <span>Aggregations</span>
          <span>Subqueries</span>
          <span>Clauses</span>
          <span>Data Filtering & Sorting</span>
          <span>Data Manipulation</span>
          <span>Keys</span>
        </div>
      </div>

      {/* 03 - DATA VISUALIZATION */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <path d="M4 20V10h4v10" />
            <path d="M10 20V4h4v16" />
            <path d="M16 20v-7h4v7" />
          </svg>
        </div>
        <h3>Data Visualization</h3>
        <div className="skill-tags">
          <span>Power BI</span>
          <span>Tableau</span>
          <span>DAX</span>
          <span>KPIs & Metrics Design</span>
          <span>Power Query</span>
          <span>Dashboards & Reports</span>
          <span>Buttons</span>
          <span>Slicers</span>
          <span>Filters & Drill-throughs</span>
          <span>Bookmarks</span>
        </div>
      </div>

      {/* 04 - PROGRAMMING */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <path d="M8 5L2 12l6 7" />
            <path d="M16 5l6 7-6 7" />
            <path d="M14 3l-4 18" />
          </svg>
        </div>
        <h3>Programming & Tools</h3>
        <div className="skill-tags">
          <span>Python</span>
          <span>Google Sheets</span>
          <span>Statistics</span>
          <span>ETL</span>
        </div>
      </div>

      {/* 05 - BUSINESS INTELLIGENCE */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <rect x="6" y="12" width="3" height="6" />
            <rect x="11" y="8" width="3" height="10" />
            <rect x="16" y="5" width="3" height="13" />
          </svg>
        </div>
        <h3>Business Intelligence</h3>
        <div className="skill-tags">
          <span>Data Modeling</span>
          <span>Data Cleaning</span>
          <span>Data Preparation</span>
          <span>Storytelling</span>
          <span>Interactive Reports</span>
        </div>
      </div>

      {/* 06 - MANAGEMENT & ERP */}
      <div className="skill-card">
        <div className="skill-card-icon">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="7" rx="2" />
            <rect x="3" y="14" width="18" height="7" rx="2" />
            <path d="M7 7.5h.01M7 17.5h.01" />
          </svg>
        </div>
        <h3>Management & ERP</h3>
        <div className="skill-tags">
          <span>Operations Management</span>
          <span>Procurement</span>
          <span>Inventory</span>
          <span>Salesforce</span>
          <span>MIS Operations</span>
        </div>
      </div>

    </div>
  </div>

</section>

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
