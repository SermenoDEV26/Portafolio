import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface ProjectPreviewProps {
  src: string;
  alt: string;
  label: string;
}

export function ProjectPreview({ src, alt, label }: ProjectPreviewProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="project-preview">
      <div className="project-preview__bar" aria-hidden="true">
        <span className="project-preview__dot" />
        <span className="project-preview__dot" />
        <span className="project-preview__dot" />
        <span className="project-preview__url">{label}</span>
      </div>

      <div className="project-preview__body">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="project-preview__img"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="project-preview__fallback">
            <Monitor size={28} />
            <span>Vista previa pendiente</span>
            <code>{src}</code>
          </div>
        )}
      </div>
    </div>
  );
}