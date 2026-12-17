
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { RobotArm } from "../../../data/projects/featured/robotarm";

const RobotArmPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{RobotArm.title}</h1>

          {RobotArm.description && (
            <p>{RobotArm.description}</p>
          )}
        </div>

        {RobotArm.image && (
          <div className="project-detail-hero">
            <img
              src={RobotArm.image}
              alt={RobotArm.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {RobotArm.meta && (
          <div className="project-detail-meta">

            {RobotArm.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {RobotArm.meta.type}
                </span>
              </div>
            )}

            {RobotArm.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {RobotArm.meta.date}
                </span>
              </div>
            )}

            {RobotArm.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {RobotArm.meta.role}
                </span>
              </div>
            )}

            {RobotArm.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {RobotArm.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {RobotArm.overview && RobotArm.overview.length > 0 && (
        <section className="project-detail-section">

          <h2>Overview</h2>

          {RobotArm.overview.map((paragraph, index) => (
            paragraph && (
              <p key={index}>
                {paragraph}
              </p>
            )
          ))}

        </section>
      )}

      {/* My Contributions */}
      {RobotArm.contributions &&
        RobotArm.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {RobotArm.contributions.map((contribution, index) => (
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
      {RobotArm.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {RobotArm.details.paragraphs &&
            RobotArm.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {RobotArm.details.subsections &&
            RobotArm.details.subsections.map((subsection, index) => (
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
      {RobotArm.results &&
        RobotArm.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {RobotArm.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {RobotArm.gallery &&
        RobotArm.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={RobotArm.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {RobotArm.skills &&
        RobotArm.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {RobotArm.skills.map((skill, index) => (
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

export default RobotArmPage;