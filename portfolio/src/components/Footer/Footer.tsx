import { ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { GitHubIcon } from '../Icons/GitHubIcon';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__identity">
            <div className="site-footer__brand">
              <span className="site-footer__monogram" aria-hidden="true">
                {profile.monogram}
              </span>
              <div>
                <p className="site-footer__name">{profile.fullName}</p>
                <p className="site-footer__role">
                  {profile.title} · {profile.specialization}
                </p>
              </div>
            </div>
            <p className="site-footer__summary">{profile.summary}</p>
          </div>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Navigation</h2>
            <ul className="site-footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/projects">Projects</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2 className="site-footer__heading">Direct</h2>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${profile.email}`} className="site-footer__contact-link">
                  <Mail size={15} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__contact-link"
                >
                  <GitHubIcon size={15} />
                  <span>github.com/{profile.githubHandle}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            &copy; {year} {profile.fullName}. Built with React &amp; TypeScript.
          </p>
          <p className="site-footer__status">Available for roles &amp; project inquiries.</p>
        </div>
      </div>
    </footer>
  );
}
