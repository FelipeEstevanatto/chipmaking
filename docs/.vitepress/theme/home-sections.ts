/**
 * The section cards of the home page, rendered by `HomeSections.vue`. One list in one module, so
 * the two locales and any future card cannot drift.
 *
 * The first six cards are the production stages and carry the sidebar's numbers; the last two are
 * the reference pages, which are neither a stage nor a product and share the neutral accent.
 */

import type { StageAccent, StageIconName } from './stage-visuals'

export interface HomeSection {
  /** Locale-independent key. */
  id: string
  title: { pt: string; en: string }
  details: { pt: string; en: string }
  /** Portuguese content path; English is derived by prefixing `/en`. */
  path: string
  icon: StageIconName
  accent: StageAccent
  /** The sidebar's stage number; the reference cards carry none. */
  stage?: number
}

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: 'materia-prima',
    title: { pt: 'Matéria-prima', en: 'Raw material' },
    details: {
      pt: 'Como o forno transforma quartzo em silício metalúrgico.',
      en: 'How a furnace turns quartz into metallurgical silicon.',
    },
    path: '/mineracao-mg-si',
    icon: 'crystal',
    accent: 'raw',
    stage: 1,
  },
  {
    id: 'refino',
    title: { pt: 'Refino', en: 'Refining' },
    details: {
      pt: 'Como separar as impurezas do silício e obter polissilício.',
      en: 'How producers remove impurities to make polysilicon.',
    },
    path: '/polissilicio',
    icon: 'column',
    accent: 'refine',
    stage: 2,
  },
  {
    id: 'wafer',
    title: { pt: 'Wafer', en: 'Wafer' },
    details: {
      pt: 'Do crescimento do cristal ao corte e polimento das lâminas.',
      en: 'How a single crystal is grown, sliced and polished into wafers.',
    },
    path: '/fabricacao-wafers',
    icon: 'wafer',
    accent: 'wafer',
    stage: 3,
  },
  {
    id: 'na-fab',
    title: { pt: 'Na fab', en: 'In the fab' },
    details: {
      pt: 'Como a fábrica deposita, desenha e remove camadas no wafer.',
      en: 'How the fab deposits, patterns and removes layers on a wafer.',
    },
    path: '/na-fab',
    icon: 'mask',
    accent: 'fab',
    stage: 4,
  },
  {
    id: 'dispositivos',
    title: { pt: 'Dispositivos', en: 'Devices' },
    details: {
      pt: 'Como a forma da porta muda o controle da corrente no transistor.',
      en: 'How the shape of the gate affects current flow in a transistor.',
    },
    path: '/transistores',
    icon: 'transistor',
    accent: 'device',
    stage: 5,
  },
  {
    id: 'empacotamento',
    title: { pt: 'Empacotamento e teste', en: 'Packaging and test' },
    details: {
      pt: 'Como separar os chips, ligar os contatos e testar o conjunto.',
      en: 'How chips are cut apart, connected and tested.',
    },
    path: '/empacotamento',
    icon: 'package',
    accent: 'package',
    stage: 6,
  },
  {
    id: 'glossario',
    title: { pt: 'Glossário', en: 'Glossary' },
    details: {
      pt: 'Termos e siglas com links para os capítulos que os explicam.',
      en: 'Terms and abbreviations with links to the chapters that explain them.',
    },
    path: '/glossario',
    icon: 'book',
    accent: 'reference',
  },
  {
    id: 'panorama',
    title: { pt: 'O mapa dos gargalos', en: 'The chokepoint map' },
    details: {
      pt: 'Onde se concentram os fornecedores de materiais e equipamentos.',
      en: 'Where materials and equipment suppliers are concentrated.',
    },
    path: '/gargalos',
    icon: 'chart',
    accent: 'reference',
  },
]
