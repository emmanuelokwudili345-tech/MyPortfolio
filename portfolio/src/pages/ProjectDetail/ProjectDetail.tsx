import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { GitHubIcon } from '../../components/Icons/GitHubIcon';
import { MediaFrame } from '../../components/MediaFrame/MediaFrame';
import { PageMeta } from '../../components/PageMeta';
import { getProjectBySlug, projects } from '../../data/projects';
import './ProjectDetail.css';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="page-enter">
        <PageMeta
          title="Project Not Found"
          description="The requested project case study could not be found."
        />
        <section className="section">
          <div className="container container--narrow">
            <div className="project-missing">
              <span className="eyebrow">404 // Case Study</span>
              <h1 className="project-missing__title">Project not found</h1>
              <p className="project-missing__desc">
                The project you requested does not exist or may have moved.
              </p>
              <Button to="/projects" variant="primary">
                <ArrowLeft aria-hidden="true" />
                <span>Back to Projects</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="page-enter">
      <PageMeta
        title={`${project.name} Case Study`}
        description={project.shortDescription}
      />

      <article className="section">
        <div className="container">
          <nav className="case-breadcrumb" aria-label="Breadcrumb">
            <Link to="/projects" className="case-breadcrumb__back">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span className="case-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span className="case-breadcrumb__current">{project.name}</span>
          </nav>

          <header className="case-header">
            <div className="case-header__meta">
              <span className="eyebrow">
                Case Study {project.index} · {project.category}
              </span>
              <h1 className="case-header__title">{project.name}</h1>
              <p className="case-header__tagline">{project.tagline}</p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="case-header__actions">
                {project.liveUrl && (
                  <Button href={project.liveUrl} variant="primary">
                    <span>Visit Live Site</span>
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                )}
                {project.githubUrl && (
                  <Button href={project.githubUrl} variant="secondary">
                    <GitHubIcon size={16} />
                    <span>View Repository</span>
                  </Button>
                )}
              </div>
            )}
          </header>

          <div className="case-hero-media">
            <MediaFrame
              asset={project.coverImage}
              aspect="wide"
              label={`${project.name} Primary View`}
              priority
            />
          </div>

          <div className="case-layout">
            <div className="case-main">
              <section className="case-block">
                <h2 className="case-block__title">Overview</h2>
                <p className="case-block__text">{project.overview}</p>
              </section>

              <section className="case-block">
                <h2 className="case-block__title">Purpose</h2>
                <p className="case-block__text">{project.purpose}</p>
              </section>

              <section className="case-block">
                <h2 className="case-block__title">Implementation</h2>
                <p className="case-block__text">{project.implementation}</p>
              </section>

              <section className="case-block">
                <h2 className="case-block__title">Available Features</h2>
                <ul className="case-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature} className="case-feature-item">
                      <Check size={16} className="case-feature-item__icon" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.scopeNotes && project.scopeNotes.length > 0 && (
                <section className="case-scope-box" aria-label="Project scope notes">
                  <div className="case-scope-box__head">
                    <Info size={16} aria-hidden="true" />
                    <h2>Scope Notes</h2>
                  </div>
                  <ul className="case-scope-box__list">
                    {project.scopeNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              {project.galleryImages.length > 0 && (
                <section className="case-block">
                  <h2 className="case-block__title">Additional Screenshots</h2>
                  <div className="case-gallery">
                    {project.galleryImages.map((img) => (
                      <MediaFrame
                        key={img.placeholderPath}
                        asset={img}
                        aspect="landscape"
                        label={`${project.name} Detail View`}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="case-sidebar" aria-label="Project specifications">
              <div className="case-spec-card">
                <h2 className="case-spec-card__heading">Project Details</h2>

                <dl className="case-spec-list">
                  <div className="case-spec-row">
                    <dt>Focus</dt>
                    <dd>{project.roleLabel}</dd>
                  </div>
                  <div className="case-spec-row">
                    <dt>Category</dt>
                    <dd>{project.category}</dd>
                  </div>
                </dl>

                <div className="case-spec-tech">
                  <h3 className="case-spec-tech__title">Technologies</h3>
                  <ul className="case-spec-tech__list">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="case-spec-tech__tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="case-spec-links">
                  <h3 className="case-spec-tech__title">Links</h3>
                  {project.liveUrl || project.githubUrl ? (
                    <div className="case-spec-links__list">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-spec-link"
                        >
                          <span>Live Application</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-spec-link"
                        >
                          <span>GitHub Repository</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <p className="case-spec-links__empty">
                      Live and repository links will be added once published.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>

          <nav className="case-pager" aria-label="Adjacent projects">
            {prevProject ? (
              <Link to={`/projects/${prevProject.slug}`} className="case-pager__item">
                <span className="case-pager__label">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span className="case-pager__name">{prevProject.name}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="case-pager__item case-pager__item--next"
              >
                <span className="case-pager__label">
                  <span>Next Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="case-pager__name">{nextProject.name}</span>
              </Link>
            )}
          </nav>
        </div>
      </article>
    </div>
  );
}
