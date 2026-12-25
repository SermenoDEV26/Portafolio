import {
  Briefcase,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Users,
} from 'lucide-react';
import { educationData, experienceData } from '../data/experience';
import { profileData } from '../data/profile';
import './Experience.scss';

export function Experience() {
  return (
    <section id="trayectoria" className="section section--alt experience">
      <div className="container">
        <div className="section-header">
          <span className="section-header__eyebrow">TRAYECTORIA</span>
          <h2 className="section-header__title">
            EXPERIENCIA Y <span>FORMACIÓN</span>
          </h2>
          <p className="section-header__subtitle">
            Recorrido académico, práctica profesional y habilidades clave para
            integrarme a equipos de ingeniería.
          </p>
        </div>

        <div className="experience__grid">
          <div className="experience__left">
            <div className="experience__group-title">
              <Briefcase size={18} />
              <h3>Experiencia y proyectos aplicados</h3>
            </div>

            <div className="timeline">
              {experienceData.map((item) => (
                <article key={item.id} className="timeline__item">
                  <span className="timeline__node" aria-hidden="true" />

                  <div className="timeline__card">
                    <div className="timeline__header">
                      <div>
                        <h4 className="timeline__role">{item.role}</h4>
                        <p className="timeline__org">{item.organization}</p>
                      </div>
                      <span className="timeline__period">{item.period}</span>
                    </div>

                    <ul className="timeline__list">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="timeline__highlight">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="soft-skills-card">
              <div className="soft-skills-card__row">
                <div className="soft-skills-card__label">
                  <Globe size={16} />
                  <span>Idiomas</span>
                </div>
                <p className="soft-skills-card__languages">
                  {profileData.languages} — comunicación técnica y profesional
                  intermedia.
                </p>
              </div>

              <div className="soft-skills-card__divider" />

              <div className="soft-skills-card__row">
                <div className="soft-skills-card__label">
                  <Users size={16} />
                  <span>Habilidades blandas</span>
                </div>
                <ul className="soft-skills-card__chips">
                  {profileData.softSkills.map((skill) => (
                    <li key={skill} className="soft-skills-card__chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="experience__right">
            <div className="experience__group-title">
              <GraduationCap size={18} />
              <h3>Formación académica</h3>
            </div>

            <div className="education-list">
              {educationData.map((edu) => (
                <article key={edu.id} className="education-card">
                  <span className="education-card__period">{edu.period}</span>
                  <h4 className="education-card__degree">{edu.degree}</h4>
                  <p className="education-card__institution">
                    {edu.institution}
                  </p>
                  {edu.detail && (
                    <p className="education-card__detail">{edu.detail}</p>
                  )}
                </article>
              ))}
            </div>

            <div className="cv-callout">
              <div className="cv-callout__icon" aria-hidden="true">
                <FileText size={24} strokeWidth={1.75} />
              </div>

              <div className="cv-callout__body">
                <span className="cv-callout__eyebrow">CURRÍCULUM (PDF)</span>
                <h4 className="cv-callout__title">
                  Versión completa y actualizada
                </h4>
                <p className="cv-callout__text">
                  Descarga el resumen de mi formación, experiencia, stack
                  técnico y proyectos en formato listo para compartir.
                </p>
              </div>

              <a
                href={profileData.cvPath}
                download
                className="btn btn--secondary cv-callout__btn"
              >
                <Download size={16} />
                Descargar CV completo
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}