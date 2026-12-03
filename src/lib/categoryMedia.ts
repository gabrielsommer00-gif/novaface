import type {
  BeforeAfterCategory,
  Treatment,
  TreatmentCategory,
} from '../types.ts';

export interface CategoryShowcaseMeta {
  category: TreatmentCategory;
  index: string;
  tagline: string;
  description: string;
  imageUrl: string;
  accentLabel: string;
  defaultBeforeAfterCategory: BeforeAfterCategory;
}

export const CATEGORY_SHOWCASE: CategoryShowcaseMeta[] = [
  {
    category: 'Estética Facial',
    index: '01',
    tagline: 'Expressão autêntica e proporção natural',
    description:
      'Harmonização facial, preenchimentos, toxina botulínica e bioestimuladores planejados para respeitar os traços únicos do seu rosto.',
    imageUrl: '/src/assets/images/cat_estetica_facial.jpg',
    accentLabel: 'Harmonia & Naturalidade',
    defaultBeforeAfterCategory: 'Harmonização facial',
  },
  {
    category: 'Estética Corporal',
    index: '02',
    tagline: 'Contorno, conforto e bem-estar integrado',
    description:
      'Protocolos corporais desenhados após avaliação individual, unindo tecnologias não invasivas e cuidado atento à sua rotina.',
    imageUrl: '/src/assets/images/cat_estetica_corporal.jpg',
    accentLabel: 'Equilíbrio Corporal',
    defaultBeforeAfterCategory: 'Estética corporal',
  },
  {
    category: 'Laser e Tecnologias',
    index: '03',
    tagline: 'Precisão tecnológica para qualidade da pele',
    description:
      'Plataformas como Fotona, Lavieen, CO2 fracionado e Endolift conduzidas com critério técnico e acompanhamento profissional.',
    imageUrl: '/src/assets/images/cat_laser_tecnologias.jpg',
    accentLabel: 'Tecnologia Clínica',
    defaultBeforeAfterCategory: 'Tratamentos a laser',
  },
  {
    category: 'Remoção e Cuidados',
    index: '04',
    tagline: 'Renovação gradual com segurança e acolhimento',
    description:
      'Atendimento especializado para remoção gradual de pigmentos e cuidados cutâneos orientados presencialmente.',
    imageUrl: '/src/assets/images/cat_remocao_cuidados.jpg',
    accentLabel: 'Cuidado Especializado',
    defaultBeforeAfterCategory: 'Tratamentos a laser',
  },
  {
    category: 'Odontologia',
    index: '05',
    tagline: 'Saúde bucal e estética do sorriso',
    description:
      'Alinhadores invisíveis, clareamento, facetas e odontologia clínica realizados por cirurgiões-dentistas habilitados.',
    imageUrl: '/src/assets/images/cat_odontologia.jpg',
    accentLabel: 'Sorriso & Saúde',
    defaultBeforeAfterCategory: 'Procedimentos odontológicos',
  },
];

export const BEFORE_AFTER_CATEGORIES: BeforeAfterCategory[] = [
  'Harmonização facial',
  'Preenchimento labial',
  'Toxina botulínica',
  'Bioestimuladores',
  'Tratamentos a laser',
  'Estética corporal',
  'Procedimentos odontológicos',
];

export function resolveBeforeAfterCategoryForTreatment(
  treatment: Treatment
): BeforeAfterCategory {
  const slug = treatment.slug.toLowerCase();
  const name = treatment.name.toLowerCase();

  if (slug.includes('labial') || name.includes('labial')) {
    return 'Preenchimento labial';
  }
  if (
    slug.includes('toxina') ||
    slug.includes('botox') ||
    name.includes('toxina') ||
    name.includes('botox')
  ) {
    return 'Toxina botulínica';
  }
  if (slug.includes('bioestimulador') || name.includes('bioestimulador')) {
    return 'Bioestimuladores';
  }
  if (
    treatment.category === 'Laser e Tecnologias' ||
    treatment.category === 'Remoção e Cuidados' ||
    slug.includes('laser') ||
    slug.includes('fotona') ||
    slug.includes('lavieen') ||
    slug.includes('endolift')
  ) {
    return 'Tratamentos a laser';
  }
  if (treatment.category === 'Estética Corporal') {
    return 'Estética corporal';
  }
  if (treatment.category === 'Odontologia') {
    return 'Procedimentos odontológicos';
  }
  return 'Harmonização facial';
}

export function getCategoryShowcaseMeta(
  category: TreatmentCategory
): CategoryShowcaseMeta {
  return (
    CATEGORY_SHOWCASE.find((item) => item.category === category) ||
    CATEGORY_SHOWCASE[0]
  );
}
