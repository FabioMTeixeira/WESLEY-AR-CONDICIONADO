export interface ServicePriceItem {
  id: string;
  code: string;
  name: string;
  shortName: string;
  startingPrice: number;
  priceLabel: string;
  unitLabel: string;
  perMeter?: boolean;
  highlight?: boolean;
  summary: string;
  includes: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  badge?: string;
  date: string;
  rating: number;
  text: string;
  priceTag?: string;
  priceRange?: string;
  ownerReply: string;
}

export interface TechnicalSlide {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  specs: string[];
}

export const BUSINESS_INFO = {
  name: "Wesley Ar Condicionado",
  subtitle: "Caraguatatuba · Litoral Norte",
  slogan: "Qualidade, técnica e segurança em cada serviço.",
  phoneDisplay: "(12) 98147-6785",
  whatsappNumber: "5512981476785",
  instagramHandle: "@wesleyar2023",
  instagramUrl: "https://www.instagram.com/wesleyar2023",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Wesley+Ar+Condicionado+Caraguatatuba&query_place_id=ChIJOdgfaRQBkQQRJByX7Pspek0",
  rating: 5.0,
  ratingDisplay: "5,0",
  totalReviews: 151,
  hoursSummary: "Seg a Sáb · 08:00 às 18:00",
  hoursDetail: [
    { day: "Segunda a Sexta", time: "08:00 – 18:00" },
    { day: "Sábado", time: "08:00 – 18:00" },
    { day: "Domingo", time: "Fechado" },
  ],
  serviceCities: [
    {
      city: "Caraguatatuba",
      role: "Base operacional",
      note: "Atendimento em toda a cidade com agendamento ágil.",
    },
    {
      city: "São Sebastião",
      role: "Litoral Norte",
      note: "Cobertura residencial e comercial sob agendamento.",
    },
    {
      city: "Ubatuba",
      role: "Litoral Norte",
      note: "Instalações, infraestruturas e manutenção preventiva.",
    },
    {
      city: "Ilhabela",
      role: "Litoral Norte",
      note: "Projetos costeiros com atenção redobrada contra maresia.",
    },
  ],
  pricingDisclaimer:
    "Os valores podem variar de acordo com o equipamento, local de instalação, condições do serviço e materiais necessários.",
  installmentNote: "Condições acessíveis com opção de parcelamento.",
};

export const SERVICES_PRICING: ServicePriceItem[] = [
  {
    id: "instalacao",
    code: "01",
    name: "Instalação de ar-condicionado",
    shortName: "Instalação",
    startingPrice: 850,
    priceLabel: "R$ 850",
    unitLabel: "a partir de",
    highlight: true,
    summary:
      "Instalação completa dentro das normas dos fabricantes, com vácuo digital, acabamento limpo e teste térmico de saída.",
    includes: [
      "Fixação nivelada de evaporadora e condensadora",
      "Desidratação com bomba de vácuo e vacuômetro digital",
      "Terminais elétricos crimpados na conexão do aparelho",
    ],
  },
  {
    id: "higienizacao",
    code: "02",
    name: "Higienização",
    shortName: "Higienização",
    startingPrice: 250,
    priceLabel: "R$ 250",
    unitLabel: "a partir de",
    summary:
      "Limpeza técnica profunda da unidade interna com bolsa coletora protetora para manter paredes, móveis e piso intactos.",
    includes: [
      "Proteção do ambiente com capa coletora impermeável",
      "Remoção de poeira, fungos e mau odor da turbina e serpentina",
      "Verificação de drenagem e rendimento térmico pós-limpeza",
    ],
  },
  {
    id: "infraestrutura",
    code: "03",
    name: "Infraestrutura",
    shortName: "Infraestrutura",
    startingPrice: 200,
    priceLabel: "R$ 200",
    unitLabel: "a partir de / metro linear",
    perMeter: true,
    summary:
      "Passagem técnica de tubulação em cobre, isolamento térmico elastomérico e fiação de interligação por metro linear.",
    includes: [
      "Tubulação em cobre com isolamento térmico individual",
      "Cálculo dimensionado de metro linear para obra ou reforma",
      "Organização limpa de dreno e conduite elétrico",
    ],
  },
  {
    id: "recarga-gas",
    code: "04",
    name: "Recarga de gás / correção de vazamento",
    shortName: "Gás & Vazamento",
    startingPrice: 600,
    priceLabel: "R$ 600",
    unitLabel: "a partir de",
    summary:
      "Localização do ponto de perda, correção de vazamento e carga de fluido refrigerante controlada com manifold digital.",
    includes: [
      "Diagnóstico com manifold digital e teste de estanqueidade",
      "Correção de flange, porca ou ponto de vazamento",
      "Vácuo completo e medição de temperatura na evaporadora",
    ],
  },
  {
    id: "desinstalacao",
    code: "05",
    name: "Desinstalação com recolhimento do gás",
    shortName: "Desinstalação",
    startingPrice: 250,
    priceLabel: "R$ 250",
    unitLabel: "a partir de",
    summary:
      "Retirada segura do aparelho preservando o fluido refrigerante dentro do condensador para mudança ou reforma.",
    includes: [
      "Recolhimento técnico do gás na unidade externa",
      "Desconexão elétrica e vedação das linhas de cobre",
      "Equipamento pronto para transporte e nova instalação",
    ],
  },
];

export const TECHNICAL_SLIDES: TechnicalSlide[] = [
  {
    id: "instalacao-split",
    code: "01",
    title: "Instalação Residencial & Comercial",
    subtitle: "Acabamento limpo integrado à arquitetura do litoral",
    image: "/images/hero-instalacao-split.jpg",
    alt: "Sala residencial no litoral com ar-condicionado split inverter instalado com acabamento limpo",
    specs: ["Nivelamento preciso", "Proteção de parede e móveis", "Teste térmico final"],
  },
  {
    id: "diagnostico-vacuo",
    code: "02",
    title: "Vácuo Digital & Termometria",
    subtitle: "Instrumentação profissional em cada atendimento",
    image: "/images/tecnico-diagnostico-vacuo.jpg",
    alt: "Técnico com uniforme preto e luvas utilizando manifold digital conectado à condensadora",
    specs: ["Manifold digital e bomba de vácuo", "Vacuômetro e multímetro", "Aferição com termômetro Penta"],
  },
  {
    id: "higienizacao-limpa",
    code: "03",
    title: "Higienização Sem Sujeira",
    subtitle: "Cuidado extremo com o ambiente durante e após o serviço",
    image: "/images/higienizacao-protegida.jpg",
    alt: "Evaporadora sendo higienizada com capa coletora impermeável protegendo parede e piso",
    specs: ["Capa coletora impermeável", "Ambiente limpo e organizado", "Melhor eficiência energética"],
  },
  {
    id: "infra-eletrica",
    code: "04",
    title: "Infraestrutura & Elétrica Crimpada",
    subtitle: "Cobre isolado e conexões seguras contra oxidação costeira",
    image: "/images/infraestrutura-cobre.jpg",
    alt: "Tubulação de cobre com isolamento térmico branco e terminais elétricos azuis crimpados",
    specs: ["Terminais elétricos crimpados", "Isolamento térmico elastomérico", "Passagem organizada"],
  },
];

export const BRANDS_SERVICED = [
  "Daikin",
  "Fujitsu",
  "LG Dual Inverter",
  "Samsung",
  "Elgin",
  "Hisense",
];

export const REVIEW_TOPICS = [
  { label: "Educado", count: 19 },
  { label: "Preço justo", count: 18 },
  { label: "Honesto", count: 10 },
  { label: "Profissional", count: 7 },
  { label: "Limpeza", count: 7 },
  { label: "Eficiente", count: 6 },
  { label: "Confiança", count: 5 },
  { label: "Organizado", count: 5 },
  { label: "Agilidade", count: 3 },
];

export const REAL_REVIEWS: ReviewItem[] = [
  {
    id: "felipe-arantes",
    author: "Felipe Arantes",
    badge: "Local Guide · 50 avaliações",
    date: "há 3 meses",
    rating: 5,
    priceTag: "Ótimo preço",
    priceRange: "R$ 800–1.000",
    text: "Excelente trabalho do Wesley na instalação do meu ar-condicionado Fujitsu de 12.000 BTUs na sala. Desde o início, demonstrou muito profissionalismo, organização e cuidado com o ambiente. Um ponto que me chamou bastante atenção foi a limpeza durante e depois da instalação.",
    ownerReply: "Agradeço a preferência e confiança",
  },
  {
    id: "rosi-dionisio",
    author: "ROSI DIONISIO",
    badge: "3 avaliações · 2 fotos",
    date: "há um mês",
    rating: 5,
    priceTag: "Preço razoável",
    priceRange: "R$ 800–1.000",
    text: "Wesley foi muito solicito, inicialmente fez o orçamento e depois executou o serviço. Foi educado, prestativo e sincero quanto o que eu deveria ou não fazer. Me deixou satisfeita pois tá difícil achar pessoas qualificadas e que execute o serviço de forma correta e sem deixar prejuízo. Após deixou tudo limpo e organizado.",
    ownerReply: "Agradeço a preferência e confiança!",
  },
  {
    id: "bia-soriano",
    author: "Bia Soriano",
    badge: "8 avaliações · 9 fotos",
    date: "há um mês",
    rating: 5,
    priceTag: "Ótimo preço",
    text: "Ótimo atendimento, desde o momento do orçamento até a finalização da instalação. Muito organizado na execução do trabalho. Super indico. Wesley é de confiança, um profissional exemplar. Tirou todas as minhas dúvidas. Tem uma paciência e tanto. Preço ótimo e acessível para parcelamento.",
    ownerReply: "Agradeço a preferência e confiança!",
  },
  {
    id: "adrikhorse",
    author: "AdriKhorse",
    badge: "2 avaliações",
    date: "há 2 semanas",
    rating: 5,
    text: "Quero deixar registrado minha total satisfação com o atendimento do Wesley referente a instalação do ar condicionado da minha residência, desde o primeiro contato ele foi muito educado e atencioso, esclareceu me todas as dúvidas, foi pontual no horário marcado, e muito profissional no seu trabalho, deixando tudo em perfeito estado.",
    ownerReply: "Agradeço a preferência e confiança!",
  },
  {
    id: "adailton-silva",
    author: "Adailton Silva",
    badge: "2 avaliações",
    date: "há uma semana",
    rating: 5,
    priceTag: "Ótimo preço",
    text: "Quero deixar meu elogio e gratidão pelo excelente serviço prestado. Profissional muito atencioso, pontual, realizou o trabalho com muita qualidade e dedicação. Super recomendo para quem procura um serviço de confiança e bem feito.",
    ownerReply: "Agradeço a preferência e confiança!",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Os valores iniciais já incluem qualquer situação de instalação?",
    answer:
      "Os valores apresentados são os valores iniciais dos serviços (a partir de R$ 850 na instalação, R$ 250 na higienização, R$ 200/metro linear na infraestrutura, R$ 600 em recarga/vazamento e R$ 250 na desinstalação). Conforme informado no orçamento, eles podem variar de acordo com o equipamento (BTUs), local de instalação, condições do serviço e materiais necessários.",
  },
  {
    question: "É possível parcelar o pagamento?",
    answer:
      "Sim. Conforme destacado pelos próprios clientes nas avaliações do Google, oferecemos condições acessíveis e opção de parcelamento. Ao enviar sua solicitação pelo WhatsApp, informamos as condições exatas para o seu atendimento.",
  },
  {
    question: "Quais marcas de ar-condicionado vocês atendem?",
    answer:
      "Realizamos instalação, higienização e manutenção nas principais marcas do mercado, incluindo Daikin, Fujitsu, LG Dual Inverter, Samsung, Elgin e Hisense, sempre utilizando bomba de vácuo, vacuômetro digital e terminais crimpados.",
  },
  {
    question: "Como funciona o atendimento em Caraguatatuba e Litoral Norte?",
    answer:
      "Atendemos de segunda a sábado, das 08:00 às 18:00, com base em Caraguatatuba e cobertura para São Sebastião, Ubatuba e Ilhabela. Todo orçamento pode ser iniciado diretamente pelo WhatsApp (12) 98147-6785.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
