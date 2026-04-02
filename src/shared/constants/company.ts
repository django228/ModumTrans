export const COMPANY = {
  name: 'Модум-Транс',
  fullName: 'ООО «Модум-Транс»',
  inn: '6623074298',
  kpp: '775050001',
  ogrn: '1106623007700',
  okpo: '69546824',
  address: '119180, Российская Федерация, г. Москва, Якиманская набережная, д. 4, стр. 1',
  phone: '+7 495 627-55-00',
  fax: '+7 495 230-04-42',
  email: 'info@modumtrans.ru',
  pressEmail: 'press@modumtrans.ru',
  hrEmail: 'hr@modumtrans.ru',
  hhUrl: 'https://hh.ru/search/vacancy?from=employerPage&employer_id=814087&hhtmFrom=employer',
  yearFounded: 2010,
} as const;

export const STATS = {
  wagonsInManagement: '68 000 +',
  cargoTransported: '69,2 млн тонн',
  cargoTransportedYear: 2024,
  averageFleetAge: '8 лет',
} as const;

export const METRO_STATIONS = [
  { name: 'Полянка', distance: '750 м' },
  { name: 'Кропоткинская', distance: '1.1 км' },
  { name: 'Третьяковская', distance: '1.2 км' },
] as const;

export const BUS_STOPS = [
  { name: 'Большая Якиманка', distance: '330 м' },
  { name: 'Кинотеатр Ударник', distance: '540 м' },
  { name: 'Пречистенская набережная', distance: '920 м' },
] as const;
