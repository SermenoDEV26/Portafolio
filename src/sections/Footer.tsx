import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/profile';
import './Footer.scss';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} <span>{profileData.name}</span>. Portafolio de Ingeniería y
          Desarrollo Full-Stack.
        </p>

        <a href="#inicio" className="footer__top">
          Volver arriba
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}