import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './MediaPage.scss';

const MEDIA_ITEMS = [
  { title: '«Модум-Транс»: долгосрочное сотрудничество в приоритете', date: '13 апреля 2023', excerpt: 'Генеральный директор ООО «Модум-Транс» Дмитрий Артяков в интервью «РЖД-Партнеру» рассказал об эффективности управления парком.' },
  { title: 'Ориентир на тяжеловесность, качество и новые грузы', date: '31 марта 2022', excerpt: '«Модум-Транс» принимает участие в 26-й Международной выставке TransRussia 2022.' },
  { title: 'Фокус на лидерство и автоматизацию бизнес-процессов', date: '27 декабря 2021', excerpt: 'Генеральный директор подвел итоги 2021-го года в интервью для «РЖД-Партнер».' },
  { title: 'Максимально задействовать потенциал', date: '10 августа 2021', excerpt: 'Интервью для газеты «Гудок» о сотрудничестве с ООО «Эльгауголь».' },
  { title: 'Курс на эффективность и инновации', date: '29 марта 2021', excerpt: 'О планах «Модум-Транс» на 2021-й год и участии в TransRussia 2021.' },
  { title: 'Непрерывное движение к успеху', date: '26 марта 2020', excerpt: 'Итоги работы компании в 2019 году и планы на 2020-й.' },
];

export const MediaPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="media-page">
      <div className="media-page__hero section--dark">
        <div className="container">
          <h1>СМИ о нас</h1>
        </div>
      </div>

      <section className="media-page__content section">
        <div className="container">
          <div className="media-page__grid">
            {MEDIA_ITEMS.map((item, i) => (
              <motion.article
                key={item.title}
                className="media-page__card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <span className="media-page__date">{item.date}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
