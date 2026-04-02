import { Link } from 'react-router-dom';
import { COMPANY } from '../../../shared/constants/company';
import './Footer.scss';

const WheelIcon = () => (
  <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="18" stroke="#e63946" strokeWidth="3" />
    <circle cx="20" cy="20" r="6" fill="#e63946" />
    <line x1="20" y1="2" x2="20" y2="14" stroke="#e63946" strokeWidth="2.5" />
    <line x1="20" y1="26" x2="20" y2="38" stroke="#e63946" strokeWidth="2.5" />
    <line x1="2" y1="20" x2="14" y2="20" stroke="#e63946" strokeWidth="2.5" />
    <line x1="26" y1="20" x2="38" y2="20" stroke="#e63946" strokeWidth="2.5" />
    <line x1="7.3" y1="7.3" x2="15.5" y2="15.5" stroke="#e63946" strokeWidth="2.5" />
    <line x1="24.5" y1="24.5" x2="32.7" y2="32.7" stroke="#e63946" strokeWidth="2.5" />
    <line x1="32.7" y1="7.3" x2="24.5" y2="15.5" stroke="#e63946" strokeWidth="2.5" />
    <line x1="15.5" y1="24.5" x2="7.3" y2="32.7" stroke="#e63946" strokeWidth="2.5" />
  </svg>
);

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__col footer__col--info">
            <Link to="/" className="footer__logo">
              <WheelIcon />
            </Link>
            <a href={`mailto:${COMPANY.email}`} className="footer__contact">
              {COMPANY.email}
            </a>
            <a href={`tel:${COMPANY.phone}`} className="footer__contact">
              {COMPANY.phone}
            </a>
            <p className="footer__address">{COMPANY.address}</p>
          </div>

          <div className="footer__col">
            <Link to="/company/about" className="footer__link">О компании</Link>
            <Link to="/company/history" className="footer__link">История</Link>
            <Link to="/company/news" className="footer__link">Новости</Link>
            <Link to="/company/massmedia" className="footer__link">СМИ о нас</Link>
            <Link to="/company/social-responsibility" className="footer__link">
              Социальная ответственность
            </Link>
            <Link to="/career/vacancy" className="footer__link">Карьера</Link>
          </div>

          <div className="footer__col">
            <Link to="/park" className="footer__link">Парк</Link>
            <Link to="/services" className="footer__link">Услуги</Link>
          </div>

          <div className="footer__col">
            <Link to="/contacts/office" className="footer__link">Контакты</Link>
            <Link to="/order" className="footer__link">Запрос цены</Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© Модум-Транс, 2010–{new Date().getFullYear()}</p>
          <div className="footer__legal">
            <Link to="/assessment">Оценка условий труда</Link>
            <Link to="/policy">Политика в отношении обработки персональных данных</Link>
            <Link to="/policy">Согласие на обработку персональных данных</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
