import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NEWS_ITEMS } from '../../../../infrastructure/data/news';
import { useInView } from '../../../hooks/useInView';
import './NewsSection.scss';

export const NewsSection = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const latest = NEWS_ITEMS.slice(0, 3);

  return (
    <section className="news-home section" ref={ref}>
      <div className="container">
        <motion.h2
          className="news-home__title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Новости
        </motion.h2>

        <div className="news-home__list">
          {latest.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
            >
              <Link to={`/company/news/${item.slug}`} className="news-home__card">
                <div className="news-home__card-left">
                  <h3 className="news-home__card-title">{item.title}</h3>
                  <span className="news-home__card-date">{item.date}</span>
                </div>
                <div className="news-home__card-right">
                  <p className="news-home__card-excerpt">{item.excerpt}</p>
                  <span className="news-home__card-link">
                    Читать новость <span>→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <Link to="/company/news" className="btn btn--outline news-home__more">
          Смотреть все новости
        </Link>
      </div>
    </section>
  );
};
