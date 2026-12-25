import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profileData } from '../data/profile';
import './Contact.scss';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

    if (!accessKey) {
      setStatus('error');
      setFeedback(
        'Falta configurar VITE_WEB3FORMS_KEY en tu archivo .env. Mientras tanto, puedes escribirme directo al correo.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nuevo mensaje desde tu portafolio — ${name}`,
          from_name: 'Portafolio Daniel Sermeño',
          name,
          email,
          message,
          botcheck: '',
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setStatus('success');
        setFeedback('Mensaje enviado correctamente. Te responderé pronto.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(
          result.message || 'No se pudo enviar el mensaje. Intenta de nuevo.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback(
        'Error de conexión al enviar el formulario. Puedes copiar mi correo directo.'
      );
    }
  };

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <div className="contact__wrapper">
          <div className="contact__info">
            <span className="section-header__eyebrow">CONTACTO</span>
            <h2 className="section-header__title contact__title">
              ¿TRABAJAMOS <span>JUNTOS?</span>
            </h2>
            <p className="contact__text">
              ¿Buscas a alguien para sumarse a tu equipo de desarrollo, construir
              una aplicación a medida o estructurar tus datos? Escríbeme y
              conversemos.
            </p>

            <div className="contact__email-box">
              <div className="contact__email-left">
                <span className="contact__email-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact__email-label">Correo directo</span>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="contact__email-value"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`contact__copy-btn ${
                  copied ? 'contact__copy-btn--copied' : ''
                }`}
                aria-label="Copiar correo electrónico"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>

            <div className="contact__socials">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact__social-link"
                aria-label="Perfil de GitHub"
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
                className="contact__social-link"
                aria-label="Perfil de LinkedIn"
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
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__group">
              <label htmlFor="contact-name" className="contact-form__label">
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                placeholder="Tu nombre o empresa"
                className="contact-form__input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === 'submitting'}
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-email" className="contact-form__label">
                Correo electrónico
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="nombre@empresa.com"
                className="contact-form__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'submitting'}
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-message" className="contact-form__label">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                minLength={10}
                placeholder="Cuéntame sobre el proyecto, vacante o idea..."
                className="contact-form__textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={status === 'submitting'}
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary contact-form__submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={16} className="contact-form__spinner" />
                  Enviando mensaje...
                </>
              ) : (
                <>
                  Enviar mensaje
                  <Send size={15} />
                </>
              )}
            </button>

            {feedback && (
              <p
                role="status"
                className={`contact-form__feedback contact-form__feedback--${status}`}
              >
                {status === 'success' ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}