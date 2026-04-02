import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HISTORY_EVENTS } from '../../../../infrastructure/data/history';
import { useInView } from '../../../hooks/useInView';
import './HistoryPreview.scss';

export const HistoryPreview = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.1 });
  const active = HISTORY_EVENTS[activeIdx];

  return (
    <section className="history-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="history-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          История
          <br />
          <span>компании</span>
        </motion.h2>

        <div className="history-home__layout">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="history-home__details"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <span className="history-home__year">{active.year}</span>
              <ul className="history-home__items">
                {active.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="history-home__chart">
            <svg viewBox="0 0 400 200" className="history-home__chart-svg">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e63946" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#e63946" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,190 Q50,185 100,170 T180,140 T250,100 T310,50 T380,20 L400,15"
                fill="none"
                stroke="#e63946"
                strokeWidth="2.5"
              />
              <path
                d="M0,190 Q50,185 100,170 T180,140 T250,100 T310,50 T380,20 L400,15 L400,200 L0,200 Z"
                fill="url(#chartGrad)"
              />
              <circle cx={40 + activeIdx * 36} cy={190 - activeIdx * 17} r="6" fill="#e63946" />
            </svg>
            <div className="history-home__chart-tooltip">
              <strong>
                {active.year === '2010' ? '692' :
                 active.year === '2011-2012' ? '6 000' :
                 active.year === '2013' ? '27 500' :
                 active.year === '2014-2015' ? '40 000' :
                 active.year === '2016-2018' ? '35 000' :
                 active.year === '2019' ? '78 500' :
                 active.year === '2020' ? '69 800' :
                 active.year === '2021' ? '68 700' :
                 active.year === '2022' ? '68 700' : '68 000'}
              </strong>
              <span>вагона в управлении</span>
            </div>
          </div>
        </div>

        <div className="history-home__timeline">
          {HISTORY_EVENTS.map((evt, i) => (
            <button
              key={evt.id}
              className={`history-home__dot ${i === activeIdx ? 'history-home__dot--active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              {evt.year}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
