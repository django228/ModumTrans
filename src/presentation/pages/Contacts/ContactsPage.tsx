import { useEffect } from 'react';
import { COMPANY, METRO_STATIONS, BUS_STOPS } from '../../../shared/constants/company';
import './ContactsPage.scss';

export const ContactsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="contacts-page">
      <div className="contacts-page__hero section--dark">
        <div className="container">
          <h1>Контакты</h1>
        </div>
      </div>

      <section className="contacts-page__content section">
        <div className="container">
          <div className="contacts-page__grid">
            <div className="contacts-page__info">
              <div className="contacts-page__block">
                <span className="contacts-page__label">Телефон</span>
                <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
              </div>
              <div className="contacts-page__block">
                <span className="contacts-page__label">Факс</span>
                <a href={`tel:${COMPANY.fax}`}>{COMPANY.fax}</a>
              </div>
              <div className="contacts-page__block">
                <span className="contacts-page__label">Почта</span>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
              <div className="contacts-page__block">
                <span className="contacts-page__label">Пресс-центр</span>
                <a href={`mailto:${COMPANY.pressEmail}`}>{COMPANY.pressEmail}</a>
              </div>
              <div className="contacts-page__block">
                <span className="contacts-page__label">Карьера</span>
                <a href={`mailto:${COMPANY.hrEmail}`}>{COMPANY.hrEmail}</a>
              </div>

              <div className="contacts-page__transport">
                <h3>Метро:</h3>
                {METRO_STATIONS.map((s) => (
                  <div key={s.name} className="contacts-page__station">
                    <span>{s.name}</span>
                    <span>{s.distance}</span>
                  </div>
                ))}
                <h3>Наземный транспорт:</h3>
                {BUS_STOPS.map((s) => (
                  <div key={s.name} className="contacts-page__station">
                    <span>{s.name}</span>
                    <span>{s.distance}</span>
                  </div>
                ))}
              </div>

              <div className="contacts-page__address">
                <h3>Адрес офиса</h3>
                <p>{COMPANY.address}</p>
              </div>

              <div className="contacts-page__requisites">
                <h3>Реквизиты</h3>
                <div className="contacts-page__req-grid">
                  <div><span>ИНН</span><strong>{COMPANY.inn}</strong></div>
                  <div><span>КПП</span><strong>{COMPANY.kpp}</strong></div>
                  <div><span>ОГРН</span><strong>{COMPANY.ogrn}</strong></div>
                  <div><span>ОКПО</span><strong>{COMPANY.okpo}</strong></div>
                </div>
              </div>
            </div>

            <div className="contacts-page__map">
              <iframe
                title="Карта офиса"
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A1&source=constructor&ll=37.607&spn=0.01,0.005&z=16&pt=37.607,55.738"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 16, minHeight: 500 }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
