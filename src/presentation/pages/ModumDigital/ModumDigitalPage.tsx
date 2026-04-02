import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './ModumDigitalPage.scss';

const PRODUCTS = [
  { title: 'Личный кабинет клиента', desc: 'Удобный онлайн-сервис для клиента с персонализированным доступом. Клиент может оперативно подать заявку на перевозку, согласовать стоимость, получить данные о дислокации вагонов.' },
  { title: 'Транспортная задача', desc: 'Автоматизированное составление цепочек рейсов, которые дают максимальный валовый доход.' },
  { title: 'Интерактивная карта', desc: 'Инструмент предоставляет данные о местоположении и состоянии парка, прогнозирует время прибытия и отправления вагонов.' },
  { title: 'Расчет доходности в схеме', desc: 'Механизм позволяет заранее увидеть логистическую схему целиком, оценить эффективность перевозки по клиенту или направлению.' },
];

export const ModumDigitalPage = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="digital-page">
      <div className="digital-page__hero section--dark">
        <div className="container">
          <h1>
            Modum <span>Digital</span>
          </h1>
          <p className="digital-page__tagline">Цифровые инструменты для роста прибыли</p>
          <img
            src="https://modumtrans.ru/digital/animation.gif"
            alt="Modum Digital"
            className="digital-page__hero-gif"
          />
          <p className="digital-page__desc">
            Modum Digital — цифровые решения для оперативного управления железнодорожными перевозками.
            Мы подбираем алгоритм — вы повышаете доходность бизнеса.
          </p>
        </div>
      </div>

      <section className="digital-page__products section" ref={ref}>
        <div className="container">
          <h2>Над какими продуктами работаем</h2>
          <div className="digital-page__grid">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.title}
                className="digital-page__card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
