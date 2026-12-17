
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { ClearEar } from "../../../data/projects/archive/clearear";

const ClearEarPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{ClearEar.title}</h1>

          {ClearEar.description && (
            <p>{ClearEar.description}</p>
          )}
        </div>

        {ClearEar.image && (
          <div className="project-detail-hero">
            <img
              src={ClearEar.image}
              alt={ClearEar.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {ClearEar.meta && (
          <div className="project-detail-meta">

            {ClearEar.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {ClearEar.meta.type}
                </span>
              </div>
            )}

            {ClearEar.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {ClearEar.meta.date}
                </span>
              </div>
            )}

            {ClearEar.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {ClearEar.meta.role}
                </span>
              </div>
            )}

            {ClearEar.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {ClearEar.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {ClearEar.overview &&
        ClearEar.overview.length > 0 && (
          <section className="project-detail-section">

            <h2>Overview</h2>

            {ClearEar.overview.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* My Contributions */}
      {ClearEar.contributions &&
        ClearEar.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {ClearEar.contributions.map((contribution, index) => (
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
      {ClearEar.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {ClearEar.details.paragraphs &&
            ClearEar.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {ClearEar.details.subsections &&
            ClearEar.details.subsections.map((subsection, index) => (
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
      {ClearEar.results &&
        ClearEar.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {ClearEar.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {ClearEar.gallery &&
        ClearEar.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={ClearEar.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {ClearEar.skills &&
        ClearEar.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {ClearEar.skills.map((skill, index) => (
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

export default ClearEarPage;