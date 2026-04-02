import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from '../../../hooks/useInView';
import './TechSection.scss';

const CARDS = [
  {
    title: 'Скорость и качество',
    description: 'Высокая скорость и качество информационного сопровождения клиентов',
  },
  {
    title: 'Экспертность',
    description: 'Экспертность, основанная на качественном анализе рынка',
  },
  {
    title: 'Автоматизация',
    description: 'Реализованные проекты по построению управленческой отчетности и автоматизации процессов',
  },
];

export const TechSection = () => {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section className="tech-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="tech-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Мы используем
          <br />
          <span>самые передовые</span>
          <br />
          <span>технологии</span>
        </motion.h2>

        <div className="tech-home__grid">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              className="tech-home__card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
            >
              <div className="tech-home__card-mockup">
                <div className="tech-home__card-screen">
                  <div className="tech-home__card-bar" />
                  <div className="tech-home__card-bar" style={{ width: '60%' }} />
                  <div className="tech-home__card-bar" style={{ width: '80%' }} />
                  <div className="tech-home__card-chart">
                    <div className="tech-home__card-col" style={{ height: '40%' }} />
                    <div className="tech-home__card-col" style={{ height: '60%' }} />
                    <div className="tech-home__card-col" style={{ height: '80%' }} />
                    <div className="tech-home__card-col" style={{ height: '50%' }} />
                    <div className="tech-home__card-col" style={{ height: '70%' }} />
                  </div>
                </div>
              </div>
              <h3 className="tech-home__card-title">{card.title}</h3>
              <p className="tech-home__card-desc">{card.description}</p>
            </motion.div>
          ))}
        </div>

        <Link to="/company/modum-digital" className="btn btn--ghost">
          Читать полностью
        </Link>
      </div>
    </section>
  );
};
