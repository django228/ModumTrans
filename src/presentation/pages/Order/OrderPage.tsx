import { useState, useEffect, type FormEvent } from 'react';
import './OrderPage.scss';

export const OrderPage = () => {
  const [form, setForm] = useState({
    name: '',
    type: '',
    country: '',
    inn: '',
    phone: '',
    email: '',
    consent: false,
  });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Запрос отправлен! (демо)');
  };

  return (
    <div className="order-page">
      <div className="order-page__hero section--dark">
        <div className="container">
          <h1>Запрос ценовых условий</h1>
        </div>
      </div>

      <section className="order-page__content section">
        <div className="container">
          <form className="order-page__form" onSubmit={handleSubmit}>
            <div className="order-page__field">
              <label>Имя контактного лица *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="order-page__field">
              <label>Тип ПС *</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                required
              >
                <option value="">Выберите тип ПС</option>
                <option value="gondola">Полувагон</option>
                <option value="tank">Цистерна</option>
                <option value="platform">Платформа</option>
              </select>
            </div>

            <div className="order-page__field">
              <label>Страна *</label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                required
              />
            </div>

            <div className="order-page__field">
              <label>ИНН юридического лица *</label>
              <input
                type="text"
                value={form.inn}
                onChange={(e) => setForm({ ...form, inn: e.target.value })}
                required
              />
            </div>

            <div className="order-page__field">
              <label>Телефон *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>

            <div className="order-page__field">
              <label>Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="order-page__field order-page__field--file">
              <label>Загрузить коммерческое предложение</label>
              <input type="file" />
            </div>

            <div className="order-page__consent">
              <label>
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  required
                />
                Я даю согласие на обработку моих персональных данных
              </label>
            </div>

            <button type="submit" className="btn btn--primary">
              Отправить запрос
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
