import React, { useState, useEffect } from 'react';

function Gallery({ project, defaultExpanded = false }) {
  const [showAbs, setShowAbs] = useState(defaultExpanded);
  const [copiedBib, setCopiedBib] = useState(false);

  useEffect(() => {
    if (defaultExpanded) {
      setShowAbs(true);
    }
  }, [defaultExpanded]);

  const handleCopyBib = () => {
    if (!project.bibtex) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(project.bibtex).catch(() => {});
    }
    setCopiedBib(true);
    window.setTimeout(() => setCopiedBib(false), 1400);
  };

  return (
    <article id={`pub-${project.id}`} className="pub-entry">
      <div className="pub-left">
        {project.badge && <span className="venue-badge">{project.badge}</span>}
        <div className={`pub-thumb${project.isDiagram ? ' is-diagram' : ''}`}>
          <picture>
            {project.imageWebp && (
              <source srcSet={project.imageWebp} type="image/webp" />
            )}
            <img
              src={project.imageFallback}
              alt={project.title}
              loading="lazy"
            />
          </picture>
        </div>
      </div>

      <div>
        <h3 className="pub-title">{project.title}</h3>

        <p className="pub-authors">
          {project.authors.map((author, idx) => (
            <React.Fragment key={`${author.name}-${idx}`}>
              {idx > 0 && ', '}
              {author.prefix || ''}
              {author.me ? (
                <span className="pub-author-me">{author.name}</span>
              ) : (
                author.name
              )}
              {author.suffix || ''}
            </React.Fragment>
          ))}
        </p>

        <p className="pub-venue">{project.venue}</p>

        <div className="pub-actions">
          <button
            type="button"
            onClick={() => setShowAbs((prev) => !prev)}
            className={`pub-btn${showAbs ? ' is-active' : ''}`}
            aria-expanded={showAbs}
          >
            ABS
          </button>

          {project.pdfUrl && (
            <a
              href={project.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pub-btn"
            >
              PDF
            </a>
          )}

          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pub-btn"
            >
              VIDEO
            </a>
          )}

          {project.bibtex && (
            <button
              type="button"
              onClick={handleCopyBib}
              className="pub-btn"
            >
              {copiedBib ? 'COPIED' : 'BIBTEX'}
            </button>
          )}

          {!project.pdfUrl && project.statusNote && (
            <span className="pub-status-note">{project.statusNote}</span>
          )}
        </div>

        {showAbs && <div className="pub-abstract">{project.abstract}</div>}
      </div>
    </article>
  );
}

export default Gallery;
