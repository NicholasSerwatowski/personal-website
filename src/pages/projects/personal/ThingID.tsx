
import ProjectGallery from "../../../components/projects/ProjectGallery";

import { ThingID } from "../../../data/projects/personal/thingid";

const ThingIDPage = () => {
  return (
    <div className="project-detail-page">

      {/* Project Header */}
      <header className="project-detail-header">

        <div className="project-detail-title">
          <h1>{ThingID.title}</h1>

          {ThingID.description && (
            <p>{ThingID.description}</p>
          )}
        </div>

        {ThingID.image && (
          <div className="project-detail-hero">
            <img
              src={ThingID.image}
              alt={ThingID.title}
            />
          </div>
        )}

        {/* Project Meta */}
        {ThingID.meta && (
          <div className="project-detail-meta">

            {ThingID.meta.type && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Project Type
                </span>

                <span className="project-meta-value">
                  {ThingID.meta.type}
                </span>
              </div>
            )}

            {ThingID.meta.date && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Date
                </span>

                <span className="project-meta-value">
                  {ThingID.meta.date}
                </span>
              </div>
            )}

            {ThingID.meta.role && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Role
                </span>

                <span className="project-meta-value">
                  {ThingID.meta.role}
                </span>
              </div>
            )}

            {ThingID.meta.organization && (
              <div className="project-meta-item">
                <span className="project-meta-label">
                  Organization
                </span>

                <span className="project-meta-value">
                  {ThingID.meta.organization}
                </span>
              </div>
            )}

          </div>
        )}

      </header>

      {/* Overview */}
      {ThingID.overview && ThingID.overview.length > 0 && (
        <section className="project-detail-section">

          <h2>Overview</h2>

          {ThingID.overview.map((paragraph, index) => (
            paragraph && (
              <p key={index}>
                {paragraph}
              </p>
            )
          ))}

        </section>
      )}

      {/* My Contributions */}
      {ThingID.contributions &&
        ThingID.contributions.length > 0 && (
          <section className="project-detail-section">

            <h2>My Contributions</h2>

            <ul>
              {ThingID.contributions.map((contribution, index) => (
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
      {ThingID.details && (
        <section className="project-detail-section">

          <h2>Details</h2>

          {ThingID.details.paragraphs &&
            ThingID.details.paragraphs.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          {ThingID.details.subsections &&
            ThingID.details.subsections.map((subsection, index) => (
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
      {ThingID.results &&
        ThingID.results.length > 0 && (
          <section className="project-detail-section">

            <h2>Results</h2>

            {ThingID.results.map((paragraph, index) => (
              paragraph && (
                <p key={index}>
                  {paragraph}
                </p>
              )
            ))}

          </section>
        )}

      {/* Gallery */}
      {ThingID.gallery &&
        ThingID.gallery.length > 0 && (
          <section className="project-detail-section">

            <h2>Gallery</h2>

            <ProjectGallery
              images={ThingID.gallery}
            />

          </section>
        )}

      {/* Skills */}
      {ThingID.skills &&
        ThingID.skills.length > 0 && (
          <section className="project-detail-section">

            <h2>Skills</h2>

            <div className="project-skills">

              {ThingID.skills.map((skill, index) => (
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

export default ThingIDPage;