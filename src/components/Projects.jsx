import React, { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Gallery from './Gallery';
import { publications } from '../data/siteData';

function Projects() {
  const [searchParams] = useSearchParams();
  const openPubId = searchParams.get('open');

  const publicationsByYear = useMemo(() => {
    const groups = [];
    const byYear = new Map();
    publications.forEach((pub) => {
      if (!byYear.has(pub.year)) {
        const entry = { year: pub.year, items: [] };
        byYear.set(pub.year, entry);
        groups.push(entry);
      }
      byYear.get(pub.year).items.push(pub);
    });
    return groups;
  }, []);

  useEffect(() => {
    if (!openPubId) {
      window.scrollTo(0, 0);
      return;
    }
    const target = document.getElementById(`pub-${openPubId}`);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [openPubId]);

  return (
    <main>
      <div className="page-header">
        <h1 className="page-title">publications</h1>
        <p className="page-subtitle">
          in reversed chronological order · * indicates equal contribution
        </p>
      </div>

      {publicationsByYear.map((yearGroup) => (
        <section key={yearGroup.year} className="year-group">
          <div className="year-divider">
            <span className="year-label">{yearGroup.year}</span>
            <hr className="year-rule" />
          </div>

          {yearGroup.items.map((pub) => (
            <Gallery
              key={pub.id}
              project={pub}
              defaultExpanded={openPubId === pub.id}
            />
          ))}
        </section>
      ))}
    </main>
  );
}

export default Projects;
