import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from '../../../hooks/useInView';
import './CompanyPreview.scss';

export const CompanyPreview = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section className="company-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="company-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Компания
        </motion.h2>

        <div className="company-home__grid">
          <motion.div
            className="company-home__text"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p>
              ООО «Модум-Транс» — оператор железнодорожного подвижного состава,
              занимающий лидирующие позиции по количеству полувагонов повышенной
              грузоподъемности на сети РЖД.
            </p>
            <p>
              Мы стремимся постоянно повышать уровень клиентского сервиса и
              качество оказываемых услуг, своевременно реагируя на изменяющуюся
              конъюнктуру рынка.
            </p>
            <Link to="/company/about" className="btn btn--ghost">
              Читать полностью
            </Link>
          </motion.div>

          <motion.div
            className="company-home__badge"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="company-home__badge-inner">
              <span className="company-home__badge-text">
                Лидирующие позиции
              </span>
              <span className="company-home__badge-sub">
                по погрузке угля на экспорт
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="company-home__map"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <svg viewBox="0 0 1200 400" className="company-home__map-svg">
            <g opacity="0.3" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none">
              <path d="M50,250 Q100,200 180,230 T300,200 T420,180 T500,220 T580,200" />
              <path d="M580,200 Q620,190 680,210 T800,180 T900,200 T1000,190 T1150,200" />
              <path d="M300,200 Q320,160 380,140 T500,150" />
              <path d="M500,220 Q520,280 580,300 T700,280" />
              <path d="M180,230 Q160,280 200,320 T300,340" />
              <path d="M680,210 Q700,250 750,260 T850,240" />
            </g>
            <g fill="#e63946">
              <circle cx="300" cy="200" r="6" />
              <circle cx="500" cy="220" r="8" opacity="0.8" />
              <circle cx="580" cy="200" r="5" />
              <circle cx="180" cy="230" r="4" />
              <circle cx="800" cy="180" r="5" />
              <circle cx="1000" cy="190" r="6" />
              <circle cx="1150" cy="200" r="7" />
            </g>
            <g opacity="0.2" fill="rgba(255,255,255,0.15)">
              {Array.from({ length: 30 }, (_, i) => (
                <circle key={i} cx={100 + Math.random() * 1000} cy={100 + Math.random() * 250} r="2" />
              ))}
            </g>
            <path d="M300,200 Q420,160 500,220" stroke="#e63946" strokeWidth="2.5" fill="none" opacity="0.6" />
            <path d="M180,230 Q220,310 300,340" stroke="#e63946" strokeWidth="2" fill="none" opacity="0.5" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};
