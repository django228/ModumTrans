import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import './SocialResponsibilityPage.scss';

const CHARITY_PROJECTS = [
  {
    name: 'Православный детский социально-реабилитационный центр «Покров»',
    description: 'С 2019 года ООО «Модум-Транс» помогает приюту с закупкой продуктов питания, транспорта, компьютерного оборудования.',
    logo: 'https://modumtrans.ru/upload/iblock/a30/nns5fghlb9k5ui8xcn2el1wtwcp393ij.png',
  },
  {
    name: 'Сергиево-Посадский детский дом-интернат «Березка»',
    description: 'С 2020 года ООО «Модум-Транс» осуществляет пожертвования на бытовые нужды учреждения.',
    logo: 'https://modumtrans.ru/upload/iblock/340/ul0i11j9mayw8xs2unakz2umow49ohig.png',
  },
  {
    name: 'Фонд детского доктора Рошаля',
    description: 'Благотворительный фонд содействия в оказании медико-социальной и реабилитационной помощи детям с тяжелой травмой.',
    logo: 'https://modumtrans.ru/upload/iblock/e02/lo4nfx6xdvon0d9ltji3ujl89tlu37l0.png',
  },
  {
    name: 'Поддержка корпоративного спорта',
    description: 'ООО «Модум-Транс» поддерживает корпоративный спорт. В 2019 году компания выступила официальным партнером Московского марафона.',
    logo: 'https://modumtrans.ru/upload/iblock/3bc/z410z8l8mjtdbo3n3tqs2b5zc9fndhzd.png',
  },
];

export const SocialResponsibilityPage = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="social-page">
      <div className="social-page__hero section--dark">
        <div className="container">
          <h1>Социальная ответственность</h1>
          <p>
            Социальная ответственность лежит в основе устойчивого развития ООО «Модум-Транс»
            и служит одним из инструментов достижения стратегических целей Компании.
          </p>
        </div>
      </div>

      <section className="social-page__content section" ref={ref}>
        <div className="container">
          <h2>Благотворительность</h2>
          <div className="social-page__grid">
            {CHARITY_PROJECTS.map((p, i) => (
              <motion.div
                key={p.name}
                className="social-page__card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <img src={p.logo} alt={p.name} className="social-page__card-logo" />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
