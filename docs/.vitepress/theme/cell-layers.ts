/** The layers of the finished silicon solar cell, as data for the stack explorer.
 *
 * The order is the order light meets them, from the front contact down to the rear contact. The
 * heights are relative, not physical: the emitter is about 0.5 µm and the base about 200 µm, and the
 * drawing says so rather than pretending to be to scale.
 */

export interface CellLayer {
  id: string
  labelPt: string
  labelEn: string
  rolePt: string
  roleEn: string
  stepPt: string
  stepEn: string
  color: string
  height: number
}

export const CELL_LAYERS: CellLayer[] = [
  {
    id: 'finger',
    labelPt: 'Contato frontal (prata)',
    labelEn: 'Front contact (silver)',
    rolePt:
      'Prata serigrafada em dedos finos. Recolhe a corrente e faz sombra: cada milímetro de largura é um milímetro que não recebe luz.',
    roleEn:
      'Silver screen-printed into thin fingers. It collects the current and casts a shadow: every millimetre of width is a millimetre that receives no light.',
    stepPt: 'Metalização',
    stepEn: 'Metallisation',
    color: '#e2e8f0',
    height: 8,
  },
  {
    id: 'arc',
    labelPt: 'Antirrefletor (SiNx)',
    labelEn: 'Anti-reflection coating (SiNx)',
    rolePt:
      'Nitreto de silício depositado por PECVD. Reduz a reflexão e, de quebra, passiva a superfície, cortando a recombinação.',
    roleEn:
      'Silicon nitride deposited by PECVD. It cuts reflection and, as a bonus, passivates the surface, reducing recombination.',
    stepPt: 'Camada antirrefletora',
    stepEn: 'Anti-reflection coating',
    color: '#b794f4',
    height: 6,
  },
  {
    id: 'emitter',
    labelPt: 'Emissor n+',
    labelEn: 'n+ emitter',
    rolePt:
      'Fósforo difundido no wafer tipo p; forma a junção. Rasa para captar o azul, mas mais resistiva quanto mais fina.',
    roleEn:
      'Phosphorus diffused into the p-type wafer; it forms the junction. Shallow to catch blue light, but more resistive the thinner it gets.',
    stepPt: 'Difusão do emissor',
    stepEn: 'Emitter diffusion',
    color: '#b9d9f5',
    height: 10,
  },
  {
    id: 'base',
    labelPt: 'Base p',
    labelEn: 'p-type base',
    rolePt:
      'A base é o wafer de silício cristalino. Ela ocupa a maior parte da espessura e absorve luz para gerar pares de elétrons e lacunas.',
    roleEn:
      'The crystalline silicon wafer forms most of the cell thickness. It absorbs light and generates electron–hole pairs.',
    stepPt: 'Wafer de partida',
    stepEn: 'Starting wafer',
    color: '#cfd8e3',
    height: 34,
  },
  {
    id: 'bsf',
    labelPt: 'Campo retroativo p+',
    labelEn: 'p+ back surface field',
    rolePt:
      'Região p+ junto ao contato traseiro. Repele elétrons e reduz a recombinação na face de trás; forma-se na queima dos contatos.',
    roleEn:
      'A p+ region next to the rear contact. It repels electrons and reduces recombination at the back; it forms during contact firing.',
    stepPt: 'Queima dos contatos',
    stepEn: 'Contact firing',
    color: '#8a94a6',
    height: 6,
  },
  {
    id: 'rear',
    labelPt: 'Contato traseiro (alumínio)',
    labelEn: 'Rear contact (aluminium)',
    rolePt:
      'Alumínio de área total. Recolhe a corrente e devolve para dentro da célula a luz que atravessou o silício sem ser absorvida.',
    roleEn:
      'Full-area aluminium. It collects the current and sends back into the cell the light that crossed the silicon without being absorbed.',
    stepPt: 'Metalização e queima',
    stepEn: 'Metallisation and firing',
    color: '#e2e8f0',
    height: 8,
  },
]
