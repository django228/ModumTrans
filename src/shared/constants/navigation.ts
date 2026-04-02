export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Компания',
    path: '/company',
    children: [
      { label: 'О компании', path: '/company/about' },
      { label: 'История', path: '/company/history' },
      { label: 'Новости', path: '/company/news' },
      { label: 'СМИ о нас', path: '/company/massmedia' },
      { label: 'Социальная ответственность', path: '/company/social-responsibility' },
    ],
  },
  { label: 'Парк', path: '/park' },
  { label: 'Услуги', path: '/services' },
  { label: 'Карьера', path: '/career/vacancy' },
  { label: 'Контакты', path: '/contacts/office' },
];

export const LANGUAGES = [
  { code: 'ru', label: 'Рус' },
  { code: 'en', label: 'Eng' },
  { code: 'zh', label: '中文' },
  { code: 'ar', label: 'عربي' },
] as const;
