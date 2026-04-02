import { motion } from 'framer-motion';
import { PARTNERS } from '../../../../infrastructure/data/partners';
import { useInView } from '../../../hooks/useInView';
import './PartnersSection.scss';

export const PartnersSection = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const clients = PARTNERS.filter((p) => p.category === 'client');

  return (
    <section className="partners-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="partners-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Партнеры
          <br />
          <span>и клиенты</span>
        </motion.h2>

        <motion.p
          className="partners-home__desc"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Компания сотрудничает с ключевыми грузоотправителями угольной продукции
          и активно взаимодействует с ведущими производителями и прямыми
          грузоотправителями других отраслей промышленности, а также отправителями
          контейнеров.
        </motion.p>
      </div>

      <div className="partners-home__marquee">
        <div className="partners-home__track">
          {[...clients, ...clients].map((partner, i) => (
            <div key={`${partner.id}-${i}`} className="partners-home__logo">
              <img src={partner.logoUrl} alt={partner.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
