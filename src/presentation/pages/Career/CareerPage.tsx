import { useEffect } from 'react';
import { COMPANY } from '../../../shared/constants/company';
import './CareerPage.scss';

export const CareerPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="career-page">
      <div className="career-page__hero section--dark">
        <div className="container">
          <h1>Карьера</h1>
        </div>
      </div>

      <section className="career-page__content section">
        <div className="container">
          <div className="career-page__text">
            <p>
              Сотрудники «Модум-Транс» — самый значимый ресурс компании. Мы ценим
              профессионализм, стремление к достижению результата, готовность работать в команде и
              брать на себя ответственность.
            </p>
            <p>
              Мы — это не только интересная работа и нестандартные задачи, но и сплоченный
              коллектив из людей, объединенных общими идеями и увлечениями.
            </p>
            <p>Присоединяйтесь к команде опытных профессионалов «Модум-Транс»!</p>
            <a
              href={COMPANY.hhUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Смотреть вакансии на hh.ru
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
