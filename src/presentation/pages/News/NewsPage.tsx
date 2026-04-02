import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NEWS_ITEMS } from '../../../infrastructure/data/news';
import './NewsPage.scss';

export const NewsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="news-page">
      <div className="news-page__hero section--dark">
        <div className="container">
          <h1>Новости</h1>
        </div>
      </div>

      <section className="news-page__content section">
        <div className="container">
          <div className="news-page__grid">
            {NEWS_ITEMS.map((item, i) => (
              <motion.article
                key={item.id}
                className="news-page__card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="news-page__card-image">
                  <img src={item.imageUrl} alt={item.title} loading="lazy" />
                </div>
                <div className="news-page__card-body">
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <div className="news-page__card-footer">
                    <span>{item.date}</span>
                    <Link to={`/company/news/${item.slug}`}>Читать новость</Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
