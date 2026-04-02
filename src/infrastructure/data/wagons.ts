import type { Wagon } from '../../domain/entities';

const BASE = 'https://modumtrans.ru';

export const WAGONS: Wagon[] = [
  {
    id: '12-9853',
    model: '12-9853',
    type: 'gondola',
    name: 'Полувагон повышенной грузоподъемности с разгрузочными люками',
    description:
      'Предназначен для перевозки массовых грузов (каменного угля, кокса, руды, лесных и строительных грузов, химических и минеральных удобрений, черных металлов, флюсов и т.д.), не нуждающихся в защите от атмосферных осадков.',
    specs: [
      { label: 'нагрузка на ось', value: '25 тс' },
      { label: 'грузоподъемность', value: '75 т' },
      { label: 'тара вагона', value: '25 т' },
      { label: 'объем кузова', value: '88/92 м³' },
      { label: 'люки', value: '14 шт.' },
    ],
    quantity: 38900,
    imageUrl: `${BASE}/park/animation/12-9853-static.png`,
    image360Prefix: `${BASE}/park/360/12-9853/Frame__`,
    frameCount: 36,
  },
  {
    id: '12-9869',
    model: '12-9869',
    type: 'gondola',
    name: 'Полувагон повышенной грузоподъемности с глухим кузовом',
    description:
      'Предназначен для перевозки массовых грузов (каменного угля, кокса, руды, лесных и строительных грузов, химических и минеральных удобрений, черных металлов, флюсов и т.д.), не нуждающихся в защите от атмосферных осадков.',
    specs: [
      { label: 'нагрузка на ось', value: '25 тс' },
      { label: 'грузоподъемность', value: '77 т' },
      { label: 'тара вагона', value: '23 т' },
      { label: 'объем кузова', value: '92/98 м³' },
      { label: 'кузов', value: 'глухой' },
    ],
    quantity: 3880,
    imageUrl: `${BASE}/park/animation/12-9869-static.png`,
    image360Prefix: `${BASE}/park/360/12-9869/Frame__`,
    frameCount: 36,
  },
  {
    id: '12-132',
    model: '12-132',
    type: 'gondola',
    name: 'Полувагон четырехосный цельнометаллический универсальный с торцевыми стенами и люками в полу',
    description:
      'Предназначен для перевозки массовых грузов (каменного угля, кокса, руды, лесных и строительных грузов, химических и минеральных удобрений, черных металлов, флюсов и т.д.), не нуждающихся в защите от атмосферных осадков.',
    specs: [
      { label: 'нагрузка на ось', value: '23,5 тс' },
      { label: 'грузоподъемность', value: '69,5 т' },
      { label: 'тара вагона', value: '24,5 т' },
      { label: 'объем кузова', value: '88 м³' },
      { label: 'люки', value: '14 шт.' },
    ],
    quantity: 24300,
    imageUrl: `${BASE}/park/animation/12-132-static.png`,
    image360Prefix: `${BASE}/park/360/12-132/Frame__`,
    frameCount: 36,
  },
  {
    id: '15-5103',
    model: '15-150-04П, 15-5103-7П',
    type: 'tank',
    name: 'Вагон-цистерна четырехосный',
    description: 'Предназначен для перевозки растительных масел.',
    specs: [
      { label: 'грузоподъемность', value: '66 т' },
      { label: 'тара вагона', value: '26,6-28 т' },
      { label: 'объем котла', value: '85,6 м³' },
    ],
    quantity: 491,
    imageUrl: `${BASE}/park/animation/15-5103-static.png`,
    image360Prefix: `${BASE}/park/360/15-5103/Frame__`,
    frameCount: 36,
  },
  {
    id: '15-150',
    model: '15-150-04Б, 15-150-04',
    type: 'tank',
    name: 'Вагон-цистерна четырехосный',
    description:
      '15-150-04Б предназначен для перевозки бензола, изопропилового спирта, легких углеводородов. 15-150-04 предназначен для перевозки нефтепродуктов.',
    specs: [
      { label: 'грузоподъемность', value: '66 т' },
      { label: 'тара вагона', value: '26,6-28 т' },
      { label: 'объем котла', value: '85,6 м³' },
    ],
    quantity: 271,
    imageUrl: `${BASE}/park/animation/15-150-static.png`,
    image360Prefix: `${BASE}/park/360/15-150/Frame__`,
    frameCount: 36,
  },
  {
    id: '15-157',
    model: '15-157',
    type: 'tank',
    name: 'Вагон-цистерна четырехосный',
    description: 'Предназначен для перевозки технической серной кислоты.',
    specs: [
      { label: 'грузоподъемность', value: '69 т' },
      { label: 'тара вагона', value: '23,6-25 т' },
      { label: 'объем котла', value: '39 м³' },
    ],
    quantity: 158,
    imageUrl: `${BASE}/park/animation/15-157-static.png`,
    image360Prefix: `${BASE}/park/360/15-157/Frame__`,
    frameCount: 36,
  },
  {
    id: '13-198',
    model: '13-198',
    type: 'platform',
    name: 'Платформа-лесовоз',
    description: 'Предназначена для перевозки лесоматериалов.',
    specs: [
      { label: 'грузоподъемность', value: '65 т' },
      { label: 'тара вагона', value: '24,5-26 т' },
      { label: 'объем кузова', value: '100 м³' },
    ],
    quantity: 172,
    imageUrl: `${BASE}/park/animation/13-198-static.png`,
    image360Prefix: `${BASE}/park/360/13-198/Frame__`,
    frameCount: 36,
  },
  {
    id: '13-6740',
    model: '13-6740',
    type: 'platform',
    name: 'Вагон-платформа для перевозки крупнотоннажных контейнеров',
    description: 'Предназначен для перевозки крупнотоннажных контейнеров.',
    specs: [
      { label: 'грузоподъемность', value: '72 т' },
      { label: 'тара вагона', value: '20,2-21,5 т' },
    ],
    quantity: 50,
    imageUrl: `${BASE}/park/animation/13-6740-static.png`,
    image360Prefix: `${BASE}/park/360/13-6740/Frame__`,
    frameCount: 36,
  },
];

export const getWagonsByType = (type: Wagon['type']) =>
  WAGONS.filter((w) => w.type === type);
