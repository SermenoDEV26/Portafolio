import {
  ArrowUpRight,
  Code2,
  Database,
  FolderKanban,
  ShieldCheck,
} from 'lucide-react';
import { specialtiesData } from '../data/specialties';
import type {
  ProjectCategory,
  SpecialtyIconName,
} from '../types/portfolio.types';
import './Specialties.scss';

interface SpecialtiesProps {
  onSelectCategory: (category: ProjectCategory) => void;
}

const specialtyIcons: Record<SpecialtyIconName, typeof Code2> = {
  code: Code2,
  database: Database,
  shield: ShieldCheck,
  kanban: FolderKanban,
};

export function Specialties({ onSelectCategory }: SpecialtiesProps) {
  return (
    <section id="especialidades" className="section specialties">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-header__eyebrow">ESPECIALIDADES</span>
          <h2 className="section-header__title">
            LO QUE <span>CONSTRUYO</span>
          </h2>
          <p className="section-header__subtitle">
            Cobertura técnica integral desde la interfaz y el modelado de datos
            hasta la seguridad y la gestión del proyecto.
          </p>
        </div>

        <div className="specialties__grid">
          {specialtiesData.map((item) => {
            const IconComponent = specialtyIcons[item.icon];

            return (
              <article key={item.id} className="specialty-card">
                <div className="specialty-card__content">
                  <div className="specialty-card__icon" aria-hidden="true">
                    <IconComponent size={28} strokeWidth={1.75} />
                  </div>

                  <h3 className="specialty-card__title">{item.title}</h3>
                  <p className="specialty-card__description">
                    {item.description}
                  </p>

                  <ul className="specialty-card__list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="specialty-card__bullet">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="specialty-card__footer">
                  <a
                    href="#proyectos"
                    className="specialty-card__link"
                    onClick={() => onSelectCategory(item.filterCategory)}
                  >
                    Ver proyectos
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}