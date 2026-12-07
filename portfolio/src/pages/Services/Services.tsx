import { ArrowRight, Check, Globe, Layout, RefreshCw, ShoppingBag } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { PageMeta } from '../../components/PageMeta';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { services, type ServiceIconName } from '../../data/services';
import './Services.css';

const iconMap: Record<ServiceIconName, typeof Globe> = {
  globe: Globe,
  layout: Layout,
  'shopping-bag': ShoppingBag,
  'refresh-cw': RefreshCw,
};

const workflowSteps = [
  {
    step: '01',
    title: 'Scope & Structure',
    description:
      'Clarify the product goals, target users, page structure, and technical constraints before writing production code.',
  },
  {
    step: '02',
    title: 'Interface & Engineering',
    description:
      'Build modular, type-safe components with responsive CSS layouts, accessible controls, and clean data flows.',
  },
  {
    step: '03',
    title: 'Review & Delivery',
    description:
      'Verify layout consistency across screen sizes, check edge cases, and ensure the final codebase is easy to maintain.',
  },
];

export function Services() {
  return (
    <div className="page-enter">
      <PageMeta
        title="Services"
        description="Web and frontend engineering services offered by Okwudili Emmanuel Ifeanyi: Website Development, Frontend Development, E-Commerce Development, and Website Redesign."
      />

      <section className="section">
        <div className="container">
          <header className="services-header">
            <span className="eyebrow">Services</span>
            <h1 className="services-header__title">Focused web and frontend engineering</h1>
            <p className="services-header__desc">
              Practical development services tailored for businesses, startups, and product teams
              looking for clean, dependable websites and frontend applications.
            </p>
          </header>

          <div className="services-grid">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <article key={service.id} className="service-card">
                  <div className="service-card__top">
                    <span className="service-card__icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.75} />
                    </span>
                    <span className="service-card__index">{service.index}</span>
                  </div>

                  <h2 className="service-card__title">{service.title}</h2>
                  <p className="service-card__summary">{service.summary}</p>

                  <ul className="service-card__list">
                    {service.deliverables.map((item) => (
                      <li key={item} className="service-card__item">
                        <Check size={15} className="service-card__check" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--bordered section--surface">
        <div className="container">
          <SectionHeader
            eyebrow="Working Process"
            title="Straightforward collaboration from brief to launch"
          />

          <div className="workflow-grid">
            {workflowSteps.map((item) => (
              <article key={item.step} className="workflow-card">
                <span className="workflow-card__step">{item.step}</span>
                <h3 className="workflow-card__title">{item.title}</h3>
                <p className="workflow-card__desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="services-cta">
            <div className="services-cta__copy">
              <h2>Have a website or frontend project in mind?</h2>
              <p>Share your requirements and timeline to get started.</p>
            </div>
            <div className="services-cta__actions">
              <Button to="/contact" variant="primary">
                <span>Discuss a Project</span>
                <ArrowRight className="icon-shift" aria-hidden="true" />
              </Button>
              <Button to="/projects" variant="secondary">
                <span>See Past Work</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
