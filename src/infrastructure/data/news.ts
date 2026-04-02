import type { NewsItem } from '../../domain/entities';

const B = 'https://modumtrans.ru/upload/iblock';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: 'С Международным женским днем!',
    excerpt: 'Поздравляем с праздником весны и красоты!',
    date: '6 марта 2026',
    imageUrl: `${B}/598/necs9jpyamrkf2kzuzw7p7nzr7e132l4.jpg`,
    slug: 's-mezhdunarodnym-zhenskim-dnem2026',
  },
  {
    id: '2',
    title: 'Об итогах января на сети',
    excerpt: 'Фактические показатели и анализ отклонений.',
    date: '27 февраля 2026',
    imageUrl: `${B}/458/r6ybmxxb7nzpbqxayx6fki2dqqsm00vx.jpg`,
    slug: 'ob-itogakh-yanvarya-na-seti2026',
  },
  {
    id: '3',
    title: 'С Днем защитника Отечества!',
    excerpt: 'Поздравляем с праздником мужества, чести и достоинства!',
    date: '20 февраля 2026',
    imageUrl: `${B}/c09/dxvuil24n2bymcajlkqnu2ecauvh5ray.jpg`,
    slug: 's-dnem-zashchitnika-otechestva-2026',
  },
  {
    id: '4',
    title: '«Модум-Транс» примет участие в юбилейной выставке TransRussia',
    excerpt:
      'С 17 по 19 марта в МВЦ «Крокус Экспо» будет проходить одна из крупнейших выставок транспортной отрасли TransRussia ꞁ SkladTech 2026.',
    date: '16 февраля 2026',
    imageUrl: `${B}/23f/g2eafsykvx2h6dmxtgb79il5jte34mi9.png`,
    slug: 'modum-trans-primet-uchastie-v-yubileynoy-vystavke-transrussia',
  },
  {
    id: '5',
    title: 'Об итогах декабря на сети',
    excerpt: 'Фактические показатели и анализ отклонений.',
    date: '26 января 2026',
    imageUrl: `${B}/cb4/dk4o9ewea9sqvkdnyz381yn0u426jdqi.jpg`,
    slug: 'ob-itogakh-dekabrya-na-seti2025',
  },
  {
    id: '6',
    title: 'С наступающим Новым годом и Рождеством!',
    excerpt: 'Уважаемые партнеры, примите искренние поздравления с Новым годом и Рождеством!',
    date: '25 декабря 2025',
    imageUrl: `${B}/06f/bs94ohlgl0g9tsblbond3pii14sagsrv.jpg`,
    slug: 's-nastupayushchim-novym-godom-i-rozhdestvom2026',
  },
];
