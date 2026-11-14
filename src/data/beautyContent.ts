const heroPortraitImg = 'https://i.ibb.co/cSCJD0Wg/Gemini-Generated-Image-iitwhoiitwhoiitw.jpg';
const lashServiceImg = 'https://i.ibb.co/fVn00BdH/Gemini-Generated-Image-3dm5sv3dm5sv3dm5.jpg';
import browServiceImg from '../assets/images/service_brow_design_1794617155496.jpg';
const makeupServiceImg = 'https://i.ibb.co/GfHFWZvm/Whats-App-Image-2026-11-14-at-14-22-37.jpg';
const studioSpaceImg = 'https://i.ibb.co/4npRyq4x/Whats-App-Image-2026-11-13-at-10-53-18.jpg';

export const WHATSAPP_BASE_URL = 'https://wa.me/5519971172391';
export const INSTAGRAM_HANDLE = '@michellyfelix_beauty';
export const INSTAGRAM_URL = 'https://www.instagram.com/michellyfelix_beauty/';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    'Olá Michelly! Vi sua página e gostaria de verificar os horários disponíveis para agendamento.';
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export interface DifferentiatorItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    number: '01',
    title: '+6 Anos de Experiência',
    subtitle: 'Técnica refinada e segurança',
    description:
      'Isolamento fio a fio preciso, materiais hipoalergênicos e curvatura sob medida para preservar a saúde e o crescimento natural dos seus fios.',
  },
  {
    number: '02',
    title: 'Beleza com Propósito',
    subtitle: 'Atendimento personalizado',
    description:
      'Cada olhar tem uma assinatura única. Analisamos o formato do seu rosto, pálpebras e estilo de vida para entregar um resultado harmônico e delicado.',
  },
  {
    number: '03',
    title: 'Centro de Araras - SP',
    subtitle: 'Localização privilegiada',
    description:
      'Estúdio reservado no coração de Araras, pensado para oferecer silêncio, conforto térmico e um momento real de autocuidado e descanso.',
  },
];

export interface ServiceTechnique {
  id: string;
  name: string;
  summary: string;
  retention: string;
}

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  techniques: ServiceTechnique[];
  whatsappPrefix: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cilios',
    category: 'Lash Designer',
    title: 'Extensão de Cílios',
    description:
      'Técnicas clássicas e volumosas com fios ultraleves que garantem naturalidade, curvatura elegante e praticidade absoluta ao acordar.',
    image: lashServiceImg,
    imageAlt:
      'Detalhe de extensão de cílios com fios leves e alinhados em atendimento da Michelly Felix Beauty',
    whatsappPrefix: 'Olá Michelly! Gostaria de agendar Extensão de Cílios',
    techniques: [
      {
        id: 'fio-a-fio',
        name: 'Fio a Fio Clássico',
        summary: 'Efeito rímel delicado que acompanha a densidade natural dos seus cílios.',
        retention: 'Duração média: 3 a 4 semanas',
      },
      {
        id: 'volume-brasileiro',
        name: 'Volume Brasileiro',
        summary: 'Fios em formato Y que entregam preenchimento marcante com extrema leveza.',
        retention: 'Duração média: 3 a 4 semanas',
      },
      {
        id: 'volume-egipcio',
        name: 'Volume Egípcio / Wispy',
        summary: 'Textura sofisticada com pontos de destaque que alongam e iluminam o olhar.',
        retention: 'Duração média: 3 a 4 semanas',
      },
    ],
  },
  {
    id: 'sobrancelhas',
    category: 'Visagismo Facial',
    title: 'Design de Sobrancelhas',
    description:
      'Alinhamento estratégico com mapeamento geométrico personalizado para equilibrar a expressão e valorizar a moldura natural do seu rosto.',
    image: browServiceImg,
    imageAlt:
      'Resultado de design de sobrancelhas com alinhamento natural e acabamento delicado',
    whatsappPrefix: 'Olá Michelly! Gostaria de agendar Design de Sobrancelhas',
    techniques: [
      {
        id: 'design-personalizado',
        name: 'Design Personalizado',
        summary: 'Mapeamento milimétrico respeitando o nascimento natural e a simetria facial.',
        retention: 'Sessão de 40 minutos',
      },
      {
        id: 'design-henna',
        name: 'Design com Henna',
        summary: 'Preenchimento suave de falhas com efeito sombreado natural e sem marcação pesada.',
        retention: 'Sessão de 50 minutos',
      },
      {
        id: 'brow-lamination',
        name: 'Brow Lamination',
        summary: 'Alinhamento e nutrição dos fios para sobrancelhas mais encorpadas e definidas.',
        retention: 'Efeito por 4 a 6 semanas',
      },
    ],
  },
  {
    id: 'maquiagem',
    category: 'Produção Social',
    title: 'Maquiagem Profissional',
    description:
      'Pele luminosa, textura refinada e alta resistência à emoção e ao tempo para noivas, madrinhas, formandas e ocasiões especiais.',
    image: makeupServiceImg,
    imageAlt:
      'Maquiagem profissional luminosa e sofisticada para eventos especiais e noivas',
    whatsappPrefix: 'Olá Michelly! Gostaria de consultar agenda para Maquiagem Profissional',
    techniques: [
      {
        id: 'social',
        name: 'Maquiagem Social',
        summary: 'Acabamento elegante e confortável para festas, ensaios e celebrações.',
        retention: 'Alta fixação por +12 horas',
      },
      {
        id: 'noivas',
        name: 'Noivas & Madrinhas',
        summary: 'Preparação de pele à prova de lágrimas e flashes, pensada para o grande dia.',
        retention: 'Consultoria prévia inclusa',
      },
    ],
  },
];

export type GalleryCategory = 'todos' | 'cilios' | 'sobrancelhas' | 'maquiagem' | 'estudio';

export interface GalleryCarouselSlide {
  src: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  techniqueDetail: string;
  beforeAfterNote: string;
  image: string;
  imageAlt: string;
  carouselImages?: GalleryCarouselSlide[];
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'cilios',
    categoryLabel: 'Extensão de Cílios',
    title: 'Olhar Marcante com Naturalidade',
    techniqueDetail: 'Volume Brasileiro · Curvatura C',
    beforeAfterNote:
      'Antes: fios retos e pouco aparentes sem máscara. Depois: abertura suave do olhar mantendo o conforto ao piscar.',
    image: 'https://i.ibb.co/hx6xJqbx/Whats-App-Image-2026-11-13-at-10-35-14-1.jpg',
    imageAlt: 'Resultado real de extensão de cílios com olhar marcante e naturalidade',
    carouselImages: [
      {
        src: 'https://i.ibb.co/hx6xJqbx/Whats-App-Image-2026-11-13-at-10-35-14-1.jpg',
        alt: 'Resultado de extensão de cílios com curvatura suave e acabamento natural — foto 1',
      },
      {
        src: 'https://i.ibb.co/7N2JszMW/Whats-App-Image-2026-11-13-at-10-35-14.jpg',
        alt: 'Detalhe de extensão de cílios alinhada e leve — foto 2',
      },
      {
        src: 'https://i.ibb.co/4wy80mk7/Whats-App-Image-2026-11-13-at-10-35-16-1.jpg',
        alt: 'Olhar realçado com extensão de cílios personalizada — foto 3',
      },
      {
        src: 'https://i.ibb.co/SXRjXTPg/Whats-App-Image-2026-11-13-at-10-35-17-2.jpg',
        alt: 'Extensão de cílios e design harmônico do olhar — foto 4',
      },
      {
        src: 'https://i.ibb.co/60QKKtVp/Whats-App-Image-2026-11-13-at-10-35-17.jpg',
        alt: 'Acabamento refinado em extensão de cílios no estúdio Michelly Felix Beauty — foto 5',
      },
      {
        src: 'https://i.ibb.co/hxz4Hqfp/Whats-App-Image-2026-11-13-at-10-35-18-1.jpg',
        alt: 'Mapeamento ocular delicado com fios ultraleves — foto 6',
      },
      {
        src: 'https://i.ibb.co/kg6WNKx8/Whats-App-Image-2026-11-13-at-10-35-18-2.jpg',
        alt: 'Resultado final de extensão de cílios com naturalidade — foto 7',
      },
    ],
  },
  {
    id: 'gal-2',
    category: 'cilios',
    categoryLabel: 'Extensão de Cílios',
    title: 'Acabamento Leve e Separado',
    techniqueDetail: 'Fio a Fio Clássico · Mapeamento Gatinho Suave',
    beforeAfterNote:
      'Isolamento 100% preservado para acompanhar o ciclo natural dos fios sem desconforto ou excesso de adesivo.',
    image: lashServiceImg,
    imageAlt: 'Close-up de extensão de cílios com fios perfeitamente separados',
  },
  {
    id: 'gal-3',
    category: 'sobrancelhas',
    categoryLabel: 'Sobrancelhas',
    title: 'Simetria e Expressão Harmônica',
    techniqueDetail: 'Design Estratégico + Alinhamento de Fios',
    beforeAfterNote:
      'Antes: assimetria leve no arco direito. Depois: ponto alto reposicionado para suavizar e levantar o olhar.',
    image: 'https://i.ibb.co/twwMhjJp/Whats-App-Image-2026-11-13-at-10-21-33-1.jpg',
    imageAlt: 'Resultado de design de sobrancelhas alinhadas e naturais',
  },
  {
    id: 'gal-4',
    category: 'maquiagem',
    categoryLabel: 'Maquiagem',
    title: 'Pele Radiante para Ocasiões Especiais',
    techniqueDetail: 'Soft Glam Atemporal · Longa Duração',
    beforeAfterNote:
      'Acabamento acetinado que valoriza os traços reais da cliente sob luz natural e fotografia de evento.',
    image: makeupServiceImg,
    imageAlt: 'Produção de maquiagem social elegante e luminosa',
  },
  {
    id: 'gal-5',
    category: 'estudio',
    categoryLabel: 'O Estúdio',
    title: 'Ambiente Reservado no Centro',
    techniqueDetail: 'Centro, Araras - SP',
    beforeAfterNote:
      'Espaço preparado com poltrona ergonômica, iluminação suave e atendimento com hora marcada sem esperas.',
    image: studioSpaceImg,
    imageAlt: 'Interior acolhedor do estúdio Michelly Felix Beauty no Centro de Araras-SP',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  service: string;
  neighborhood: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    clientName: 'Camila Rodrigues',
    service: 'Volume Brasileiro',
    neighborhood: 'Centro, Araras-SP',
    quote:
      'Eu tinha receio de ficar artificial, mas a Michelly acertou exatamente no que combina com meu rosto. Acordo pronta todos os dias e os cílios não pesam nada.',
  },
  {
    id: 'dep-2',
    clientName: 'Juliana Mendes',
    service: 'Design de Sobrancelhas',
    neighborhood: 'Jardim Belvedere, Araras-SP',
    quote:
      'Depois de anos tentando corrigir uma falha, encontrei um atendimento cuidadoso de verdade. Ela explica cada etapa e entrega um resultado super delicado.',
  },
  {
    id: 'dep-3',
    clientName: 'Beatriz Oliveira',
    service: 'Maquiagem & Cílios',
    neighborhood: 'Vila Bressan, Araras-SP',
    quote:
      'Fiz minha produção para um casamento e durou a festa inteira intacta. Além do capricho técnico, o estúdio passa uma paz incrível.',
  },
];

export const HERO_PORTRAIT_IMAGE = heroPortraitImg;
export const STUDIO_SPACE_IMAGE = studioSpaceImg;
