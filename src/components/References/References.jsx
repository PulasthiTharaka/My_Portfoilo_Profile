import { useState } from 'react';
import { references, referencesConfig } from '../../data/references';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './References.css';

const initials = (name) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, '')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

export default function References() {
  const contactsAllowed = referencesConfig.showContactsByDefault !== null;
  const [showContacts, setShowContacts] = useState(Boolean(referencesConfig.showContactsByDefault));

  return (
    <section id="references" className="section references" aria-labelledby="references-title">
      <div className="container">
        <div className="references__head">
          <SectionHeading id="references-title" eyebrow="References" title="People I’ve worked with" />
          {contactsAllowed ? (
            <Reveal>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                aria-expanded={showContacts}
                onClick={() => setShowContacts((s) => !s)}
              >
                <Icon name={showContacts ? 'eyeOff' : 'eye'} size={16} />
                {showContacts ? 'Hide contact details' : 'Show contact details'}
              </button>
            </Reveal>
          ) : (
            <p className="references__note">Contact details available on request.</p>
          )}
        </div>

        <ul className="references__grid">
          {references.map((ref, i) => (
            <Reveal as="li" key={ref.id} delay={i * 80} className="references__item">
              <article className="ref-card card">
                <Icon name="quote" size={28} className="ref-card__quote" />
                <div className="ref-card__person">
                  <span className="ref-card__avatar" aria-hidden="true">
                    {initials(ref.name)}
                  </span>
                  <div>
                    <h3 className="ref-card__name">{ref.name}</h3>
                    <p className="ref-card__role">{ref.role}</p>
                    <p className="ref-card__company">{ref.company}</p>
                  </div>
                </div>

                {contactsAllowed && showContacts && (
                  <ul className="ref-card__contacts">
                    <li>
                      <Icon name="phone" size={15} />
                      <a href={`tel:${ref.phone.replace(/\s/g, '')}`}>{ref.phone}</a>
                    </li>
                    <li>
                      <Icon name="mail" size={15} />
                      <a href={`mailto:${ref.email}`}>{ref.email}</a>
                    </li>
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
