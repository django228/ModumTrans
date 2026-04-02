import { useEffect } from 'react';
import './PolicyPage.scss';

export const PolicyPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="policy-page">
      <div className="policy-page__hero section--dark">
        <div className="container">
          <h1>Политика в отношении обработки персональных данных</h1>
        </div>
      </div>
      <section className="policy-page__content section">
        <div className="container">
          <p>
            Политика ООО «Модум-Транс» определяет общие цели, правовые основания, условия и
            способы обработки персональных данных, категории и перечень обрабатываемых персональных
            данных, права и обязанности субъектов персональных данных, а также меры по обеспечению
            безопасности персональных данных.
          </p>
          <p>
            Полный текст политики доступен на{' '}
            <a href="https://modumtrans.ru/policy" target="_blank" rel="noopener noreferrer">
              официальном сайте компании
            </a>.
          </p>
        </div>
      </section>
    </div>
  );
};
