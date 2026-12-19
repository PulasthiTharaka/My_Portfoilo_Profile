import useScrolled from '../../hooks/useScrolled';
import Icon from '../Icon/Icon';
import './BackToTop.css';

export default function BackToTop() {
  const visible = useScrolled(700);

  return (
    <a href="#home" className={`back-to-top ${visible ? 'is-visible' : ''}`} aria-label="Back to top" tabIndex={visible ? 0 : -1}>
      <Icon name="arrowUp" size={20} />
    </a>
  );
}
