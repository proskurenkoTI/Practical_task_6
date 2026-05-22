import car1 from '../data/photo/1.1.jpg';
import car2 from '../data/photo/2.jpg';
import car3 from '../data/photo/3.1.1.jpg';
import car4 from '../data/photo/4.jpg';
import car5 from '../data/photo/5.jpg';
import car6 from '../data/photo/8.jpg';
import car7 from '../data/photo/13.jpg';
import car8 from '../data/photo/12.jpg';
import car9 from '../data/photo/17.jpg';
import car10 from '../data/photo/14.jpg';
import car11 from '../data/photo/18.jpg';
import car12 from '../data/photo/15.jpg';

export interface Car {
  id: number;
  img: string;
  title: string;
  description: string[];
  link?: string;
}

export const galleryCars: Car[] = [
  { id: 1, img: car1, title: 'Toyota Land Cruiser 300', description: [] },
  { id: 2, img: car2, title: 'Land Rover Defender', description: [] },
  { id: 3, img: car3, title: 'Land Rover Range Rover', description: [] },
  { id: 4, img: car4, title: 'Toyota Fortuner', description: [] },
  { id: 5, img: car5, title: 'BMW X5', description: [] },
  { id: 6, img: car6, title: 'Jeep Wrangler Rubicon', description: [] },
];

export const mainContent = {
  leftTop: {
    title: 'Aurus Komendant',
    description: [
      'Aurus Komendant — это роскошный полноразмерный внедорожник, созданный российским концерном «АвтоВАЗ» в рамках проекта «Кортеж». Мощный и статусный, он делит свою платформу и технологическую начинку с седаном Aurus Senat. Под его капотом устанавливается гибридная силовая установка, сочетающая бензиновый двигатель V8 и электромотор. Стандартный клиренс составляет 230 мм.',
      'Несмотря на внушительные габариты, автомобиль способен на уверенную и динамичную езду. Салон автомобиля предлагает высочайший уровень комфорта и роскоши, отделанный лучшими материалами. Этот автомобиль позиционируется как флагманская модель для самых взыскательных клиентов. Aurus Komendant призван составить конкуренцию на мировом рынке таким гигантам, как Rolls-Royce Cullinan и Bentley Bentayga.'
    ],
    img: car7
  },
  leftBottom: {
    title: 'Subaru Outback',
    description: [
      'Subaru Outback — это универсальный автомобиль, который сочетает в себе комфорт легкового универсала и возможности внедорожника. Он отличается узнаваемым дизайном с увеличенным клиренсом и пластиковыми защитами по периметру кузова. Ключевой особенностью Outback является полный привод Symmetrical AWD, стандартный для всех модификаций. Этот автомобиль отлично подходит для путешествий по разным типам дорог, от шоссе до легкого бездорожья.',
      'Subaru Outback славится своей высокой надежностью и репутацией безопасного семейного автомобиля. В его салоне предусмотрено множество умных решений для перевозки багажа и активного отдыха. Современные версии оснащаются мощными и экономичными оппозитными двигателями. Outback создал свой класс в рамках автомобилестроения.'
    ],
    img: car8
  },
  rightItems: [
    { id: 1, title: 'Mitsubishi Eclipse Cross', description: 'Mitsubishi Eclipse Cross сочетает в себе динамичный облик унаследованный от спортивного купе, с практичностью городского кроссовера.', img: car9 },
    { id: 2, title: 'Subaru Forester', description: 'Subaru Forester — это практичный и надежный кроссовер, оснащенный постоянным полным приводом для уверенного движения в любую погоду и по легкому бездорожью.', img: car10 },
    { id: 3, title: 'BMW X1', description: 'BMW X1 — компактный кроссовер, который сочетает в себе спортивный характер и динамику бренда с практичностью городского автомобиля.', img: car11 },
    { id: 4, title: 'Mazda CX-50', description: 'Mazda CX-50 — это кроссовер, разработанный для активного отдыха и отличающийся более брутальным и дерзким дизайном в духе «котеджинга» (от англ. off-the-grid — жизнь вне системы).', img: car12 }
  ]
};