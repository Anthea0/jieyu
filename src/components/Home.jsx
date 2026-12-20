import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  profile,
  publications,
  newsItems,
  teachingItems,
} from '../data/siteData';

function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1500);
  };

  const inlineLinks = [
    profile.socials.scholar && {
      label: 'Google Scholar',
      href: profile.socials.scholar,
    },
    profile.socials.github && {
      label: 'GitHub',
      href: profile.socials.github,
    },
    profile.socials.linkedin && {
      label: 'LinkedIn',
      href: profile.socials.linkedin,
    },
  ].filter(Boolean);

  return (
    <main>
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-text">
          <p>
            I'm a 2nd year PhD Student in Computational Media and Arts at
            HKUST(GZ), advised by Prof.{' '}
            <a
              href={profile.advisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              {profile.advisorName}
            </a>{' '}
            at{' '}
            <a
              href={profile.labUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              {profile.labName}
            </a>
            .
          </p>

          <p>
            My research interests lie in{' '}
            <span className="bio-keyword">human-robot interaction</span> and{' '}
            <span className="bio-keyword">mechanical design</span>, with a
            strong passion for{' '}
            <span className="bio-keyword">embodied AI</span> and{' '}
            <span className="bio-keyword">companion robotics</span>. My work
            aims to develop adaptive and interactive robotic systems that
            seamlessly integrate into human environments, enhancing both
            autonomy and user experience.
          </p>

          <div className="hero-links">
            <span>
              <button
                type="button"
                className="editorial-link"
                onClick={handleCopyEmail}
                title="Click to copy email address"
              >
                {profile.email}
              </button>
              {copiedEmail && <span className="copy-toast">copied</span>}
            </span>

            {inlineLinks.map((item) => (
              <React.Fragment key={item.label}>
                <span className="hero-link-sep" aria-hidden="true">
                  /
                </span>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  {item.label}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="hero-photo">
          <div className="profile-frame">
            <picture>
              <source srcSet={profile.portraitWebp} type="image/webp" />
              <img
                src={profile.portraitFallback}
                alt={profile.name}
                loading="eager"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Selected Works (Quiet Unboxed 2x2 Grid) */}
      <section className="works-section" aria-labelledby="selected-works-heading">
        <div className="section-head">
          <h2 id="selected-works-heading" className="section-label">
            Selected Works
          </h2>
          <Link to="/projects" className="section-more-link">
            all publications →
          </Link>
        </div>

        <div className="works-grid">
          {publications
            .filter((pub) => pub.selected)
            .map((pub) => (
              <Link
              key={pub.id}
              to={`/projects?open=${pub.id}`}
              className="work-card-link"
            >
              <div className={`work-media${pub.isDiagram ? ' is-diagram' : ''}`}>
                <picture>
                  {pub.imageWebp && (
                    <source srcSet={pub.imageWebp} type="image/webp" />
                  )}
                  <img
                    src={pub.imageFallback}
                    alt={pub.title}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div>
                <h3 className="work-title">{pub.selectedTitle}</h3>
                <p className="work-meta">{pub.shortMeta}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* News */}
      <section className="timeline-section" aria-labelledby="news-heading">
        <div className="section-head">
          <h2 id="news-heading" className="section-label">
            News
          </h2>
        </div>

        <ul className="timeline-list">
          {newsItems.map((item) => (
            <li key={`${item.date}-${item.title}`} className="timeline-item">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-content">
                {item.prefix}
                {item.title &&
                  (item.pubId ? (
                    <Link
                      to={`/projects?open=${item.pubId}`}
                      className="editorial-link"
                      style={{ fontStyle: 'italic' }}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <em>{item.title}</em>
                  ))}
                {item.middle}
                <strong>{item.venue}</strong>
                {item.suffix}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Teaching */}
      <section className="timeline-section" aria-labelledby="teaching-heading">
        <div className="section-head">
          <h2 id="teaching-heading" className="section-label">
            Teaching
          </h2>
        </div>

        <ul className="timeline-list">
          {teachingItems.map((item) => (
            <li key={`${item.term}-${item.course}`} className="timeline-item">
              <div className="timeline-date">{item.term}</div>
              <div className="timeline-content">
                <strong>{item.role}</strong>, {item.course}, {item.affiliation}.
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Home;
