import { profile } from '../../data/profile';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './FreelanceBanner.css';

export default function FreelanceBanner() {
  const { eyebrow, title, text } = profile.freelance;

  return (
    <aside className="freelance" aria-labelledby="freelance-title">
      <div className="container">
        <Reveal className="freelance__card card card--hover">
          <span className="freelance__icon">
            <Icon name="rocket" size={26} />
          </span>

          <div className="freelance__body">
            <p className="freelance__eyebrow">
              <span className="freelance__dot" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="freelance__title" id="freelance-title">
              {title}
            </h2>
            <p className="freelance__text">{text}</p>
          </div>

          <div className="freelance__actions">
            <a href="#contact" className="btn btn--primary">
              Start a project
              <Icon name="arrowRight" size={18} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn--ghost">
              <Icon name="mail" size={18} />
              Email me
            </a>
          </div>
        </Reveal>
      </div>
    </aside>
  );
}
