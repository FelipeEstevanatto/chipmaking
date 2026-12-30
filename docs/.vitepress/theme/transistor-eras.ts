/**
 * The fourteen transistor generations, with the figure that illustrates each one.
 *
 * Single source of truth for the consumers that would otherwise keep private copies of the same
 * list and drift: `TransistorTimeline.vue` (the interactive chronology) and `TransistorFacts.vue`
 * (the node and payoff line that opens each generation section).
 */

export interface Era {
  year: string
  /** English label, when the year itself is a word (e.g. "Futuro"). */
  yearEn?: string
  /** Process node, or an em dash when the era predates node naming. */
  node: string
  namePt: string
  nameEn: string
  descPt: string
  descEn: string
  /** Consumer products or electronics built on this generation. */
  productsPt: string
  productsEn: string
  src: string
  altPt: string
  altEn: string
  /** Research architectures that have not shipped yet get a dashed marker. */
  upcoming?: boolean
}

export const ERAS: Era[] = [
  {
    year: '1960',
    node: '-',
    namePt: 'MOSFET planar',
    nameEn: 'Planar MOSFET',
    descPt: 'A porta controla o canal por cima. O canal liga a fonte ao dreno junto à superfície do silício.',
    descEn: 'The gate controls the channel from above. The channel runs between source and drain near the silicon surface.',
    productsPt:
      'Calculadoras de bolso e os primeiros microprocessadores MOS; a família NMOS 6502 equipou o Apple II, o Commodore 64 e o NES.',
    productsEn:
      'Pocket calculators and the first MOS microprocessors; the NMOS 6502 family powered the Apple II, Commodore 64 and NES.',
    src: '/assets/mosfet-planar.svg',
    altPt: 'Vista isométrica de um MOSFET planar: o silício à frente da área ativa foi removido, e a face dianteira do bloco é um corte transversal por fonte, canal e dreno, com a porta de alumínio cruzando sobre o óxido de porta',
    altEn: 'Isometric view of a planar MOSFET: the silicon in front of the active area is cut away, so the front face of the slab is a section through source, channel and drain, with the aluminium gate crossing over the gate oxide',
  },
  {
    year: '1963',
    node: '-',
    namePt: 'CMOS (par complementar)',
    nameEn: 'CMOS (complementary pair)',
    descPt: 'NMOS e PMOS complementares: um conduz enquanto o outro está desligado, com consumo quase nulo em repouso.',
    descEn: 'Complementary NMOS and PMOS: one conducts while the other is off, with near-zero standby power.',
    productsPt:
      'Família lógica RCA CD4000 (1968), relógios digitais e calculadoras; o relógio de tempo real dos PCs, alimentado até hoje pela bateria da CMOS.',
    productsEn:
      'The RCA CD4000 logic family (1968), digital watches and calculators; the PC real-time clock, still kept alive by the “CMOS battery”.',
    src: '/assets/cmos.svg',
    altPt: 'Corte transversal de CMOS com NMOS em poço p e PMOS em poço n',
    altEn: 'CMOS cross-section with an NMOS in a p-well and a PMOS in an n-well',
  },
  {
    year: '1968',
    node: '-',
    namePt: 'Porta de silício (autoalinhada)',
    nameEn: 'Silicon gate (self-aligned)',
    descPt: 'A porta de polissilício passa a definir a própria fonte e o dreno, eliminando a sobreposição da porta de alumínio.',
    descEn: 'A polysilicon gate now defines source and drain itself, removing the overlap of the aluminium gate.',
    productsPt:
      'Intel 4004 (1971): o primeiro microprocessador - 2.300 transistores em pMOS de 10 µm, feito para a calculadora Busicom 141-PF.',
    productsEn:
      'Intel 4004 (1971): the first microprocessor - 2,300 transistors on a 10 µm pMOS process, built for the Busicom 141-PF calculator.',
    src: '/assets/silicon-gate.svg',
    altPt: 'Comparação entre porta de alumínio com sobreposição e porta de silício autoalinhada',
    altEn: 'Comparison of an overlapping aluminium gate with a self-aligned silicon gate',
  },
  {
    year: '1985',
    node: '1.5 µm',
    namePt: 'LDD (dreno levemente dopado)',
    nameEn: 'LDD (lightly doped drain)',
    descPt: 'Extensões levemente dopadas sob espaçadores suavizam o campo junto ao dreno e domam os portadores quentes.',
    descEn: 'Lightly doped extensions under spacers smooth the field at the drain and tame hot carriers.',
    productsPt:
      'Estreou em produção na CHMOS III da Intel (1,5 µm, porta de 250 Å), que equipou o 80386 (1985) - o processador da era Windows 3.x.',
    productsEn:
      'Debuted in production on Intel’s CHMOS III (1.5 µm, 250 Å gate oxide), which powered the 80386 (1985) - the processor of the Windows 3.x era.',
    src: '/assets/ldd.svg',
    altPt: 'Comparação entre junção convencional e estrutura LDD com espaçadores',
    altEn: 'Comparison of a conventional junction with an LDD structure with spacers',
  },
  {
    year: '1995',
    node: '0.35 µm',
    namePt: 'STI (trincheira rasa)',
    nameEn: 'STI (shallow trench)',
    descPt: 'Trincheira rasa substitui o LOCOS no isolamento: paredes verticais e sem o “bico de pássaro” que consumia área ativa.',
    descEn: 'A shallow trench replaces LOCOS for isolation: vertical walls and no “bird’s beak” eating into the active area.',
    productsPt:
      'DRAM de 0,35 µm da IBM, com a Toshiba em produção em massa já em 1996; no lado lógico, o P854 (0,35 µm) da Intel parte de STI, e o P856 (0,25 µm, certificado no 3º trimestre de 1997) a leva ao Pentium II.',
    productsEn:
      'IBM’s 0.35 µm DRAM, with Toshiba in mass production by 1996; on the logic side Intel’s 0.35 µm P854 opens with STI, and P856 (0.25 µm, certified Q3 1997) carries it into the Pentium II.',
    src: '/assets/sti.svg',
    altPt: 'Comparação entre isolamento LOCOS, com o bico de pássaro sob a superfície, e trincheira rasa com liner de óxido e óxido depositado',
    altEn: 'Comparison of LOCOS isolation, with the bird’s beak below the surface, against a shallow trench with an oxide liner and deposited oxide',
  },
  {
    year: '1998',
    node: '0.22 µm',
    namePt: 'SOI (silício sobre isolante)',
    nameEn: 'SOI (silicon on insulator)',
    descPt: 'Uma camada fina de silício sobre óxido enterrado isola as junções do substrato e reduz capacitâncias parasitas.',
    descEn: 'A thin silicon film on a buried oxide isolates the junctions from the substrate and cuts parasitic capacitance.',
    productsPt:
      'PlayStation 3 (Cell) e Xbox 360 (Xenon), ambos em SOI de 90 nm, e o Athlon 64 da AMD; nos servidores, o RS64-IV da IBM saiu em SOI de 0,18 µm com cobre em 2000.',
    productsEn:
      'The PlayStation 3 (Cell) and Xbox 360 (Xenon), both on 90 nm SOI, plus AMD’s Athlon 64; on the server side, IBM’s RS64-IV shipped in 2000 on 0.18 µm copper SOI.',
    src: '/assets/soi.svg',
    altPt: 'Corte de dois transistores na mesma superfície: em silício maciço, com as junções n+ dentro do substrato, e em SOI, com filme fino sobre óxido enterrado e um wafer de suporte inerte abaixo',
    altEn: 'Cross-sections of two transistors on the same surface: bulk silicon with the n+ junctions inside the substrate, and SOI with a thin film on a buried oxide and an inert handle wafer below',
  },
  {
    year: '2003',
    node: '90 nm',
    namePt: 'Silício esticado',
    nameEn: 'Strained silicon',
    descPt: 'Estresse mecânico na rede cristalina eleva a mobilidade dos portadores.',
    descEn: 'Mechanical stress in the crystal lattice raises carrier mobility.',
    productsPt: 'Pentium 4 “Prescott” (2004), o primeiro processador de alto volume com silício esticado.',
    productsEn: 'The Pentium 4 “Prescott” (2004), the first high-volume processor with strained silicon.',
    src: '/assets/strained-silicon.svg',
    altPt: 'Três painéis: redes relaxadas de silício e SiGe com espaçamentos diferentes, uma camada fina de silício esticada para acompanhar o SiGe e um corte de transistor com o canal sob tensão',
    altEn: 'Three panels: relaxed silicon and SiGe lattices at different spacings, a thin silicon layer stretched to match the SiGe spacing, and a transistor cross-section with the strained channel',
  },
  {
    year: '2007',
    node: '45 nm',
    namePt: 'HKMG (High-K metal gate)',
    nameEn: 'HKMG (high-K metal gate)',
    descPt: 'Dielétrico High-K e porta metálica substituem SiO₂/polissilício e cortam a fuga por tunelamento.',
    descEn: 'A high-K dielectric and a metal gate replace SiO₂/polysilicon and cut tunnelling leakage.',
    productsPt: 'Core 2 Extreme QX9650 (2007) e os Core 2 Duo/Quad de 45 nm que equiparam laptops e MacBooks.',
    productsEn: 'The Core 2 Extreme QX9650 (2007) and the 45 nm Core 2 Duo/Quad chips that went into laptops and MacBooks.',
    src: '/assets/hkmg-gate-stack.svg',
    altPt: 'Corte de duas pilhas de porta: à esquerda, SiO₂ fino sob polissilício com setas de tunelamento; à direita, filme de high-k mais espesso sob eletrodo metálico',
    altEn: 'Cross-sections of two gate stacks: left, a thin SiO₂ under polysilicon with tunnelling arrows; right, a thicker high-k film under a metal electrode',
  },
  {
    year: '2011',
    node: '22 nm',
    namePt: 'FinFET (Tri-Gate)',
    nameEn: 'FinFET (Tri-Gate)',
    descPt: 'Canal em aleta vertical; a porta envolve três lados e reduz drasticamente a fuga.',
    descEn: 'Vertical fin channel; the gate wraps three sides and sharply cuts leakage.',
    productsPt: 'Ivy Bridge (2012) nos PCs; Exynos 7420 (Galaxy S6) e Apple A9 (iPhone 6s) nos celulares.',
    productsEn: 'Ivy Bridge (2012) in PCs; Exynos 7420 (Galaxy S6) and Apple A9 (iPhone 6s) in phones.',
    src: '/assets/finfet-trigate.svg',
    altPt: 'Duas vistas do FinFET: a aleta de silício com a porta cruzando-a e o corte pela porta, que envolve os três lados da aleta',
    altEn: 'Two views of the FinFET: the silicon fin with the gate crossing it, and a section through the gate wrapping the three sides of the fin',
  },
  {
    year: '2012',
    node: '28 nm',
    namePt: 'FD-SOI (corpo ultrafino)',
    nameEn: 'FD-SOI (ultra-thin body)',
    descPt: 'Ramo paralelo ao FinFET: filme de silício ultrafino sobre óxido, com polarização de corpo para ajustar a tensão de limiar em tempo real.',
    descEn: 'A branch running parallel to FinFET: an ultra-thin silicon film on oxide, with body bias to tune threshold voltage on the fly.',
    productsPt:
      'Google Nest Mini (Synaptics AS-370) e a plataforma GAP9 de fones inteligentes, ambas em 22FDX da GlobalFoundries.',
    productsEn:
      'The Google Nest Mini (Synaptics AS-370) and the GAP9 hearables platform, both on GlobalFoundries 22FDX.',
    src: '/assets/fdsoi.svg',
    altPt: 'Comparação entre SOI parcialmente depletado com corpo flutuante e FD-SOI com filme ultrafino e plano traseiro',
    altEn: 'Comparison of partially depleted SOI with a floating body against FD-SOI with an ultra-thin film and a back plane',
  },
  {
    year: '2022',
    node: '3 nm',
    namePt: 'GAAFET / nanofolhas',
    nameEn: 'GAAFET / nanosheets',
    descPt: 'Nanofolhas empilhadas envolvidas pela porta nos quatro lados.',
    descEn: 'Stacked nanosheets wrapped by the gate on all four sides.',
    productsPt:
      'Estreia comercial no ASIC minerador MicroBT WhatsMiner M56S++ (Samsung SF3E); depois veio o Exynos 2600, no 2 nm da Samsung.',
    productsEn:
      'Commercial debut in MicroBT’s WhatsMiner M56S++ mining ASIC (Samsung SF3E); later came the Exynos 2600, on Samsung’s 2 nm.',
    src: '/assets/gaafet-nanosheet.svg',
    altPt: 'Duas vistas do GAAFET: as nanofolhas empilhadas com a porta cruzando-as e o corte pela porta, que envolve cada nanofolha nos quatro lados',
    altEn: 'Two views of the GAAFET: the stacked nanosheets with the gate crossing them, and a section through the gate wrapping each sheet on all four sides',
  },
  {
    year: '2025/2026',
    node: '18A / N2',
    namePt: 'BSPDN (backside power)',
    nameEn: 'BSPDN (backside power)',
    descPt: 'A alimentação migra para o verso do wafer via TSVs, liberando as camadas frontais para sinal.',
    descEn: 'Power delivery moves to the wafer backside through TSVs, freeing the front layers for signal.',
    productsPt:
      'Intel Panther Lake (Core Ultra série 3); o A16 da TSMC estreia a Super Power Rail em 2026.',
    productsEn:
      'Intel Panther Lake (Core Ultra series 3); TSMC’s A16 brings Super Power Rail in 2026.',
    src: '/assets/bspdn.svg',
    altPt: 'Comparação entre alimentação frontal e rede de alimentação no verso do wafer',
    altEn: 'Comparison of front-side power delivery with a backside power delivery network',
  },
  {
    year: '~2029',
    node: 'A10',
    namePt: 'Forksheet',
    nameEn: 'Forksheet',
    descPt: 'Uma parede dielétrica separa as portas n e p e permite aproximá-las sem empilhar os transistores: a ponte entre nanofolhas e CFET.',
    descEn: 'A dielectric wall separates the n and p gates and lets them sit closer without stacking the transistors: the bridge between nanosheets and CFET.',
    productsPt: 'Ainda em desenvolvimento na imec, mirando o nó A10 - sem produto de consumo anunciado.',
    productsEn: 'Still in development at imec, targeting the A10 node - no consumer product announced.',
    src: '/assets/forksheet.svg',
    altPt: 'Comparação entre nanofolhas GAA com folga n-p larga e forksheet com parede dielétrica entre as portas',
    altEn: 'Comparison of gate-all-around nanosheets with a wide n-p gap and a forksheet with a dielectric wall between the gates',
    upcoming: true,
  },
  {
    year: 'Futuro',
    yearEn: 'Future',
    node: '<1 nm',
    namePt: 'CFET',
    nameEn: 'CFET',
    descPt: 'NFET e PFET empilhados verticalmente na mesma célula, com menos área por porta lógica.',
    descEn: 'NFET and PFET stacked vertically in the same cell, with less area per logic gate.',
    productsPt: 'Arquitetura de pesquisa: a imec só prevê produção em massa a partir do nó A7, depois de 2030.',
    productsEn: 'Research architecture: imec expects mass production only from the A7 node, after 2030.',
    src: '/assets/cfet.svg',
    altPt: 'Comparação entre NFET e PFET lado a lado e um CFET empilhado',
    altEn: 'Comparison of an NFET and PFET side by side with a stacked CFET',
    upcoming: true,
  },
]

/**
 * One-line payoff of each generation, keyed by `year` - the "ganho" column the chapter's table
 * carried and the timeline did not. Kept out of `ERAS` because the timeline never renders it.
 */
export const ERA_GAINS: Record<string, { pt: string; en: string }> = {
  '1960': { pt: 'Base da Lei de Moore por décadas', en: "Basis of Moore's Law for decades" },
  '1963': {
    pt: 'Consumo quase nulo em repouso, base de toda a lógica digital',
    en: 'Near-zero standby power, the basis of all digital logic',
  },
  '1968': {
    pt: 'Menos capacitância de sobreposição; dispositivos menores e mais rápidos',
    en: 'Less overlap capacitance; smaller, faster devices',
  },
  '1985': {
    pt: 'Suaviza o campo no dreno e contém portadores quentes',
    en: 'Smooths the drain field and contains hot carriers',
  },
  '1995': {
    pt: 'Paredes verticais, sem “bico de pássaro”; mais densidade',
    en: 'Vertical walls, no “bird\u2019s beak”; more density',
  },
  '1998': {
    pt: 'Menos capacitância de junção e imunidade ao latch-up',
    en: 'Less junction capacitance and latch-up immunity',
  },
  '2003': {
    pt: 'Aumenta a mobilidade com custo marginal',
    en: 'Raises mobility at marginal cost',
  },
  '2007': {
    pt: 'Corta a fuga mantendo o acoplamento eletrostático',
    en: 'Cuts leakage while keeping electrostatic coupling',
  },
  '2011': {
    pt: 'Controle eletrostático; corrente escalável por aletas',
    en: 'Electrostatic control; current scalable by fins',
  },
  '2012': {
    pt: 'Back bias ajusta a tensão de limiar; baixo consumo e menos variabilidade',
    en: 'Back bias tunes threshold voltage; low power and less variability',
  },
  '2022': {
    pt: 'Controle eletrostático nos quatro lados',
    en: 'Electrostatic control on all four sides',
  },
  '2025/2026': {
    pt: 'Libera as camadas frontais para sinal',
    en: 'Frees the front layers for signal',
  },
  '~2029': {
    pt: 'Aproxima n e p sem empilhar; células padrão menores',
    en: 'Brings n and p closer without stacking; smaller standard cells',
  },
  'Futuro': {
    pt: 'Menos área por porta lógica',
    en: 'Less area per logic gate',
  },
}
