import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WAGONS, getWagonsByType } from '../../../../infrastructure/data/wagons';
import type { Wagon } from '../../../../domain/entities';
import { useInView } from '../../../hooks/useInView';
import './ParkPreview.scss';

const TABS = [
  { key: 'gondola' as const, label: 'Полувагоны' },
  { key: 'tank' as const, label: 'Цистерны' },
  { key: 'platform' as const, label: 'Платформы' },
];

export const ParkPreview = () => {
  const [activeTab, setActiveTab] = useState<Wagon['type']>('gondola');
  const [activeWagon, setActiveWagon] = useState<Wagon>(WAGONS[0]);
  const [ref, inView] = useInView({ threshold: 0.15 });

  const handleTabChange = (type: Wagon['type']) => {
    setActiveTab(type);
    const wagons = getWagonsByType(type);
    if (wagons.length > 0) setActiveWagon(wagons[0]);
  };

  return (
    <section className="park-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="park-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Парк
          <br />
          <span>вагонов</span>
        </motion.h2>

        <div className="park-home__layout">
          <div className="park-home__left">
            <div className="park-home__count">
              <span className="park-home__count-value">
                {activeWagon.quantity.toLocaleString('ru-RU')}
              </span>
              <span className="park-home__count-label">единиц</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeWagon.id}
                className="park-home__wagon-image"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
              >
                <img src={activeWagon.imageUrl} alt={activeWagon.model} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="park-home__right">
            <div className="park-home__wagon-info">
              <p className="park-home__wagon-name">{activeWagon.name}</p>
            </div>

            <div className="park-home__specs-grid">
              {activeWagon.specs.map((spec) => (
                <div key={spec.label} className="park-home__spec-card">
                  <span className="park-home__spec-label">{spec.label}</span>
                  <span className="park-home__spec-dot" />
                  <span className="park-home__spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="park-home__tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`park-home__tab ${activeTab === tab.key ? 'park-home__tab--active' : ''}`}
              onClick={() => handleTabChange(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
