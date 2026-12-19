import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile, socials } from '../../data/profile';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import contactImg from '../../assets/profile/profile-casual.jpg';
import './Contact.css';

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailjsReady = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const EMPTY = { name: '', email: '', subject: '', message: '', company: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
}

function mailtoLink({ name = '', subject = '', message = '' } = {}) {
  const params = new URLSearchParams();
  params.set('subject', subject || 'Hello from your portfolio');
  if (message || name) params.set('body', `${message}${name ? `\n\n— ${name}` : ''}`);
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, '%20')}`;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  const errors = validate(values);
  const showError = (field) => (touched[field] || status === 'invalid') && errors[field];

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.company) return; // honeypot: bots fill the hidden field
    if (Object.keys(errors).length) {
      setStatus('invalid');
      return;
    }

    // No EmailJS keys in this build (e.g. a preview): hand off to the visitor's email app.
    if (!emailjsReady) {
      window.location.href = mailtoLink(values);
      return;
    }

    setStatus('sending');
    try {
      const params = {
        name: values.name.trim(),
        from_name: values.name.trim(),
        email: values.email.trim(),
        reply_to: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      };
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, { publicKey: EMAILJS.publicKey });
      setStatus('success');
      setValues(EMPTY);
      setTouched({});
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (field) => `form__field ${showError(field) ? 'has-error' : ''}`;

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
          subtitle="Have a role, project or question? Send a message and I’ll get back to you."
        />

        <div className="contact__grid">
          <Reveal className="contact__aside">
            <div className="contact__photo-wrap">
              <img src={contactImg} alt={`${profile.name}, casual portrait`} className="contact__photo" loading="lazy" width="900" height="1200" />
            </div>

            <ul className="contact__list">
              <li className="contact__item">
                <span className="contact__icon">
                  <Icon name="mail" size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__label">Email</span>
                  <a href={`mailto:${profile.email}`} className="contact__value">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn contact__copy"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  <Icon name={copied ? 'check' : 'copy'} size={17} />
                </button>
              </li>
              <li className="contact__item">
                <span className="contact__icon">
                  <Icon name="phone" size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__label">Phone</span>
                  <a href={profile.phoneHref} className="contact__value">
                    {profile.phone}
                  </a>
                </div>
              </li>
              <li className="contact__item">
                <span className="contact__icon">
                  <Icon name="mapPin" size={18} />
                </span>
                <div className="contact__item-body">
                  <span className="contact__label">Location</span>
                  <span className="contact__value">{profile.location}</span>
                </div>
              </li>
            </ul>

            <ul className="contact__socials" aria-label="Social profiles">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    className="icon-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="contact__form-wrap card">
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <div className={fieldClass('name')}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={Boolean(showError('name'))}
                    aria-describedby={showError('name') ? 'contact-name-error' : undefined}
                    required
                  />
                  {showError('name') && (
                    <p className="form__error" id="contact-name-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={fieldClass('email')}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={Boolean(showError('email'))}
                    aria-describedby={showError('email') ? 'contact-email-error' : undefined}
                    required
                  />
                  {showError('email') && (
                    <p className="form__error" id="contact-email-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className={fieldClass('subject')}>
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is it about?"
                  value={values.subject}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={Boolean(showError('subject'))}
                  aria-describedby={showError('subject') ? 'contact-subject-error' : undefined}
                  required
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
                  placeholder="Tell me a little about the role or project…"
                  value={values.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={Boolean(showError('message'))}
                  aria-describedby={showError('message') ? 'contact-message-error' : undefined}
                  required
                />
                {showError('message') && (
                  <p className="form__error" id="contact-message-error">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot: hidden from people, tempting for spam bots. */}
              <div className="form__honeypot" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
              </div>

              <div className="form__footer">
                <button type="submit" className="btn btn--primary form__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <span className="form__spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Icon name="send" size={17} />
                      {emailjsReady ? 'Send message' : 'Open in email app'}
                    </>
                  )}
                </button>
                <a href={mailtoLink(values)} className="form__alt">
                  or email me directly
                </a>
              </div>

              <div className="form__status" role="status" aria-live="polite">
                {status === 'success' && (
                  <p className="form__notice form__notice--success">
                    <Icon name="check" size={18} />
                    Thanks! Your message has been sent. I’ll reply as soon as I can.
                  </p>
                )}
                {status === 'error' && (
                  <p className="form__notice form__notice--error">
                    <Icon name="alert" size={18} />
                    <span>
                      Sorry, the message couldn’t be sent right now.{' '}
                      <a href={mailtoLink(values)}>Send it with your email app instead</a>.
                    </span>
                  </p>
                )}
                {status === 'invalid' && Object.keys(errors).length > 0 && (
                  <p className="form__notice form__notice--error">
                    <Icon name="alert" size={18} />
                    Please fix the highlighted fields.
                  </p>
                )}
                {!emailjsReady && status === 'idle' && (
                  <p className="form__notice">
                    <Icon name="mail" size={18} />
                    Direct sending isn’t set up on this preview, so the button opens your email app with the message filled in.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <div className={`toast ${copied ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {copied && (
          <>
            <Icon name="check" size={16} />
            Email address copied
          </>
        )}
      </div>
    </section>
  );
}
