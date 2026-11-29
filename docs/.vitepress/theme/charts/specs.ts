import type { ChartLabel, ChartSpec } from './types'
import { CHOKEPOINTS } from '../chokepoints'

/** A blank category tick: the bathtub chart names only the two ends of its time axis. */
const blank: ChartLabel = { pt: '', en: '' }

/**
 * Every chart on the site, keyed by id. Markdown refers to one with
 * `<ClientOnly><DataChart chart="…" /></ClientOnly>`.
 *
 * Two rules govern the numbers here, both inherited from the chapters:
 *
 *  - a series that carries data cites its source in `sourceIds`, and the caption repeats the
 *    citation on the page;
 *  - a drawing with no data behind it is marked `schematic` and its caption says so. A synthetic
 *    curve is a memory aid, not evidence, and the reader has to be told which one they are seeing.
 */
export const CHARTS: Record<string, ChartSpec> = {
  /**
   * Material parameters published in the Ioffe NSM archive and in Sze's handbook. The split into
   * direct/indirect matters more than the exact value: it is the reason silicon needs 100× the
   * thickness to absorb the same light.
   */
  'band-gap': {
    id: 'band-gap',
    type: 'scatter',
    xLabel: { pt: 'Constante de rede (Å)', en: 'Lattice constant (Å)' },
    yLabel: { pt: 'Gap de banda (eV)', en: 'Band gap (eV)' },
    datasets: [
      {
        pt: 'Gap direto',
        en: 'Direct gap',
        color: '#2b6cb0',
        data: [
          { x: 5.653, y: 1.42, label: 'GaAs' },
          { x: 5.868, y: 1.34, label: 'InP' },
          { x: 6.482, y: 1.5, label: 'CdTe' },
          { x: 3.189, y: 3.4, label: 'GaN' },
        ],
      },
      {
        pt: 'Gap indireto',
        en: 'Indirect gap',
        color: '#e53e3e',
        data: [
          { x: 5.431, y: 1.12, label: 'Si' },
          { x: 5.658, y: 0.66, label: 'Ge' },
          { x: 3.073, y: 3.26, label: '4H-SiC' },
          { x: 3.567, y: 5.47, label: { pt: 'Diamante', en: 'Diamond' } },
        ],
      },
    ],
    caption: {
      pt: 'Materiais semicondutores no plano gap de banda × constante de rede. O silício fica no canto de gap estreito e rede grande, vizinho do germânio, que perdeu a disputa por causa do óxido nativo.',
      en: 'Semiconductor materials on the band gap × lattice constant plane. Silicon sits in the narrow-gap, large-lattice corner, next to germanium, which lost the race over its native oxide.',
    },
    sourceIds: ['elem-ioffe', 'wbg-ioffe-sic', 'wbg-ioffe-gan', 'elem-sze'],
    slug: 'band-gap',
  },

  /**
   * Failure rate against time. Textbook shape, drawn rather than measured. See `schematic`.
   */
  bathtub: {
    id: 'bathtub',
    type: 'line',
    schematic: true,
    xLabel: { pt: 'Tempo em operação', en: 'Time in operation' },
    yLabel: { pt: 'Taxa de falhas (esquema)', en: 'Failure rate (schematic)' },
    labels: [{ pt: 'semanas a meses', en: 'weeks to months' }, blank, blank, blank, blank, blank, blank, blank, blank, { pt: '10 anos', en: '10 years' }],
    datasets: [
      {
        pt: 'Taxa instantânea',
        en: 'Instantaneous rate',
        color: '#2b6cb0',
        fill: true,
        data: [100, 60, 32, 18, 12, 10, 11, 18, 45, 130],
      },
    ],
    caption: {
      pt: 'As três regiões da curva da banheira: mortalidade infantil, vida útil e desgaste. É um esquema qualitativo: os eixos mostram o formato.',
      en: 'The three regions of the bathtub curve: infant mortality, useful life and wear-out. This is a qualitative sketch: the axes show shape.',
    },
    sourceIds: ['rel-nist-bathtub'],
    slug: 'bathtub',
  },

  /**
   * Concentration by stage. Each bar is the share held by the leading supplier or group *as that
   * source defines it*, so the bars are not strictly the same statistic, and the caption says so.
   * The bar reaches the lower bound of the published figure; a lighter overlaid series adds the
   * upper part where the source gives an interval instead of a point.
   */
  'chokepoint-share': {
    id: 'chokepoint-share',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Participação do líder (%)', en: 'Leader share (%)' },
    yLabel: { pt: '', en: '' },
    // Read from `chokepoints.ts`, the one home of the list the gargalos page also renders as a map.
    labels: CHOKEPOINTS.map((c) => c.chartLabel),
    datasets: [
      {
        pt: 'Valor ou piso',
        en: 'Value or lower bound',
        color: '#2b6cb0',
        grouped: false,
        data: CHOKEPOINTS.map((c) => c.share),
      },
      {
        pt: 'Faixa publicada',
        en: 'Published range',
        color: '#90cdf4',
        grouped: false,
        data: CHOKEPOINTS.map((c) => c.range ?? null),
      },
    ],
    caption: {
      pt: 'Quanto o líder de cada etapa detém, segundo a fonte de cada linha. As definições não são idênticas (faixa, participação em unidades, participação em volume), e por isso as barras se leem como ordem de grandeza, não como comparação exata. A barra escura vai até o valor ou o piso citado; o trecho claro acrescenta a faixa publicada onde a fonte dá um intervalo.',
      en: 'What the leader of each stage holds, according to each row\'s own source. The definitions are not identical (range, unit share, volume share), so the bars read as orders of magnitude rather than an exact comparison. The dark bar reaches the value or the lower bound; the light segment adds the published range where the source gives an interval.',
    },
    sourceIds: [...new Set(CHOKEPOINTS.flatMap((c) => c.sourceIds))],
    slug: 'chokepoint-share',
  },

  /**
   * Lab and commercial efficiencies, all from the Fraunhofer ISE report, which is the one annual
   * source that publishes them side by side and is free to redistribute.
   */
  'pv-efficiency': {
    id: 'pv-efficiency',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Eficiência (%)', en: 'Efficiency (%)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'Módulo de silício comercial', en: 'Commercial silicon module' },
      { pt: 'Célula de laboratório (mono-Si)', en: 'Laboratory cell (mono-Si)' },
      { pt: 'Célula de perovskita (laboratório)', en: 'Perovskite cell (laboratory)' },
      { pt: 'Tandem perovskita–silício (laboratório)', en: 'Perovskite–silicon tandem (laboratory)' },
      { pt: 'Célula concentradora (laboratório)', en: 'Concentrator cell (laboratory)' },
    ],
    datasets: [
      {
        pt: 'Eficiência',
        en: 'Efficiency',
        color: '#38a169',
        data: [24.9, 27.9, 26.9, 35, 47.6],
      },
    ],
    caption: {
      pt: 'Eficiências no relatório anual do Fraunhofer ISE: o módulo que se compra e os recordes de laboratório que ainda não se compram.',
      en: 'Efficiencies from the annual Fraunhofer ISE report: the module you can buy and the laboratory records you cannot yet.',
    },
    sourceIds: ['fraunhofer-pv-report'],
    slug: 'pv-efficiency',
  },

  /**
   * Transistor counts of landmark products. The aggregation source is named in `sourceIds` because
   * no single primary document tabulates counts across four decades of vendors; the Intel 4004 is
   * cited separately from Intel's own archive.
   */
  'transistor-count': {
    id: 'transistor-count',
    type: 'line',
    toggleLogY: true,
    xLabel: { pt: 'Ano', en: 'Year' },
    yLabel: { pt: 'Transistores', en: 'Transistors' },
    labels: [1971, 1978, 1985, 1993, 2000, 2006, 2013, 2018, 2020, 2022, 2024, 2025],
    datasets: [
      {
        pt: 'Transistores por chip',
        en: 'Transistors per chip',
        color: '#2b6cb0',
        fill: true,
        data: [2300, 29000, 275000, 3100000, 42000000, 291000000, 1000000000, 18600000000, 16000000000, 76300000000, 28000000000, 92200000000],
      },
    ],
    caption: {
      pt: 'Contagem de transistores em produtos que marcaram cada época, do Intel 4004 ao silício atual. Como as três primeiras décadas não estão tabuladas em nenhuma fonte primária única, a série é uma compilação, e a tabela do capítulo nomeia cada chip e sua fonte.',
      en: 'Transistor counts of landmark products, from the Intel 4004 to current silicon. Because the first three decades are not tabulated in any single primary source, the series is a compilation, and the chapter\'s table names each chip and its source.',
    },
    sourceIds: ['intel-chip-timeline', 'dados-transistor-count', 'intel-4004', 'apple-m1', 'apple-m4', 'nvidia-ada-whitepaper', 'nvidia-blackwell-whitepaper'],
    slug: 'transistor-count',
  },

  /**
   * Poisson yield model. The curve is arithmetic, not data: it is `Y = e^(-D0·A)` evaluated over
   * the defect densities the yield literature uses, and the point of the chart is the *slope*,
   * the reason a die twice as large is worse than twice as costly. The x range runs to 8 cm², which is
   * where real flagship dies sit, just below the reticle limit; at D₀ = 1 the last two points round
   * to zero, which is the honest end of that curve.
   */
  'yield-vs-area': {
    id: 'yield-vs-area',
    type: 'line',
    toggleLogY: true,
    xLabel: { pt: 'Área do die (cm²)', en: 'Die area (cm²)' },
    yLabel: { pt: 'Rendimento Y = e^(−D₀A)', en: 'Yield Y = e^(−D₀A)' },
    labels: [0.05, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8],
    datasets: [
      { pt: 'D₀ = 0,05 defeito/cm²', en: 'D₀ = 0.05 defect/cm²', color: '#2f855a', data: [100, 100, 99, 98, 96, 95, 93, 90, 86, 82, 74, 67] },
      { pt: 'D₀ = 0,1', en: 'D₀ = 0.1', color: '#38a169', data: [100, 99, 98, 95, 93, 90, 86, 82, 74, 67, 55, 45] },
      { pt: 'D₀ = 0,25', en: 'D₀ = 0.25', color: '#dd6b20', data: [99, 98, 94, 88, 83, 78, 69, 61, 47, 37, 22, 14] },
      { pt: 'D₀ = 0,5', en: 'D₀ = 0.5', color: '#c53030', data: [98, 95, 88, 78, 69, 61, 47, 37, 22, 14, 5, 2] },
      { pt: 'D₀ = 1', en: 'D₀ = 1', color: '#742a2a', data: [95, 90, 78, 61, 47, 37, 22, 14, 5, 2, 0, 0] },
    ],
    caption: {
      pt: 'O modelo de Poisson do rendimento, calculado para cinco densidades de defeito. O modelo é conservador para dies grandes, e é por isso que o capítulo Na fab usa a distribuição binomial negativa; a inclinação é a lição: dobrar a área custa mais que o dobro por die bom.',
      en: 'The Poisson yield model, evaluated for five defect densities. The model is conservative for large dies, which is why the In the fab chapter uses the negative binomial distribution; the slope is the lesson: doubling the area costs more than double per good die.',
    },
    sourceIds: ['leachman-yield', 'murphy-1964'],
    slug: 'yield-vs-area',
  },

  /**
   * The same Coffee Lake die sold as two models. Silicon Lottery, an independent binning house,
   * measured retail 8700K and 8086K chips and published the share that reached each frequency. The
   * bars are the difference between consecutive published percentiles, so they are derived from
   * that table rather than measured directly.
   */
  'binning-bins': {
    id: 'binning-bins',
    type: 'bar',
    xLabel: { pt: 'Frequência máxima estável (GHz)', en: 'Highest stable frequency (GHz)' },
    yLabel: { pt: 'Fatia do lote (%)', en: 'Share of the batch (%)' },
    labels: [
      { pt: '4,8', en: '4.8' },
      { pt: '4,9', en: '4.9' },
      { pt: '5,0', en: '5.0' },
      { pt: '5,1', en: '5.1' },
      { pt: '5,2', en: '5.2' },
      { pt: '5,3', en: '5.3' },
    ],
    datasets: [
      { pt: 'Core i7-8700K', en: 'Core i7-8700K', color: '#2b6cb0', data: [1, 16, 34, 32, 13, 4] },
      { pt: 'Core i7-8086K', en: 'Core i7-8086K', color: '#ed8936', data: [0, 0, 6, 29, 50, 15] },
    ],
    caption: {
      pt: 'O mesmo die Coffee Lake em dois modelos, separados pela frequência que cada unidade aguenta. O 8086K é o lote escolhido a dedo: nenhuma unidade vendida nesse grau ficou abaixo de 5,0 GHz, e 79 % do lote caiu em 5,1 ou 5,2 GHz. As barras são a diferença entre percentis publicados, arredondados ao ponto percentual, e por isso as colunas de 4,8 e 4,9 GHz do 8086K são zero, não ausentes.',
      en: 'The same Coffee Lake die in two models, separated by the frequency each unit can hold. The 8086K is the hand-picked batch: no unit sold in that grade fell below 5.0 GHz, and 79% of the batch landed at 5.1 or 5.2 GHz. The bars are the difference between published percentiles rounded to the whole per cent, which is why the 8086K columns at 4.8 and 4.9 GHz are zero rather than missing.',
    },
    sourceIds: ['siliconlottery-stats', 'tomshardware-8086k'],
    slug: 'binning-bins',
  },

  /**
   * Deal–Grove thickness against time, computed rather than measured: x = (A/2)(√(1 + 4Bt/A²) − 1)
   * with τ = 0, from the Arrhenius constants in the Stanford EE212 oxidation handout (dry O₂: B = 7.72e2
   * µm²/h at 1.23 eV, B/A = 6.23e6 µm/h at 2.0 eV; H₂O: B = 3.86e2 µm²/h at 0.78 eV, B/A =
   * 1.63e8 µm/h at 2.05 eV), used as published; the handout does not state a crystal orientation,
   * so the caption does not claim one. Rounded to the nanometre.
   */
  'deal-grove-oxidation': {
    id: 'deal-grove-oxidation',
    type: 'line',
    toggleLogY: true,
    xLabel: { pt: 'Tempo de oxidação (h)', en: 'Oxidation time (h)' },
    yLabel: { pt: 'Espessura do óxido (nm)', en: 'Oxide thickness (nm)' },
    labels: [0.25, 0.5, 1, 2, 3, 4, 6, 8, 10],
    datasets: [
      { pt: 'Úmida (H₂O), 1.100 °C', en: 'Wet (H₂O), 1,100 °C', color: '#2c5282', data: [313, 463, 675, 976, 1207, 1402, 1729, 2004, 2247] },
      { pt: 'Úmida (H₂O), 1.000 °C', en: 'Wet (H₂O), 1,000 °C', color: '#63b3ed', data: [182, 291, 449, 678, 855, 1004, 1255, 1467, 1654] },
      { pt: 'Seca (O₂), 1.100 °C', en: 'Dry (O₂), 1,100 °C', color: '#c05621', data: [46, 75, 118, 180, 228, 269, 337, 395, 446] },
      { pt: 'Seca (O₂), 1.000 °C', en: 'Dry (O₂), 1,000 °C', color: '#f6ad55', data: [17, 31, 54, 91, 121, 146, 190, 228, 261] },
    ],
    caption: {
      pt: 'Espessura do óxido calculada pelo modelo de Deal–Grove, sem óxido inicial, com as constantes de Arrhenius tabeladas na apostila de oxidação do curso EE212 de Stanford. É um cálculo do modelo; as curvas são previstas. A oxidação úmida cresce de cinco a onze vezes mais rápido nestas temperaturas, e todas as curvas desaceleram quando a difusão pelo óxido passa a ditar o ritmo.',
      en: 'Oxide thickness computed with the Deal–Grove model, with no initial oxide, using the Arrhenius constants tabulated in the Stanford EE212 oxidation handout. It is a model calculation; every curve is predicted. Wet oxidation grows five to eleven times faster at these temperatures, and every curve slows once diffusion through the oxide sets the pace.',
    },
    sourceIds: ['deal-grove-1965', 'stanford-ee212-oxidation'],
    slug: 'deal-grove-oxidation',
  },

  /**
   * KLA's sampling table, multiplied out: the share of all wafers that get each check is the share
   * of lots sampled times the wafers measured out of a 25-wafer lot. Derived from that table, so it
   * cites it.
   */
  'metrology-sampling': {
    id: 'metrology-sampling',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Fatia (%)', en: 'Share (%)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'Metrologia: lotes amostrados', en: 'Metrology: lots sampled' },
      { pt: 'Metrologia: wafers medidos por lote', en: 'Metrology: wafers measured per lot' },
      { pt: 'Metrologia: todos os wafers', en: 'Metrology: all wafers' },
      { pt: 'Inspeção: lotes amostrados', en: 'Inspection: lots sampled' },
      { pt: 'Inspeção: wafers inspecionados por lote', en: 'Inspection: wafers inspected per lot' },
      { pt: 'Inspeção: todos os wafers', en: 'Inspection: all wafers' },
    ],
    datasets: [
      {
        pt: 'Piso',
        en: 'Lower bound',
        color: '#2b6cb0',
        grouped: false,
        data: [100, 8, 8, 10, 4, 0.4],
      },
      {
        pt: 'Faixa publicada',
        en: 'Published range',
        color: '#90cdf4',
        grouped: false,
        data: [null, [8, 20], [8, 20], [10, 33], [4, 20], [0.4, 6.6]],
      },
    ],
    caption: {
      pt: 'Quanto da produção a fábrica mede, segundo a tabela de amostragem da KLA, com lotes de 25 wafers. A metrologia vê todo lote, mas só 2 a 5 wafers de cada um; a inspeção de defeitos vê 10 a 33 % dos lotes, com 1 a 5 wafers. As linhas "todos os wafers" multiplicam as duas anteriores e são derivadas da tabela, não publicadas nela.',
      en: 'How much of the output a fab measures, according to KLA\'s sampling table, with 25-wafer lots. Metrology sees every lot but only 2 to 5 wafers of each; defect inspection sees 10 to 33% of lots, with 1 to 5 wafers. The "all wafers" rows multiply the two rows above them and are derived from the table, not published in it.',
    },
    sourceIds: ['kla-msa', 'semieng-cycle-time'],
    slug: 'metrology-sampling',
  },

  /**
   * Dielectric constants between the wires. Ranges where the source gives a range; air gap is the
   * effective k of the measured structures, not of a material.
   */
  'low-k-dielectric': {
    id: 'low-k-dielectric',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Constante dielétrica k', en: 'Dielectric constant k' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'SiO₂', en: 'SiO₂' },
      { pt: 'SiOF', en: 'SiOF' },
      { pt: 'SiCOH', en: 'SiCOH' },
      { pt: 'Air gap (k efetivo medido)', en: 'Air gap (measured effective k)' },
      { pt: 'Ar', en: 'Air' },
    ],
    datasets: [
      {
        pt: 'Valor ou piso',
        en: 'Value or lower bound',
        color: '#805ad5',
        grouped: false,
        data: [4.0, 3.5, 2.2, 2.1, 1.0],
      },
      {
        pt: 'Faixa publicada',
        en: 'Published range',
        color: '#b794f4',
        grouped: false,
        data: [null, [3.5, 3.8], [2.2, 3.2], [2.1, 2.2], null],
      },
    ],
    caption: {
      pt: 'A constante dielétrica do isolante entre os fios, do SiO₂ ao ar. Quanto menor o k, menor a capacitância entre fios vizinhos e menor o atraso. A linha do air gap é o k efetivo medido em estruturas reais com vazios entre os fios; a barra escura vai até o valor ou o piso, e o trecho claro acrescenta a faixa publicada.',
      en: 'The dielectric constant of the insulator between the wires, from SiO₂ to air. A lower k means lower capacitance between neighbouring wires and less delay. The air-gap row is the effective k measured on real structures with voids between the wires; the dark bar reaches the value or lower bound, and the light segment adds the published range.',
    },
    sourceIds: ['cu-interconnect-review', 'air-gap-keff', 'hollow-airgap'],
    slug: 'low-k-dielectric',
  },

  /**
   * CSET's packaging report, which quotes its own earlier estimate (~10% ATP, ~45% design plus
   * front-end) and the SIA/BCG figure (6% ATP) side by side. The rest of the value is not broken
   * down in that passage, so the chart does not invent a remainder.
   */
  'chip-value-split': {
    id: 'chip-value-split',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Fatia do valor de um chip pronto (%)', en: 'Share of a finished chip\'s value (%)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'Projeto e fabricação front-end (CSET)', en: 'Design and front-end fabrication (CSET)' },
      { pt: 'Montagem, teste e encapsulamento (CSET)', en: 'Assembly, test and packaging (CSET)' },
      { pt: 'Montagem, teste e encapsulamento (SIA/BCG)', en: 'Assembly, test and packaging (SIA/BCG)' },
    ],
    datasets: [
      { pt: 'Estimativa', en: 'Estimate', color: '#2b6cb0', data: [45, 10, 6] },
    ],
    caption: {
      pt: 'Onde fica o valor de um chip, nas duas estimativas que o relatório do CSET sobre encapsulamento põe lado a lado. Projeto e front-end somam cerca de 45 %; a etapa de montagem, teste e encapsulamento fica entre 6 e 10 %, conforme a fonte. O restante não é detalhado nessa passagem, e o gráfico não o inventa.',
      en: 'Where a chip\'s value sits, in the two estimates that CSET\'s packaging report puts side by side. Design and front-end come to about 45%; assembly, test and packaging sits between 6 and 10%, depending on the source. The rest is not broken down in that passage, and the chart does not invent it.',
    },
    sourceIds: ['cset-packaging'],
    slug: 'chip-value-split',
  },

  /**
   * Advanced-packaging share by company in 2020, measured in wafers, as CSET's packaging report
   * tabulates it. Only the firms the report names with a share are drawn.
   */
  'advanced-packaging-share': {
    id: 'advanced-packaging-share',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Participação em wafers de encapsulamento avançado, 2020 (%)', en: 'Share of advanced-packaging wafers, 2020 (%)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'ASE (Taiwan)', en: 'ASE (Taiwan)' },
      { pt: 'TSMC (Taiwan)', en: 'TSMC (Taiwan)' },
      { pt: 'Samsung (Coreia do Sul)', en: 'Samsung (South Korea)' },
      { pt: 'Chipbond (Taiwan)', en: 'Chipbond (Taiwan)' },
      { pt: 'Nepes (Coreia do Sul)', en: 'Nepes (South Korea)' },
      { pt: 'ChipMOS (Taiwan)', en: 'ChipMOS (Taiwan)' },
    ],
    datasets: [
      { pt: 'Participação', en: 'Share', color: '#2b6cb0', data: [26, 15, 6, 5, 3, 2] },
    ],
    caption: {
      pt: 'As empresas de encapsulamento avançado que o relatório do CSET cita com participação, medida em wafers processados em 2020. Quatro das seis estão em Taiwan, e as empresas taiwanesas somam quase metade da capacidade mundial de encapsulamento avançado.',
      en: 'The advanced-packaging firms that CSET\'s report names with a share, measured in wafers processed in 2020. Four of the six are in Taiwan, and Taiwanese firms hold nearly half of the world\'s advanced-packaging capacity.',
    },
    sourceIds: ['cset-packaging'],
    slug: 'advanced-packaging-share',
  },

  /**
   * Bandwidth per HBM stack. The JEDEC bars are the standards' own figures (the table beside the
   * chart); the vendor bars are the first products each company announced at that generation, which
   * ran ahead of the spec (SK hynix's HBM2E at 3.6 Gb/s against JEDEC's 3.2). Micron gives "more than
   * 1.2 TB/s", drawn at 1,200. No projection is drawn.
   */
  'hbm-bandwidth': {
    id: 'hbm-bandwidth',
    type: 'bar',
    xLabel: { pt: 'Geração', en: 'Generation' },
    yLabel: { pt: 'Banda por pilha (GB/s)', en: 'Bandwidth per stack (GB/s)' },
    labels: [
      { pt: 'HBM (2015)', en: 'HBM (2015)' },
      { pt: 'HBM2 (2016)', en: 'HBM2 (2016)' },
      { pt: 'HBM2E (2020)', en: 'HBM2E (2020)' },
      { pt: 'HBM3 (2022)', en: 'HBM3 (2022)' },
      { pt: 'HBM3E (2024)', en: 'HBM3E (2024)' },
      { pt: 'HBM4 (2025)', en: 'HBM4 (2025)' },
    ],
    datasets: [
      { pt: 'Padrão JEDEC', en: 'JEDEC standard', color: '#2b6cb0', grouped: false, data: [null, 256, null, 819, null, 2000] },
      { pt: 'Produto anunciado pelo fabricante', en: 'Vendor product', color: '#90cdf4', grouped: false, data: [128, null, 460, null, 1200, null] },
    ],
    caption: {
      pt: 'Banda por pilha de HBM em cada geração. As barras escuras são os padrões da JEDEC; as claras, os primeiros produtos anunciados por AMD, SK hynix e Micron, que às vezes passam do padrão. Cada geração dobra algo: a taxa por pino, a largura da interface ou o número de canais.',
      en: 'Bandwidth per HBM stack at each generation. The dark bars are the JEDEC standards; the light ones are the first products announced by AMD, SK hynix and Micron, which sometimes run ahead of the standard. Each generation doubles something: the per-pin rate, the interface width or the channel count.',
    },
    sourceIds: ['anandtech-hbm1', 'jedec-hbm2', 'skhynix-hbm2e', 'jedec-hbm3', 'micron-hbm3e', 'jedec-hbm4'],
    slug: 'hbm-bandwidth',
  },

  /**
   * Module efficiency by cell technology in 2025, as the ITRPV executive summary states it.
   */
  'pv-cell-technologies': {
    id: 'pv-cell-technologies',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Eficiência do módulo (%)', en: 'Module efficiency (%)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'PERC (tipo p)', en: 'PERC (p-type)' },
      { pt: 'TOPCon (tipo n)', en: 'TOPCon (n-type)' },
      { pt: 'Heterojunção, SHJ (tipo n)', en: 'Heterojunction, SHJ (n-type)' },
      { pt: 'Contato traseiro TOPCon, TBC (tipo n)', en: 'TOPCon back contact, TBC (n-type)' },
    ],
    datasets: [
      { pt: 'Eficiência do módulo, 2025', en: 'Module efficiency, 2025', color: '#48bb78', data: [21.7, 23.5, 23.5, 24.1] },
    ],
    caption: {
      pt: 'Eficiência de conversão dos módulos por tecnologia de célula em 2025, segundo o ITRPV. As três tecnologias tipo n passam o PERC, o último desenho tipo p, por cerca de dois pontos percentuais.',
      en: 'Module conversion efficiency by cell technology in 2025, according to the ITRPV. The three n-type technologies beat PERC, the last p-type design, by about two percentage points.',
    },
    sourceIds: ['itrpv-2026'],
    slug: 'pv-cell-technologies',
  },

  /**
   * The node label against what IEEE Spectrum reports was measured on the chip at three nodes. Each
   * node only has the dimensions the article gives; the others are left empty rather than estimated.
   */
  'node-name-vs-dimensions': {
    id: 'node-name-vs-dimensions',
    type: 'bar',
    xLabel: { pt: 'Nó', en: 'Node' },
    yLabel: { pt: 'Dimensão (nm)', en: 'Dimension (nm)' },
    labels: [
      { pt: 'Nó de "130 nm"', en: '"130 nm" node' },
      { pt: 'Nó de "22 nm" da Intel', en: 'Intel "22 nm" node' },
      { pt: 'Chips de "5 nm"', en: '"5 nm" chips' },
    ],
    datasets: [
      { pt: 'Número do nome', en: 'Number in the name', color: '#a0aec0', data: [130, 22, 5] },
      { pt: 'Comprimento de porta', en: 'Gate length', color: '#2b6cb0', data: [70, 26, null] },
      { pt: 'Meio-passo de metal', en: 'Metal half-pitch', color: '#805ad5', data: [null, 40, null] },
      { pt: 'Passo de porta contactada', en: 'Contacted gate pitch', color: '#dd6b20', data: [null, null, 48] },
      { pt: 'Passo de metal', en: 'Metal pitch', color: '#2f855a', data: [null, null, 36] },
    ],
    caption: {
      pt: 'O número do nome do nó ao lado das dimensões que a IEEE Spectrum relata para três gerações. Em 130 nm a porta já era quase a metade do nome; em 22 nm e 5 nm nenhuma dimensão medida coincide com ele. Cada nó mostra só as dimensões que o artigo publica.',
      en: 'The number in the node name next to the dimensions IEEE Spectrum reports for three generations. At 130 nm the gate was already about half the name; at 22 nm and 5 nm no measured dimension matches it. Each node shows only the dimensions the article publishes.',
    },
    sourceIds: ['ieee-node'],
    slug: 'node-name-vs-dimensions',
  },

  /**
   * MTTF from a FIT rate, by the JESD85A definition (MTTF = 10^9 / FIT hours), in years of 8,760 h.
   * Computed, not measured.
   */
  'fit-to-mttf': {
    id: 'fit-to-mttf',
    type: 'bar',
    logY: true,
    xLabel: { pt: 'Taxa de falhas (FIT)', en: 'Failure rate (FIT)' },
    yLabel: { pt: 'MTTF (anos de operação contínua)', en: 'MTTF (years of continuous operation)' },
    labels: [1, 10, 100, 1000, 10000],
    datasets: [
      { pt: 'MTTF', en: 'MTTF', color: '#2b6cb0', data: [114155, 11416, 1142, 114, 11.4] },
    ],
    caption: {
      pt: 'O MTTF que corresponde a cada taxa em FIT, pela definição da JESD85A (10⁹ horas divididas pela taxa), convertido em anos de 8.760 h. É um cálculo pela definição da JESD85A; o eixo é logarítmico, e cada fator de dez na taxa tira um fator de dez da vida média.',
      en: 'The MTTF that matches each FIT rate, by the JESD85A definition (10⁹ hours divided by the rate), converted to years of 8,760 h. It is a calculation from the JESD85A definition; the axis is logarithmic, and each factor of ten in the rate takes a factor of ten off the mean life.',
    },
    sourceIds: ['rel-jesd85a'],
    slug: 'fit-to-mttf',
  },

  /**
   * AEC-Q100 ambient operating temperature grades, drawn as ranges.
   */
  'aec-q100-grades': {
    id: 'aec-q100-grades',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Temperatura ambiente de operação (°C)', en: 'Ambient operating temperature (°C)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'Grau 0', en: 'Grade 0' },
      { pt: 'Grau 1', en: 'Grade 1' },
      { pt: 'Grau 2', en: 'Grade 2' },
      { pt: 'Grau 3', en: 'Grade 3' },
    ],
    datasets: [
      { pt: 'Faixa de operação', en: 'Operating range', color: '#c05621', data: [[-40, 150], [-40, 125], [-40, 105], [-40, 85]] },
    ],
    caption: {
      pt: 'Os graus de temperatura da AEC-Q100: todos começam em −40 °C, e o que os separa é o teto, de +85 °C no grau 3 a +150 °C no grau 0.',
      en: 'The AEC-Q100 temperature grades: all start at −40 °C, and what separates them is the ceiling, from +85 °C at grade 3 to +150 °C at grade 0.',
    },
    sourceIds: ['rel-aec-q100'],
    slug: 'aec-q100-grades',
  },

  /**
   * Polysilicon demand by sector, as Bernreuter Research tabulates it: 1995 and 2014 for both
   * sectors, and 2018 for photovoltaics only (the source gives no semiconductor figure for 2018).
   */
  'polysilicon-demand': {
    id: 'polysilicon-demand',
    type: 'bar',
    toggleLogY: true,
    xLabel: { pt: 'Ano', en: 'Year' },
    yLabel: { pt: 'Demanda de polissilício (t)', en: 'Polysilicon demand (t)' },
    labels: [1995, 2014, 2018],
    datasets: [
      { pt: 'Semicondutores', en: 'Semiconductors', color: '#2b6cb0', data: [13600, 28000, null] },
      { pt: 'Fotovoltaica', en: 'Photovoltaics', color: '#48bb78', data: [1500, 250000, 420000] },
    ],
    caption: {
      pt: 'Demanda de polissilício por setor, segundo a Bernreuter Research. Em 1995 os semicondutores levavam cerca de 90 % do total; em 2014 a proporção tinha se invertido, com a fotovoltaica multiplicada por cerca de 167. A fonte não dá o número dos semicondutores em 2018.',
      en: 'Polysilicon demand by sector, according to Bernreuter Research. In 1995 semiconductors took about 90% of the total; by 2014 the ratio had reversed, with photovoltaics up about 167-fold. The source gives no semiconductor figure for 2018.',
    },
    sourceIds: ['bernreuter'],
    slug: 'polysilicon-demand',
  },

  /**
   * Boiling points of the chlorosilanes that leave the chlorination reactor, plus boron trichloride,
   * the impurity that distillation has the hardest time separating from dichlorosilane.
   */
  'chlorosilane-boiling-points': {
    id: 'chlorosilane-boiling-points',
    type: 'bar',
    horizontal: true,
    xLabel: { pt: 'Ponto de ebulição (°C)', en: 'Boiling point (°C)' },
    yLabel: { pt: '', en: '' },
    labels: [
      { pt: 'Diclorossilano (SiH₂Cl₂)', en: 'Dichlorosilane (SiH₂Cl₂)' },
      { pt: 'Tricloreto de boro (BCl₃)', en: 'Boron trichloride (BCl₃)' },
      { pt: 'Triclorossilano (SiHCl₃)', en: 'Trichlorosilane (SiHCl₃)' },
      { pt: 'Tetracloreto de silício (SiCl₄)', en: 'Silicon tetrachloride (SiCl₄)' },
    ],
    datasets: [
      { pt: 'Ponto de ebulição', en: 'Boiling point', color: '#805ad5', data: [8.4, 12.6, 31.8, 57] },
    ],
    caption: {
      pt: 'Os pontos de ebulição que a destilação fracionada explora. O TCS fica a 23 °C do diclorossilano e a 25 °C do tetracloreto de silício, mas o diclorossilano e o tricloreto de boro ficam a 4 °C um do outro, e é isso que torna difícil limpar o boro do diclorossilano.',
      en: 'The boiling points that fractional distillation exploits. TCS sits 23 °C from dichlorosilane and 25 °C from silicon tetrachloride, but dichlorosilane and boron trichloride sit 4 °C apart, which is what makes boron hard to clean out of dichlorosilane.',
    },
    sourceIds: ['jarkin-2021-part2', 'icsc-tcs', 'icsc-stc'],
    slug: 'chlorosilane-boiling-points',
  },
  'tsmc-water-per-layer': {
    id: 'tsmc-water-per-layer',
    type: 'bar',
    xLabel: { pt: 'Ano', en: 'Year' },
    yLabel: { pt: 'Litros por camada de máscara', en: 'Litres per mask layer' },
    labels: [2020, 2021, 2022, 2023, 2024, 2025],
    datasets: [
      {
        pt: 'Água por camada de máscara',
        en: 'Water per mask layer',
        color: '#2b6cb0',
        data: [128.4, 119.9, 137.3, 176.4, 161.0, 153.3],
      },
    ],
    caption: {
      pt: 'Consumo de água da TSMC por camada de máscara, em litros por wafer equivalente de 12 polegadas, como a empresa publica. O indicador conta a água de torneira captada por todas as fábricas da empresa. Os valores de 2020 a 2024 vêm do relatório de sustentabilidade de 2024, e o de 2025, do relatório anual de 2025.',
      en: 'TSMC water use per mask layer, in litres per 12-inch equivalent wafer, as the company publishes it. The indicator counts the tap water drawn by all of the company\u2019s fabs. The 2020 to 2024 values come from the 2024 sustainability report, and the 2025 value from the 2025 annual report.',
    },
    sourceIds: ['tsmc-sr-2024-water', 'tsmc-ar-2025'],
    slug: 'tsmc-water-per-layer',
  },
}

export const chartIds = Object.keys(CHARTS)
