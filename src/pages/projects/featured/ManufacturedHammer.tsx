
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { ManufacturedHammer } from "../../../data/projects/featured/manufacturedhammer";

const ManufacturedHammerPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{ManufacturedHammer.title}</h1>

          {ManufacturedHammer.description && (
            <p>{ManufacturedHammer.description}</p>
          )}
        </div>

        {ManufacturedHammer.image && (
          <div className="project-detail-hero">
            <img
              src={ManufacturedHammer.image}
              alt={ManufacturedHammer.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {ManufacturedHammer.meta && (
          <div className="project-detail-meta">

            {ManufacturedHammer.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {ManufacturedHammer.meta.type}
                </span>
              </div>
            )}

            {ManufacturedHammer.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {ManufacturedHammer.meta.date}
                </span>
              </div>
            )}

            {ManufacturedHammer.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {ManufacturedHammer.meta.role}
                </span>
              </div>
            )}

            {ManufacturedHammer.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {ManufacturedHammer.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {ManufacturedHammer.overview && ManufacturedHammer.overview.length > 0 && (
        <section className="project-detail-section">

          <h2>Overview</h2>

          {ManufacturedHammer.overview.map((paragraph, index) => (
            paragraph && (
              <p key={index}>
                {paragraph}
              </p>
            )
          ))}

        </section>
      )}

      {/* My Contributions */}
      {ManufacturedHammer.contributions &&
        ManufacturedHammer.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {ManufacturedHammer.contributions.map((contribution, index) => (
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
      {ManufacturedHammer.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {ManufacturedHammer.details.paragraphs &&
            ManufacturedHammer.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {ManufacturedHammer.details.subsections &&
            ManufacturedHammer.details.subsections.map((subsection, index) => (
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
      {ManufacturedHammer.results &&
        ManufacturedHammer.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {ManufacturedHammer.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {ManufacturedHammer.gallery &&
        ManufacturedHammer.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={ManufacturedHammer.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {ManufacturedHammer.skills &&
        ManufacturedHammer.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {ManufacturedHammer.skills.map((skill, index) => (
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

export default ManufacturedHammerPage;