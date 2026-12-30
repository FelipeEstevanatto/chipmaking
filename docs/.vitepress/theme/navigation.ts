import type { DefaultTheme } from 'vitepress'

import type { StageAccent, StageIconName } from './stage-visuals'

type Language = 'pt' | 'en'
type Label = Record<Language, string>
interface Section {
  icon: StageIconName
  accent: StageAccent
  route: 'materials' | 'chips' | 'solar' | 'panorama' | 'reference'
  title: Label
  chapters: { path: string; title: Label }[]
}

export const sections: Section[] = [
  {
    icon: 'book', accent: 'reference',
    route: 'materials',
    title: { pt: 'Visão geral', en: 'Overview' },
    chapters: [
      { path: '/', title: { pt: 'Início', en: 'Home' } },
      { path: '/introducao', title: { pt: 'Introdução', en: 'Introduction' } },
      { path: '/o-elemento-silicio', title: { pt: 'O elemento silício', en: 'The silicon element' } },
    ],
  },
  {
    icon: 'crystal', accent: 'raw',
    route: 'materials',
    title: { pt: '1. Matéria-prima', en: '1. Raw material' },
    chapters: [
      { path: '/mineracao-mg-si', title: { pt: 'Mineração e MG-Si', en: 'Mining & MG-Si' } },
    ],
  },
  {
    icon: 'column', accent: 'refine',
    route: 'materials',
    title: { pt: '2. Refino', en: '2. Refining' },
    chapters: [
      { path: '/polissilicio', title: { pt: 'Polissilício', en: 'Polysilicon' } },
    ],
  },
  {
    icon: 'wafer', accent: 'wafer',
    route: 'materials',
    title: { pt: '3. Wafer', en: '3. Wafer' },
    chapters: [
      { path: '/fabricacao-wafers', title: { pt: 'Fabricação de wafers', en: 'Wafer fabrication' } },
      { path: '/estrutura-wafers', title: { pt: 'Estrutura e tipos', en: 'Crystal structure' } },
    ],
  },
  {
    icon: 'mask', accent: 'fab',
    route: 'chips',
    title: { pt: '4. Na fab', en: '4. In the fab' },
    chapters: [
      { path: '/na-fab', title: { pt: 'Na fab: do wafer ao chip', en: 'In the fab: from wafer to chip' } },
      { path: '/fotolitografia', title: { pt: 'Fotolitografia', en: 'Photolithography' } },
      { path: '/insumos-fab', title: { pt: 'Os insumos da fab', en: 'Fab consumables' } },
    ],
  },
  {
    icon: 'transistor', accent: 'device',
    route: 'chips',
    title: { pt: '5. Dispositivos', en: '5. Devices' },
    chapters: [
      { path: '/transistores', title: { pt: 'Evolução dos transistores', en: 'Transistor evolution' } },
      { path: '/confiabilidade', title: { pt: 'Confiabilidade', en: 'Reliability' } },
    ],
  },
  {
    icon: 'package', accent: 'package',
    route: 'chips',
    title: { pt: '6. Depois da fab', en: '6. After the fab' },
    chapters: [
      { path: '/empacotamento', title: { pt: 'Empacotamento e teste', en: 'Packaging and test' } },
    ],
  },
  {
    icon: 'solar', accent: 'solar',
    route: 'solar',
    title: { pt: 'Fotovoltaica', en: 'Photovoltaics' },
    chapters: [
      { path: '/celulas-solares', title: { pt: 'Células e módulos solares', en: 'Solar cells and modules' } },
    ],
  },
  {
    icon: 'chart', accent: 'refine',
    route: 'panorama',
    title: { pt: 'Panorama', en: 'Panorama' },
    chapters: [
      { path: '/precos-e-valor', title: { pt: 'Preços e valor', en: 'Prices and value' } },
      { path: '/alem-do-silicio', title: { pt: 'Além do silício', en: 'Beyond silicon' } },
      { path: '/gargalos', title: { pt: 'O mapa dos gargalos', en: 'The chokepoint map' } },
      { path: '/dados', title: { pt: 'Dados e números', en: 'Data and numbers' } },
    ],
  },
  {
    icon: 'book', accent: 'reference',
    route: 'reference',
    title: { pt: 'Consulta', en: 'Reference' },
    chapters: [
      { path: '/linha-do-tempo', title: { pt: 'Linha do tempo', en: 'Timeline' } },
      { path: '/glossario', title: { pt: 'Glossário', en: 'Glossary' } },
      { path: '/historia-fotolitografia', title: { pt: 'História da fotolitografia', en: 'History of photolithography' } },
      { path: '/referencias', title: { pt: 'Referências', en: 'References' } },
    ],
  },
]

export function chaptersFor(route: Section['route']) {
  return sections
    .filter(section => section.route === route)
    .flatMap(section => section.chapters)
    .filter(chapter => chapter.path !== '/')
}

export function sidebar(lang: Language): DefaultTheme.SidebarItem[] {
  return sections.map(({ title, chapters }) => ({
    text: title[lang],
    items: chapters.map(({ path, title }) => ({
      text: title[lang],
      link: (lang === 'en' ? '/en' : '') + path,
    })),
  }))
}
