import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { GitHubIcon } from '../../components/Icons/GitHubIcon';
import { PageMeta } from '../../components/PageMeta';
import { profile } from '../../data/profile';
import './Contact.css';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

const rawEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? '';
const isFormspreeConfigured = Boolean(
  rawEndpoint &&
    rawEndpoint.startsWith('https://') &&
    !rawEndpoint.includes('your_form_id'),
);

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isFormspreeConfigured) {
      setStatus('error');
      setFeedback(
        'Formspree endpoint is not configured yet. Add VITE_FORMSPREE_ENDPOINT to your .env file or use the direct email link.',
      );
      return;
    }

    if (form.honeypot) {
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(rawEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'Portfolio Inquiry',
          message: form.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        errors?: { message?: string }[];
      } | null;

      if (!response.ok) {
        const apiError =
          payload?.errors?.map((item) => item.message).filter(Boolean).join(', ') ||
          payload?.error ||
          'Unable to send your message right now. Please try emailing directly.';
        setStatus('error');
        setFeedback(apiError);
        return;
      }

      setStatus('success');
      setFeedback('Thank you. Your message has been sent successfully.');
      setForm(initialForm);
    } catch {
      setStatus('error');
      setFeedback(
        'Network error while submitting the form. Please check your connection or email directly.',
      );
    }
  }

  return (
    <div className="page-enter">
      <PageMeta
        title="Contact"
        description={`Get in touch with ${profile.fullName} for software engineering roles, frontend development, or website projects.`}
      />

      <section className="section">
        <div className="container">
          <header className="contact-header">
            <span className="eyebrow">Contact</span>
            <h1 className="contact-header__title">Get in touch</h1>
            <p className="contact-header__desc">
              Available for software engineering opportunities, frontend collaborations, and
              website projects. Send a message below or reach out directly via email or GitHub.
            </p>
          </header>

          <div className="contact-grid">
            <aside className="contact-channels" aria-label="Direct contact channels">
              <div className="contact-card">
                <h2 className="contact-card__heading">Direct Channels</h2>

                <div className="contact-channel-item">
                  <span className="contact-channel-item__label">Email</span>
                  <div className="contact-email-row">
                    <a href={`mailto:${profile.email}`} className="contact-channel-link">
                      <Mail size={16} aria-hidden="true" />
                      <span>{profile.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="contact-copy-btn"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="contact-channel-item">
                  <span className="contact-channel-item__label">GitHub</span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel-link"
                  >
                    <GitHubIcon size={16} />
                    <span>github.com/{profile.githubHandle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="contact-note">
                <h3 className="contact-note__title">What to include</h3>
                <p className="contact-note__text">
                  If you are writing about a role or a project, feel free to share the scope,
                  timeline, and any relevant links so I can respond constructively.
                </p>
              </div>
            </aside>

            <div className="contact-form-panel">
              {!isFormspreeConfigured && (
                <div className="contact-config-banner" role="note">
                  <AlertCircle size={18} aria-hidden="true" />
                  <div>
                    <p className="contact-config-banner__title">Formspree setup required</p>
                    <p className="contact-config-banner__text">
                      Set <code>VITE_FORMSPREE_ENDPOINT</code> in <code>portfolio/.env</code> to
                      activate live submissions. Until then, please email{' '}
                      <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {/* Honeypot anti-spam field */}
                <div className="contact-form__honeypot" aria-hidden="true">
                  <label htmlFor="contact-company">Leave this field blank</label>
                  <input
                    id="contact-company"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                  />
                </div>

                <div className="contact-form__row">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="form-input"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Role opportunity, website project, or inquiry"
                    className="form-input"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Share a brief overview of your role or project..."
                    className="form-input form-textarea"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {status === 'success' && (
                  <div className="form-status form-status--success" role="status">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="form-status form-status--error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="contact-form__actions">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={status === 'submitting' || !isFormspreeConfigured}
                  >
                    <Send aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
