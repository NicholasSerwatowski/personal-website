import profileImage from "../assets/ProfessionalCloseUp.jpg";
import resumePreview from "../assets/Nicholas_Serwatowski_Resume.png";
import resumePDF from "../assets/Nicholas_Serwatowski_Resume.pdf";

import HighlightCarousel from "../components/home/HighlightCarousel";
import SkillsTabs from "../components/home/SkillsTabs";

import { homePage } from "../data/home";
import { skillCategories } from "../data/home/skills";
import { highlights } from "../data/home/highlights";
import { homeProjects } from "../data/home/projects";

function Home() {
  return (
    <>
      {/* Hero */}
      {homePage.hero && (
        <header className="hero">
          <div className="hero-content">

            {(homePage.hero.eyebrow ||
              homePage.hero.name ||
              homePage.hero.title) && (
              <div className="hero-copy">

                {homePage.hero.eyebrow && (
                  <p className="eyebrow">
                    {homePage.hero.eyebrow}
                  </p>
                )}

                {homePage.hero.name && (
                  <h1 className="hero-name">
                    {homePage.hero.name}
                  </h1>
                )}

                {homePage.hero.title && (
                  <p className="hero-description">
                    {homePage.hero.title}
                  </p>
                )}

              </div>
            )}

            <div className="hero-image">
              <img
                src={profileImage}
                alt="Nicholas"
                className="profile-image"
              />
            </div>

          </div>
        </header>
      )}

      <main>

        {/* About */}
        {homePage.about && (
          homePage.about.eyebrow ||
          homePage.about.heading ||
          homePage.about.paragraphs?.length ||
          homePage.about.card?.title ||
          homePage.about.card?.text
        ) && (
          <section className="section">

            {(homePage.about.eyebrow ||
              homePage.about.heading) && (
              <div className="section-heading">

                {homePage.about.eyebrow && (
                  <p className="eyebrow">
                    {homePage.about.eyebrow}
                  </p>
                )}

                {homePage.about.heading && (
                  <h2>
                    {homePage.about.heading}
                  </h2>
                )}

              </div>
            )}

            {(homePage.about.paragraphs?.length ||
              homePage.about.card?.title ||
              homePage.about.card?.text) && (
              <div className="about-grid">

                {homePage.about.paragraphs?.length ? (
                  <div>
                    {homePage.about.paragraphs.map(
                      (paragraph, index) => (
                        <p key={index}>
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>
                ) : null}

                {(homePage.about.card?.title ||
                  homePage.about.card?.text) && (
                  <div className="info-card">

                    {homePage.about.card.title && (
                      <h3>
                        {homePage.about.card.title}
                      </h3>
                    )}

                    {homePage.about.card.text && (
                      <p>
                        {homePage.about.card.text}
                      </p>
                    )}

                  </div>
                )}

              </div>
            )}

          </section>
        )}


        {/* Skills */}
        {homePage.skills && (
          homePage.skills.eyebrow ||
          homePage.skills.heading ||
          skillCategories.length > 0
        ) && (
          <section className="section">

            {(homePage.skills.eyebrow ||
              homePage.skills.heading) && (
              <div className="section-heading">

                {homePage.skills.eyebrow && (
                  <p className="eyebrow">
                    {homePage.skills.eyebrow}
                  </p>
                )}

                {homePage.skills.heading && (
                  <h2>
                    {homePage.skills.heading}
                  </h2>
                )}

              </div>
            )}

            {skillCategories.length > 0 && (
              <SkillsTabs
                categories={skillCategories}
              />
            )}

          </section>
        )}


        {/* Highlights */}
        {homePage.highlights && (
          homePage.highlights.eyebrow ||
          homePage.highlights.heading ||
          highlights.length > 0
        ) && (
          <section className="section">

            {(homePage.highlights.eyebrow ||
              homePage.highlights.heading) && (
              <div className="section-heading">

                {homePage.highlights.eyebrow && (
                  <p className="eyebrow">
                    {homePage.highlights.eyebrow}
                  </p>
                )}

                {homePage.highlights.heading && (
                  <h2>
                    {homePage.highlights.heading}
                  </h2>
                )}

              </div>
            )}

            {highlights.length > 0 && (
              <HighlightCarousel
                highlights={highlights}
              />
            )}

          </section>
        )}


        {/* Selected Work */}
        {homePage.selectedWork && (
          homePage.selectedWork.eyebrow ||
          homePage.selectedWork.heading ||
          homeProjects.length > 0
        ) && (
          <section className="section">

            {(homePage.selectedWork.eyebrow ||
              homePage.selectedWork.heading) && (
              <div className="section-heading">

                {homePage.selectedWork.eyebrow && (
                  <p className="eyebrow">
                    {homePage.selectedWork.eyebrow}
                  </p>
                )}

                {homePage.selectedWork.heading && (
                  <h2>
                    {homePage.selectedWork.heading}
                  </h2>
                )}

              </div>
            )}

            {homeProjects.length > 0 && (
              <div className="card-grid">

                {homeProjects.map((project) => (
                  <article
                    className="project-card"
                    key={project.title}
                  >

                    <h3>
                      {project.title}
                    </h3>

                    <p>
                      {project.description}
                    </p>

                    <div className="stack-list">

                      {project.stack.map((tech) => (
                        <span key={tech}>
                          {tech}
                        </span>
                      ))}

                    </div>

                  </article>
                ))}

              </div>
            )}

          </section>
        )}


        {/* Resume */}
        {homePage.resume && (
          homePage.resume.eyebrow ||
          homePage.resume.heading ||
          homePage.resume.previewAlt ||
          homePage.resume.downloadText
        ) && (
          <section className="section resume-section">

            {(homePage.resume.eyebrow ||
              homePage.resume.heading) && (
              <div className="section-heading">

                {homePage.resume.eyebrow && (
                  <p className="eyebrow">
                    {homePage.resume.eyebrow}
                  </p>
                )}

                {homePage.resume.heading && (
                  <h2>
                    {homePage.resume.heading}
                  </h2>
                )}

              </div>
            )}

            <div className="resume-card">

              {homePage.resume.previewAlt && (
                <img
                  src={resumePreview}
                  alt={homePage.resume.previewAlt}
                  className="resume-preview"
                />
              )}

              {homePage.resume.downloadText && (
                <div className="resume-actions">

                  <a
                    className="button button-primary"
                    href={resumePDF}
                    download
                  >
                    {homePage.resume.downloadText}
                  </a>

                </div>
              )}

            </div>

          </section>
        )}


        {/* Contact */}
        {homePage.contact && (
          homePage.contact.eyebrow ||
          homePage.contact.heading ||
          homePage.contact.text ||
          (homePage.contact.email?.text &&
            homePage.contact.email?.link) ||
          (homePage.contact.linkedin?.text &&
            homePage.contact.linkedin?.link)
        ) && (
          <section className="section contact-section">

            {(homePage.contact.eyebrow ||
              homePage.contact.heading) && (
              <div className="section-heading">

                {homePage.contact.eyebrow && (
                  <p className="eyebrow">
                    {homePage.contact.eyebrow}
                  </p>
                )}

                {homePage.contact.heading && (
                  <h2>
                    {homePage.contact.heading}
                  </h2>
                )}

              </div>
            )}

            {(homePage.contact.text ||
              (homePage.contact.email?.text &&
                homePage.contact.email?.link) ||
              (homePage.contact.linkedin?.text &&
                homePage.contact.linkedin?.link)) && (
              <div className="contact-card">

                {homePage.contact.text && (
                  <p>
                    {homePage.contact.text}
                  </p>
                )}

                {(homePage.contact.email?.text &&
                  homePage.contact.email?.link) ||
                  (homePage.contact.linkedin?.text &&
                    homePage.contact.linkedin?.link) ? (
                  <div className="hero-actions">

                    {homePage.contact.email?.text &&
                      homePage.contact.email?.link && (
                        <a
                          className="button button-primary"
                          href={homePage.contact.email.link}
                        >
                          {homePage.contact.email.text}
                        </a>
                      )}

                    {homePage.contact.linkedin?.text &&
                      homePage.contact.linkedin?.link && (
                        <a
                          className="button button-secondary"
                          href={homePage.contact.linkedin.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {homePage.contact.linkedin.text}
                        </a>
                      )}

                  </div>
                ) : null}

              </div>
            )}

          </section>
        )}

      </main>
    </>
  );
}

export default Home;