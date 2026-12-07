import { useState } from 'react';
import { PageMeta } from '../../components/PageMeta';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { projects, type ProjectCategory } from '../../data/projects';
import './Projects.css';

const categories: ProjectCategory[] = ['All', 'Full-Stack', 'Frontend'];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="page-enter">
      <PageMeta
        title="Projects"
        description="Selected software engineering projects by Okwudili Emmanuel Ifeanyi, including Cinevra, Emmanex, Clarix, and Furniture."
      />

      <section className="section">
        <div className="container">
          <header className="projects-header">
            <div className="projects-header__copy">
              <span className="eyebrow">Portfolio Archive</span>
              <h1 className="projects-header__title">Projects</h1>
              <p className="projects-header__desc">
                Practical web applications built across frontend interfaces, browser utilities,
                and full-stack product workflows. Select any project to read its full case study.
              </p>
            </div>

            <div className="projects-filter" role="group" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`projects-filter__btn ${
                    selectedCategory === category ? 'projects-filter__btn--active' : ''
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </header>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
