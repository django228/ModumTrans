import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HISTORY_EVENTS } from '../../../infrastructure/data/history';
import { useInView } from '../../hooks/useInView';
import './HistoryPage.scss';

const TimelineItem = ({
  event,
  index,
}: {
  event: (typeof HISTORY_EVENTS)[0];
  index: number;
}) => {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`timeline__item ${isLeft ? 'timeline__item--left' : 'timeline__item--right'}`}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <div className="timeline__dot" />
      <div className="timeline__card">
        <span className="timeline__year">{event.year}</span>
        <div className="timeline__image-wrap">
          <img src={event.imageUrl} alt={event.year} loading="lazy" />
        </div>
        <ul className="timeline__list">
          {event.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export const HistoryPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="history-page">
      <div className="history-page__hero section--dark">
        <div className="container">
          <h1 className="history-page__title">История</h1>
          <p className="history-page__subtitle">
            Из года в год, следуя принципам высокотехнологичной компании, ООО «Модум-Транс» стремится
            к повышению эффективности использования парка и ставит новые рекорды
          </p>
          <p className="history-page__desc">
            ООО «Модум-Транс» создано в декабре 2010 года. За годы своей деятельности оно выросло из
            кэптивной транспортной компании в самостоятельного крупного оператора.
          </p>
        </div>
      </div>

      <section className="history-page__timeline section">
        <div className="container">
          <div className="timeline">
            <div className="timeline__line" />
            {HISTORY_EVENTS.map((event, i) => (
              <TimelineItem key={event.id} event={event} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
