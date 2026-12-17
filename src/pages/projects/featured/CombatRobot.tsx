
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { CombatRobot } from "../../../data/projects/featured/combatrobot";

const CombatRobotPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{CombatRobot.title}</h1>

          {CombatRobot.description && (
            <p>{CombatRobot.description}</p>
          )}
        </div>

        {CombatRobot.image && (
          <div className="project-detail-hero">
            <img
              src={CombatRobot.image}
              alt={CombatRobot.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {CombatRobot.meta && (
          <div className="project-detail-meta">

            {CombatRobot.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {CombatRobot.meta.type}
                </span>
              </div>
            )}

            {CombatRobot.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {CombatRobot.meta.date}
                </span>
              </div>
            )}

            {CombatRobot.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {CombatRobot.meta.role}
                </span>
              </div>
            )}

            {CombatRobot.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {CombatRobot.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {CombatRobot.overview && CombatRobot.overview.length > 0 && (
        <section className="project-detail-section">

          <h2>Overview</h2>

          {CombatRobot.overview.map((paragraph, index) => (
            paragraph && (
              <p key={index}>
                {paragraph}
              </p>
            )
          ))}

        </section>
      )}

      {/* My Contributions */}
      {CombatRobot.contributions &&
        CombatRobot.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {CombatRobot.contributions.map((contribution, index) => (
                contribution && (
                  <li key={index}>
                    {contribution}
                  </li>
                )
              ))}
            </ul>

          </section>
        )}

      {/* Details */}
      {CombatRobot.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {CombatRobot.details.paragraphs &&
            CombatRobot.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {CombatRobot.details.subsections &&
            CombatRobot.details.subsections.map((subsection, index) => (
              <div
                className="project-detail-subsection"
                key={index}
              >

                {subsection.title && (
                  <h3>
                    {subsection.title}
                  </h3>
                )}

                {subsection.description && (
                  <p>
                    {subsection.description}
                  </p>
                )}

              </div>
            ))}

        </section>
      )}

      {/* Results */}
      {CombatRobot.results &&
        CombatRobot.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {CombatRobot.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {CombatRobot.gallery &&
        CombatRobot.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={CombatRobot.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {CombatRobot.skills &&
        CombatRobot.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {CombatRobot.skills.map((skill, index) => (
                skill && (
                  <span key={index}>
                    {skill}
                  </span>
                )
              ))}

            </div>

          </section>
        )}

    </div>
  );
};

export default CombatRobotPage;