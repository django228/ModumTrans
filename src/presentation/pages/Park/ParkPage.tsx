import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WAGONS, getWagonsByType } from '../../../infrastructure/data/wagons';
import type { Wagon } from '../../../domain/entities';
import './ParkPage.scss';

const TABS = [
  { key: 'gondola' as const, label: 'Полувагоны', anchor: 'gondola' },
  { key: 'tank' as const, label: 'Цистерны', anchor: 'tank' },
  { key: 'platform' as const, label: 'Платформы', anchor: 'platform' },
];

const Wagon360 = ({ wagon }: { wagon: Wagon }) => {
  const [frame, setFrame] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const totalFrames = wagon.frameCount ?? 36;

  const pad = (n: number) => String(n).padStart(5, '0');
  const src = wagon.image360Prefix
    ? `${wagon.image360Prefix}${pad(frame)}.png`
    : wagon.imageUrl;

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - lastX.current;
      if (Math.abs(dx) > 8) {
        setFrame((f) => (f + (dx > 0 ? 1 : -1) + totalFrames) % totalFrames);
        lastX.current = e.clientX;
      }
    },
    [totalFrames]
  );

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  return (
    <div
      className="wagon-360"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      style={{ cursor: 'grab' }}
    >
      <div className="wagon-360__circle" />
      <img src={src} alt={wagon.model} className="wagon-360__img" draggable={false} />
      <span className="wagon-360__hint">↔ Перетащите для вращения</span>
    </div>
  );
};

const WagonCard = ({ wagon }: { wagon: Wagon }) => (
  <div className="park-page__wagon">
    <div className="park-page__wagon-header">
      <span className="park-page__wagon-type">
        {wagon.type === 'gondola' ? 'полувагон' : wagon.type === 'tank' ? 'цистерна' : 'платформа'}
      </span>
      <h3 className="park-page__wagon-model">{wagon.model}</h3>
      <p className="park-page__wagon-name">{wagon.name}</p>
    </div>

    <div className="park-page__wagon-body">
      <Wagon360 wagon={wagon} />

      <div className="park-page__wagon-specs">
        {wagon.specs.map((s) => (
          <div key={s.label} className="park-page__spec">
            <span className="park-page__spec-label">{s.label}</span>
            <span className="park-page__spec-value">{s.value}</span>
          </div>
        ))}
        <div className="park-page__spec">
          <span className="park-page__spec-label">количество</span>
          <span className="park-page__spec-value">
            {wagon.quantity.toLocaleString('ru-RU')}
          </span>
        </div>
      </div>
    </div>

    <p className="park-page__wagon-desc">{wagon.description}</p>
  </div>
);

export const ParkPage = () => {
  const [activeTab, setActiveTab] = useState<Wagon['type']>('gondola');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="park-page">
      <div className="park-page__hero section--dark">
        <div className="container">
          <h1 className="park-page__title">Парк</h1>
          <p className="park-page__subtitle">
            «Модум-Транс» — это более 68 000 вагонов и команда первоклассных специалистов,
            отвечающих за высокое качество оказываемых услуг.
          </p>

          <div className="park-page__tabs">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className={`park-page__tab ${activeTab === tab.key ? 'park-page__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="park-page__info">
            Основная доля парка подвижного состава компании приходится на универсальные полувагоны,
            2/3 из которых — полувагоны повышенной грузоподъемности.
          </p>
        </div>
      </div>

      <div className="park-page__content section">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {getWagonsByType(activeTab).map((w) => (
                <WagonCard key={w.id} wagon={w} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
