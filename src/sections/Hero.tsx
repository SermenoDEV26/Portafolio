import { useState } from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  Download,
  Globe,
  GraduationCap,
  MapPin,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/profile';
import './Hero.scss';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__availability">
            <span className="hero__dot" aria-hidden="true" />
            <span>{profileData.availabilityText}</span>
          </div>

          <h1 className="hero__title">
            {profileData.headlinePrimary}
            <span>{profileData.headlineAccent}</span>
          </h1>

          <p className="hero__summary">{profileData.summary}</p>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos
              <ArrowDown size={16} />
            </a>

            <a
              href={profileData.cvPath}
              download
              className="btn btn--secondary"
            >
              Descargar CV
              <Download size={16} />
            </a>
          </div>

          <div className="hero__links">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hero__social-btn"
              aria-label="GitHub"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hero__social-btn"
              aria-label="LinkedIn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`hero__copy-btn ${copied ? 'hero__copy-btn--copied' : ''}`}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <span>{copied ? 'Correo copiado' : 'Copiar correo'}</span>
            </button>
          </div>
        </div>

        <aside className="hero-card" aria-label="Resumen técnico de perfil">
          <div className="hero-card__topbar">
            <div className="hero-card__file">
              <Terminal size={14} />
              <span>perfil.config.ts</span>
            </div>
            <span className="hero-card__badge">PROD</span>
          </div>

          <div className="hero-card__identity">
            <span className="hero-card__label">PERFIL TÉCNICO</span>
            <h2 className="hero-card__name">{profileData.name}</h2>
          </div>

          <ul className="hero-card__metrics">
            <li className="hero-card__metric">
              <GraduationCap size={18} className="hero-card__icon" />
              <div>
                <span className="hero-card__metric-label">Formación</span>
                <p className="hero-card__metric-value">{profileData.degreeShort}</p>
              </div>
            </li>

            <li className="hero-card__metric">
              <Globe size={18} className="hero-card__icon" />
              <div>
                <span className="hero-card__metric-label">Idiomas</span>
                <p className="hero-card__metric-value">{profileData.languages}</p>
              </div>
            </li>

            <li className="hero-card__metric">
              <MapPin size={18} className="hero-card__icon" />
              <div>
                <span className="hero-card__metric-label">Ubicación</span>
                <p className="hero-card__metric-value">{profileData.location}</p>
              </div>
            </li>
          </ul>

          <div className="hero-card__stack">
            <span className="hero-card__label">STACK PRINCIPAL</span>
            <ul className="hero-card__chips">
              {profileData.coreStack.map((tech) => (
                <li key={tech} className="hero-card__chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}