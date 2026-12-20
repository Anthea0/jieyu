import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { profile } from '../data/siteData';

function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const isPublications =
    location.pathname === '/projects' || location.pathname === '/publications';

  return (
    <header className="site-header">
      <Link to="/" className="site-brand">
        {profile.name}
      </Link>

      <div className="header-right">
        <nav className="site-nav" aria-label="Primary navigation">
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-item-link${isActive ? ' active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    about
                    {isActive && <span className="nav-active-dot" />}
                  </>
                )}
              </NavLink>
            </li>
            <li>
              <Link
                to="/projects"
                className={`nav-item-link${isPublications ? ' active' : ''}`}
              >
                publications
                {isPublications && <span className="nav-active-dot" />}
              </Link>
            </li>
            <li>
              <NavLink
                to="/cv"
                className={({ isActive }) =>
                  `nav-item-link${isActive ? ' active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    cv
                    {isActive && <span className="nav-active-dot" />}
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          ) : (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
