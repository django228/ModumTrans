import { motion } from 'framer-motion';
import { useInView } from '../../../hooks/useInView';
import './ServicesPreview.scss';

const SERVICES = [
  {
    title: 'Предоставление подвижного состава',
    description: 'Под перевозку широкой номенклатуры грузов',
  },
  {
    title: 'Аренда подвижного состава',
    description: 'Предоставление универсального и специализированного подвижного состава в арендное пользование',
  },
];

export const ServicesPreview = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section className="services-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="services-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Услуги
        </motion.h2>

        <div className="services-home__grid">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              className="services-home__card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
            >
              <div className="services-home__card-visual">
                <svg viewBox="0 0 300 120" fill="none">
                  <rect x="10" y="40" width="180" height="50" rx="4" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                  <circle cx="40" cy="90" r="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                  <circle cx="160" cy="90" r="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                  <rect x="200" y="50" width="80" height="30" rx="4" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <line x1="10" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
                </svg>
              </div>
              <h3 className="services-home__card-title">{s.title}</h3>
              <p className="services-home__card-desc">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
