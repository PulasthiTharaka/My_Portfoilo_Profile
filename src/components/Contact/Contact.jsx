import { useEffect, useRef, useState } from 'react';
import { profile, socials } from '../../data/profile';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import contactImg from '../../assets/profile/profile-casual.jpg';
import './Contact.css';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const github = socials.find((s) => s.id === 'github');
const linkedin = socials.find((s) => s.id === 'linkedin');

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please check this email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

// Spaces become %20 and line breaks %0D%0A, the format the mailto standard (RFC 6068) asks for.
function buildMailto({ name, email, subject, message }) {
  const signature = [`— ${name.trim()}`, email.trim()].filter(Boolean).join('\n');
  const body = `${message.trim()}\n\n${signature}`.replace(/\r?\n/g, '\r\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copyState, setCopyState] = useState('idle'); // idle | copied | failed
  const copied = copyState === 'copied';
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const errors = validate(values);
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setOpened(false);
  };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const copyEmail = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Clipboard blocked (old browser / insecure context): fall back to a hidden textarea.
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    }
    setCopyState(ok ? 'copied' : 'failed');
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState('idle'), ok ? 2200 : 6000);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) return;
    window.location.href = buildMailto(values);
    setOpened(true);
  };

  const fieldClass = (field) => `form__field ${showError(field) ? 'has-error' : ''}`;
  const errorProps = (field) => ({
    'aria-invalid': Boolean(showError(field)),
    'aria-describedby': showError(field) ? `contact-${field}-error` : undefined,
  });

  return (
    <section id="contact" className="section section--alt contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title={
            <>
              Let’s build something <span className="text-gradient">reliable</span>
            </>
          }
          subtitle="Have a role, project or question? Email me directly, or find me on LinkedIn and GitHub."
        />

        <div className="contact__grid">
          <Reveal className="contact__aside">
            <div className="contact__photo-wrap">
              <img
                src={contactImg}
                alt={`${profile.name}, casual portrait`}
                className="contact__photo"
                loading="lazy"
                width="900"
                height="1200"
              />
              <div className="contact__email-bar">
                <div className="contact__email-text">
                  <span className="contact__label">Email me at</span>
                  <a href={`mailto:${profile.email}`} className="contact__email">
                    {profile.email}
                  </a>
                </div>
                <button type="button" className={`btn btn--primary btn--sm contact__copy ${copied ? 'is-copied' : ''}`} onClick={copyEmail}>
                  <Icon name={copied ? 'check' : 'copy'} size={16} />
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              </div>
            </div>

            <ul className="contact__actions">
              <li>
                <a href={`mailto:${profile.email}`} className="quick-card">
                  <span className="quick-card__icon">
                    <Icon name="mail" size={20} />
                  </span>
                  <span className="quick-card__label">Email</span>
                  <span className="quick-card__value">Open mail app</span>
                </a>
              </li>
              <li>
                <a href={github.href} target="_blank" rel="noopener noreferrer" className="quick-card">
                  <span className="quick-card__icon">
                    <Icon name="github" size={20} />
                  </span>
                  <span className="quick-card__label">GitHub</span>
                  <span className="quick-card__value">@{profile.githubUser}</span>
                </a>
              </li>
              <li>
                <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="quick-card">
                  <span className="quick-card__icon">
                    <Icon name="linkedin" size={20} />
                  </span>
                  <span className="quick-card__label">LinkedIn</span>
                  <span className="quick-card__value">View profile</span>
                </a>
              </li>
              <li>
                <a href={profile.cvUrl} download={profile.cvFileName} className="quick-card">
                  <span className="quick-card__icon">
                    <Icon name="download" size={20} />
                  </span>
                  <span className="quick-card__label">CV</span>
                  <span className="quick-card__value">Download PDF</span>
                </a>
              </li>
            </ul>

            <p className="contact__location">
              <Icon name="mapPin" size={16} />
              {profile.location}
            </p>
          </Reveal>

          <Reveal delay={100} className="contact__form-wrap card">
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__intro">
                <h3 className="form__title">Write a message</h3>
                <p className="form__hint">
                  This opens your own email app with everything filled in, so your message comes straight to my inbox.
                </p>
              </div>

              <div className={fieldClass('name')}>
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={onChange}
                  onBlur={onBlur}
                  required
                  {...errorProps('name')}
                />
                {showError('name') && (
                  <p className="form__error" id="contact-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={fieldClass('email')}>
                <label htmlFor="contact-email">
                  Your email <span className="form__optional">(optional)</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  {...errorProps('email')}
                />
                {showError('email') && (
                  <p className="form__error" id="contact-email-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={fieldClass('subject')}>
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project inquiry / Role opportunity"
                  value={values.subject}
                  onChange={onChange}
                  onBlur={onBlur}
                  required
                  {...errorProps('subject')}
                />
                {showError('subject') && (
                  <p className="form__error" id="contact-subject-error">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className={fieldClass('message')}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project or opportunity..."
                  maxLength={1500}
                  value={values.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  required
                  {...errorProps('message')}
                />
                {showError('message') && (
                  <p className="form__error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form__footer">
                <button type="submit" className="btn btn--primary form__submit">
                  <Icon name="send" size={17} />
                  Open in email app
                </button>
                <button type="button" className="form__alt" onClick={copyEmail}>
                  {copied ? 'Email copied!' : 'or copy my email address'}
                </button>
              </div>

              <div className="form__status" role="status" aria-live="polite">
                {opened && (
                  <p className="form__notice form__notice--success">
                    <Icon name="check" size={18} />
                    <span>
                      Your email app should now be open with the message ready to send. Nothing happened?{' '}
                      <button type="button" className="form__inline-btn" onClick={copyEmail}>
                        Copy my email
                      </button>{' '}
                      and paste it into any mail service.
                    </span>
                  </p>
                )}
                {submitted && !opened && Object.keys(errors).length > 0 && (
                  <p className="form__notice form__notice--error">
                    <Icon name="alert" size={18} />
                    Please fix the highlighted fields.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <div className={`toast ${copyState !== 'idle' ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {copied && (
          <>
            <Icon name="check" size={16} />
            Copied! {profile.email}
          </>
        )}
        {copyState === 'failed' && (
          <>
            <Icon name="alert" size={16} />
            Couldn’t copy. My email is {profile.email}
          </>
        )}
      </div>
    </section>
  );
}
