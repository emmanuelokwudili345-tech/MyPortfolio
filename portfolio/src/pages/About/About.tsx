import { ArrowRight, Mail } from 'lucide-react';
import { portfolioAssets } from '../../assets/images';
import { Button } from '../../components/Button/Button';
import { GitHubIcon } from '../../components/Icons/GitHubIcon';
import { MediaFrame } from '../../components/MediaFrame/MediaFrame';
import { PageMeta } from '../../components/PageMeta';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { profile } from '../../data/profile';
import { skillCategories } from '../../data/skills';
import './About.css';

export function About() {
  return (
    <div className="page-enter">
      <PageMeta
        title="About"
        description={`Learn about ${profile.fullName}, a ${profile.title} specializing in ${profile.specialization}, and explore his technical skills and approach to building software.`}
      />

      {/* Profile Intro */}
      <section className="section">
        <div className="container">
          <div className="about-hero">
            <div className="about-hero__media">
              <MediaFrame
                asset={portfolioAssets.portrait}
                aspect="portrait"
                label="Portrait Photograph"
                priority
              />
            </div>

            <div className="about-hero__content">
              <span className="eyebrow">About Me</span>
              <h1 className="about-hero__title">{profile.fullName}</h1>
              <p className="about-hero__subtitle">
                {profile.title} · {profile.specialization}
              </p>

              <p className="about-hero__lead">{profile.aboutLead}</p>

              <div className="about-hero__body">
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="about-hero__actions">
                <Button to="/projects" variant="primary">
                  <span>View My Projects</span>
                  <ArrowRight className="icon-shift" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary">
                  <Mail aria-hidden="true" />
                  <span>Contact Me</span>
                </Button>
                <Button href={profile.githubUrl} variant="ghost">
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Approach */}
      <section className="section section--bordered section--surface">
        <div className="container">
          <SectionHeader
            eyebrow="01 // Approach"
            title="How I approach building software"
            description="Practical engineering decisions guided by usability, clean architecture, and honest scope."
          />

          <div className="about-principles-grid">
            {profile.engineeringPrinciples.map((principle, index) => (
              <article key={principle.title} className="principle-card">
                <span className="principle-card__index">0{index + 1}</span>
                <h3 className="principle-card__title">{principle.title}</h3>
                <p className="principle-card__desc">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section section--bordered">
        <div className="container">
          <SectionHeader
            eyebrow="02 // Technical Stack"
            title="Technologies I work with"
            description="Organized by area of application across frontend interfaces, backend services, data persistence, and development tooling."
          />

          <div className="skills-grid">
            {skillCategories.map((group) => (
              <article key={group.id} className="skill-card">
                <div className="skill-card__head">
                  <h3 className="skill-card__title">{group.category}</h3>
                  <p className="skill-card__desc">{group.description}</p>
                </div>
                <ul className="skill-card__list" aria-label={`${group.category} technologies`}>
                  {group.items.map((item) => (
                    <li key={item} className="skill-card__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
