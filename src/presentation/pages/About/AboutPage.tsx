import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PARTNERS, getPartnersByCategory } from '../../../infrastructure/data/partners';
import { useInView } from '../../hooks/useInView';
import './AboutPage.scss';

const VALUES = [
  { letter: 'm', title: 'Мобильность и лидерство', desc: 'Мы работаем над внедрением новых технологий и бизнес-процессов, повышающих уровень сервиса и организации перевозочного процесса.' },
  { letter: 'o', title: 'Ответственность и профессионализм', desc: 'Мы создаем благоприятную атмосферу для того, чтобы вклад каждого сотрудника положительно влиял на рост нашего бизнеса и бизнеса клиента.' },
  { letter: 'd', title: 'Доверие и честность', desc: 'Мы работаем в соответствии с высокими этическими стандартами, выступаем за прозрачность ведения бизнеса.' },
  { letter: 'u', title: 'Уважение к интересам клиента и его времени', desc: 'Мы убеждены, что уважение стоит во главе партнерских взаимоотношений.' },
  { letter: 'm', title: 'Модум-команда — самый ценный ресурс Общества', desc: 'Мы дорожим каждым ее членом и поддерживаем стремления совершенствовать профессиональные навыки.' },
];

const STRATEGIES = [
  { title: 'Быть лидером в отрасли', desc: 'Мы нацелены на укрепление лидирующих позиций на рынке грузовых железнодорожных перевозок' },
  { title: 'Повышать уровень знаний и компетенций', desc: 'Мы совершенствуемся изнутри, постоянно развивая профессиональные компетенции нашей команды' },
  { title: 'Быть устойчивым и универсальным', desc: 'Мы дорожим долгосрочными партнерскими отношениями с крупными промышленными предприятиями' },
  { title: 'Быть современным и гибким', desc: 'Мы работаем над внедрением новых технологий и бизнес-процессов' },
];

const ADVANTAGES = [
  { metric: '4-е место', title: 'Один из крупнейших парков полувагонов', desc: 'Компания занимает 4-е место по парку полувагонов на сети РЖД.' },
  { metric: '2-е место', title: 'Один из самых молодых парков на сети РЖД', desc: 'Компания занимает 2-е место по новизне парка среди других операторов.' },
  { metric: 'Инновации', title: 'Передовые информационные технологии', desc: 'Позволяющие наиболее эффективно организовать процесс перевозки груза.' },
  { metric: 'Команда', title: 'Команда высококлассных специалистов', desc: 'Мы привлекаем к работе квалифицированных менеджеров с опытом работы в транспортной отрасли.' },
];

export const AboutPage = () => {
  const [refValues, inViewValues] = useInView({ threshold: 0.1 });
  const [refAdvantages, inViewAdvantages] = useInView({ threshold: 0.1 });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const clients = getPartnersByCategory('client');

  return (
    <div className="about-page">
      <div className="about-page__hero section--dark">
        <div className="container">
          <p className="about-page__lead">
            ООО «Модум-Транс» — оператор железнодорожного подвижного состава, занимающий лидирующие
            позиции по количеству полувагонов повышенной грузоподъемности на сети ОАО «РЖД»
          </p>
          <h1 className="about-page__title">О компании</h1>
        </div>
      </div>

      <section className="about-page__directions section">
        <div className="container">
          <h2>Направления деятельности</h2>
          <div className="about-page__dir-grid">
            <div className="about-page__dir-card">
              Предоставление подвижного состава под перевозку различных номенклатур грузов как во
              внутрироссийском, так и в международном сообщении
            </div>
            <div className="about-page__dir-card">
              Предоставление универсального и специализированного подвижного состава в арендное
              пользование
            </div>
          </div>
          <div className="about-page__motto">
            <span>Действие</span>
            <span>Движение</span>
            <span>Эффект</span>
          </div>
          <img
            src="https://modumtrans.ru/about/cars.gif"
            alt="Вагоны"
            className="about-page__cars-gif"
          />
        </div>
      </section>

      <section className="about-page__strategy section section--gray">
        <div className="container">
          <h2>Стратегия</h2>
          <div className="about-page__strategy-grid">
            {STRATEGIES.map((s) => (
              <div key={s.title} className="about-page__strategy-card">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__values section" ref={refValues}>
        <div className="container">
          <h2>Ценности и принципы</h2>
          <div className="about-page__values-grid">
            {VALUES.map((v, i) => (
              <motion.div
                key={i}
                className="about-page__value"
                initial={{ opacity: 0, y: 30 }}
                animate={inViewValues ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="about-page__value-letter">{v.letter}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__advantages section section--dark" ref={refAdvantages}>
        <div className="container">
          <h2>Преимущества</h2>
          <div className="about-page__adv-grid">
            {ADVANTAGES.map((a, i) => (
              <motion.div
                key={a.title}
                className="about-page__adv-card"
                initial={{ opacity: 0, y: 30 }}
                animate={inViewAdvantages ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="about-page__adv-metric">{a.metric}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__partners section">
        <div className="container">
          <h2>Партнеры и клиенты</h2>
          <div className="about-page__partners-grid">
            {clients.map((p) => (
              <div key={p.id} className="about-page__partner-logo">
                <img src={p.logoUrl} alt={p.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
