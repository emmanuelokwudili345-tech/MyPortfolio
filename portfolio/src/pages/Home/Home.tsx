import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioAssets } from '../../assets/images';
import { Button } from '../../components/Button/Button';
import { GitHubIcon } from '../../components/Icons/GitHubIcon';
import { MediaFrame } from '../../components/MediaFrame/MediaFrame';
import { PageMeta } from '../../components/PageMeta';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { services } from '../../data/services';
import { skillCategories } from '../../data/skills';
import './Home.css';

export function Home() {
  return (
    <div className="page-enter">
      <PageMeta
        title={`${profile.fullName} — ${profile.title}`}
        description={profile.heroIntro}
      />

      {/* Photo-led Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-role-row">
                <span className="eyebrow">{profile.title}</span>
                <span className="hero-role-divider" aria-hidden="true">
                  /
                </span>
                <span className="mono-label">{profile.specialization}</span>
              </div>

              <h1 className="hero-title">{profile.heroHeadline}</h1>
              <p className="hero-intro">{profile.heroIntro}</p>

              <div className="hero-actions">
                <Button to="/projects" variant="primary">
                  <span>View My Work</span>
                  <ArrowRight className="icon-shift" aria-hidden="true" />
                </Button>
                <Button to="/about" variant="secondary">
                  <span>About Me</span>
                </Button>
                <Button to="/contact" variant="ghost">
                  <span>Get In Touch</span>
                </Button>
              </div>

              <div className="hero-meta-bar">
                <a href={`mailto:${profile.email}`} className="hero-meta-link">
                  <Mail size={15} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-meta-link"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-media">
              <MediaFrame
                asset={portfolioAssets.portrait}
                aspect="portrait"
                label="Portrait Photograph"
                priority
              />
              <div className="hero-media-caption">
                <div>
                  <p className="hero-media-caption__name">{profile.fullName}</p>
                  <p className="hero-media-caption__role">{profile.specialization}</p>
                </div>
                <span className="hero-media-caption__tag">Frontend · Web</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section section--bordered">
        <div className="container">
          <SectionHeader
            eyebrow="01 // Selected Work"
            title="Projects built with focus and structure"
            description="A collection of web applications spanning media discovery, full-stack single-store e-commerce, browser-based document tooling, and responsive storefront interfaces."
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>All Projects</span>
                <ArrowRight className="icon-shift" aria-hidden="true" />
              </Button>
            }
          />

          <div className="home-projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Core Stack */}
      <section className="section section--bordered section--surface">
        <div className="container">
          <SectionHeader
            eyebrow="02 // Capabilities"
            title="Frontend craft backed by practical full-stack fluency"
            description="Focused on building dependable interfaces and web products from clear structure through responsive implementation."
            action={
              <Button to="/services" variant="secondary" size="sm">
                <span>Explore Services</span>
                <ArrowRight className="icon-shift" aria-hidden="true" />
              </Button>
            }
          />

          <div className="home-capabilities-grid">
            <div className="home-services-list">
              {services.map((service) => (
                <Link key={service.id} to="/services" className="home-service-row">
                  <span className="home-service-row__index">{service.index}</span>
                  <div className="home-service-row__content">
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                  </div>
                  <ArrowRight size={16} className="home-service-row__arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>

            <aside className="home-stack-panel" aria-label="Core technical stack">
              <div className="home-stack-panel__header">
                <span className="eyebrow">Core Stack</span>
                <Link to="/about" className="home-stack-panel__link">
                  Full Profile
                </Link>
              </div>
              <div className="home-stack-groups">
                {skillCategories.map((group) => (
                  <div key={group.id} className="home-stack-group">
                    <h3 className="home-stack-group__title">{group.category}</h3>
                    <ul className="home-stack-group__items">
                      {group.items.map((item) => (
                        <li key={item} className="home-stack-chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section section--bordered">
        <div className="container">
          <div className="home-cta-band">
            <div className="home-cta-band__copy">
              <span className="eyebrow">03 // Next Step</span>
              <h2 className="home-cta-band__title">
                Looking for a frontend-focused software engineer?
              </h2>
              <p className="home-cta-band__desc">
                Whether you are hiring for a software engineering role or planning a web product,
                I would be glad to discuss how I can contribute.
              </p>
            </div>
            <div className="home-cta-band__actions">
              <Button to="/contact" variant="primary">
                <span>Get In Touch</span>
                <ArrowRight className="icon-shift" aria-hidden="true" />
              </Button>
              <Button href={`mailto:${profile.email}`} variant="secondary" external={false}>
                <Mail aria-hidden="true" />
                <span>Email Directly</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
