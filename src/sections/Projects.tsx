import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { projectFilters, projectsData } from '../data/projects';
import type { ProjectCategory } from '../types/portfolio.types';
import { ProjectPreview } from '../components/ProjectPreview';
import './Projects.scss';

interface ProjectsProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export function Projects({ activeCategory, onCategoryChange }: ProjectsProps) {
  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  const featuredProject = filteredProjects.find((project) => project.featured);
  const secondaryProjects = filteredProjects.filter(
    (project) => project.id !== featuredProject?.id
  );

  return (
    <section id="proyectos" className="section section--alt projects">
      <div className="container">
        <div className="projects__top">
          <div className="section-header projects__header">
            <span className="section-header__eyebrow">PORTAFOLIO</span>
            <h2 className="section-header__title">
              PROYECTOS <span>DESTACADOS</span>
            </h2>
            <p className="section-header__subtitle">
              Soluciones reales enfocadas en arquitectura limpia, persistencia
              confiable y valor operativo.
            </p>
          </div>

          <div
            className="projects__filters"
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
          >
            {projectFilters.map((filter) => {
              const isActive = activeCategory === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`projects__filter-btn ${
                    isActive ? 'projects__filter-btn--active' : ''
                  }`}
                  onClick={() => onCategoryChange(filter.value)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {featuredProject && (
          <article className="project-featured">
            <div className="project-featured__media">
              <ProjectPreview
                src={featuredProject.image}
                alt={`Vista previa de ${featuredProject.title}`}
                label="cuadre.app"
              />
            </div>

            <div className="project-featured__content">
              <span className="project-featured__status">
                {featuredProject.statusTag ?? featuredProject.categoryLabel}
              </span>

              <h3 className="project-featured__title">
                {featuredProject.title}
              </h3>

              {featuredProject.problem && (
                <div className="project-featured__block">
                  <span className="project-featured__block-label">
                    Problema:
                  </span>
                  <p>{featuredProject.problem}</p>
                </div>
              )}

              {featuredProject.solution && (
                <div className="project-featured__block">
                  <span className="project-featured__block-label">
                    Solución técnica:
                  </span>
                  <p>{featuredProject.solution}</p>
                </div>
              )}

              <ul className="project-tags">
                {featuredProject.stack.map((tech) => (
                  <li key={tech} className="project-tags__item">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-featured__actions">
                {featuredProject.liveUrl && (
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary"
                  >
                    Ver demo
                    <ArrowUpRight size={16} />
                  </a>
                )}

                {featuredProject.repoUrl && (
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--secondary"
                  >
                    <FolderGit2 size={16} />
                    Repositorio
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {secondaryProjects.length > 0 && (
          <div className="projects__grid">
            {secondaryProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-card__media">
                  <ProjectPreview
                    src={project.image}
                    alt={`Vista previa de ${project.title}`}
                    label={`${project.id}.dev`}
                  />
                </div>

                <div className="project-card__body">
                  <span className="project-card__category">
                    {project.categoryLabel}
                  </span>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <ul className="project-tags">
                    {project.stack.map((tech) => (
                      <li key={tech} className="project-tags__item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-card__footer">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__link"
                    >
                      Ver demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__link"
                    >
                      Repositorio
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}