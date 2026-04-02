import { motion } from 'framer-motion';
import { STATS } from '../../../../shared/constants/company';
import './HeroSection.scss';

export const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__content container">
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Оператор грузовых
          <br />
          железнодорожных перевозок
        </motion.h1>

        <motion.div
          className="hero__brand"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          modum
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          <div className="hero__stat hero__stat--main">
            <span className="hero__stat-value">{STATS.wagonsInManagement}</span>
            <span className="hero__stat-label">вагонов в управлении</span>
          </div>
          <div className="hero__stat-row">
            <div className="hero__stat">
              <span className="hero__stat-value">{STATS.cargoTransported}</span>
              <span className="hero__stat-label">
                грузов перевезено в {STATS.cargoTransportedYear} году
              </span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">{STATS.averageFleetAge}</span>
              <span className="hero__stat-label">средний возраст парка</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
