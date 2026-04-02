import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './ServicesPage.scss';

const SERVICES = [
  {
    title: 'Предоставление подвижного состава',
    description: 'Под перевозку широкой номенклатуры грузов',
    image: 'https://modumtrans.ru/services/train-1.png',
  },
  {
    title: 'Аренда подвижного состава',
    description:
      'Предоставление универсального и специализированного подвижного состава в арендное пользование',
    image: 'https://modumtrans.ru/services/train-2.png',
  },
];

export const ServicesPage = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="services-page">
      <div className="services-page__hero section--dark">
        <div className="container">
          <h1>Услуги</h1>
          <p>
            ООО «Модум-Транс» предоставляет широкий спектр услуг, связанных с организацией
            железнодорожных перевозок и транспортной логистикой.
          </p>
        </div>
      </div>

      <section className="services-page__content section" ref={ref}>
        <div className="container">
          <div className="services-page__grid">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                className="services-page__card"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="services-page__card-images">
                  <img src={s.image} alt={s.title} />
                </div>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
