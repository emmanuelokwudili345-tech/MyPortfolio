import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../data/projects';
import { GitHubIcon } from '../Icons/GitHubIcon';
import { MediaFrame } from '../MediaFrame/MediaFrame';
import './ProjectCard.css';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      <Link
        to={`/projects/${project.slug}`}
        className="project-card__media-link"
        aria-label={`View ${project.name} case study`}
      >
        <MediaFrame
          asset={project.coverImage}
          aspect="landscape"
          label={`${project.name} Screenshot`}
        />
      </Link>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__index">{project.index}</span>
          <span className="project-card__category">{project.category}</span>
        </div>

        <h3 className="project-card__title">
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <p className="project-card__desc">{project.shortDescription}</p>

        <ul className="project-card__tags" aria-label={`Technologies used in ${project.name}`}>
          {project.technologies.map((tech) => (
            <li key={tech} className="project-card__tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          <Link to={`/projects/${project.slug}`} className="project-card__case-link">
            <span>Case Study</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          <div className="project-card__ext-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__ext-link"
                aria-label={`Visit ${project.name} live site`}
              >
                <span>Live</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__ext-link"
                aria-label={`View ${project.name} source code on GitHub`}
              >
                <GitHubIcon size={14} />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
