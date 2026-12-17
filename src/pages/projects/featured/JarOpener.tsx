
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { JarOpener } from "../../../data/projects/featured/jaropener";

const JarOpenerPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{JarOpener.title}</h1>

          {JarOpener.description && (
            <p>{JarOpener.description}</p>
          )}
        </div>

        {JarOpener.image && (
          <div className="project-detail-hero">
            <img
              src={JarOpener.image}
              alt={JarOpener.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {JarOpener.meta && (
          <div className="project-detail-meta">

            {JarOpener.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {JarOpener.meta.type}
                </span>
              </div>
            )}

            {JarOpener.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {JarOpener.meta.date}
                </span>
              </div>
            )}

            {JarOpener.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {JarOpener.meta.role}
                </span>
              </div>
            )}

            {JarOpener.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {JarOpener.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {JarOpener.overview && JarOpener.overview.length > 0 && (
        <section className="project-detail-section">

          <h2>Overview</h2>

          {JarOpener.overview.map((paragraph, index) => (
            paragraph && (
              <p key={index}>
                {paragraph}
              </p>
            )
          ))}

        </section>
      )}

      {/* My Contributions */}
      {JarOpener.contributions &&
        JarOpener.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {JarOpener.contributions.map((contribution, index) => (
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
      {JarOpener.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {JarOpener.details.paragraphs &&
            JarOpener.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {JarOpener.details.subsections &&
            JarOpener.details.subsections.map((subsection, index) => (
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
      {JarOpener.results &&
        JarOpener.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {JarOpener.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {JarOpener.gallery &&
        JarOpener.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={JarOpener.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {JarOpener.skills &&
        JarOpener.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {JarOpener.skills.map((skill, index) => (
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

export default JarOpenerPage;
