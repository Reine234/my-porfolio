import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="portfolio-section">
      <div className="container">
        <div className="section-heading">
          <h2>Skills</h2>
          <p>The main tools and technologies I use to build projects.</p>
        </div>

        <div className="skills-grid custom-skills-layout">
          <div className="skill-card skill-front">
            <h3>Frontend</h3>
            <div className="skill-tags">
              {skills.frontend.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-card skill-mobile">
            <h3>Mobile</h3>
            <div className="skill-tags">
              {skills.mobile.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-card skill-backend">
            <h3>Backend / BaaS</h3>
            <div className="skill-tags">
              {skills.backend.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-card skill-cms">
            <h3>CMS</h3>
            <div className="skill-tags">
              {skills.cms.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skill-card skill-tools">
            <h3>Tools</h3>
            <div className="skill-tags">
              {skills.tools.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;