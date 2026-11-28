---
title: Dados e números
description: "As séries do site em gráfico e em arquivo: contagem de transistores, modelo de rendimento, classificação por frequência e o selo de atualidade de cada capítulo."
dataAsOf: 2026
---

# Dados e números

Este site tem uma regra que vem desde a primeira linha: um número sem fonte não entra no texto. As tabelas trazem o marcador `[n]` que aponta para a [lista de referências](/referencias), e cada página fecha com as fontes que usou.

Esta página é o outro lado dessa regra: reunir as séries que sustentam os capítulos em um lugar só, com o gráfico interativo e o arquivo de dados correspondente, para que qualquer leitor possa refazer a conta em vez de aceitar a conclusão.

## Transistores por chip

A curva mais citada da indústria é também a mais difícil de atribuir, porque nenhuma fonte primária tabula contagens de transistores atravessando cinco décadas e vários fabricantes. A série abaixo é uma compilação, e a tabela nomeia cada produto para que a origem de cada ponto seja rastreável; onde o fabricante publica a contagem, a linha cita o fabricante <Cite id="dados-transistor-count" />. A série alterna processadores e GPUs, e é por isso que um ponto de 2022 aparece acima de um de 2024.

<ClientOnly>
  <DataChart chart="transistor-count" />
</ClientOnly>

| Ano | Produto | Transistores | Nó de processo | Fonte |
| --- | --- | --- | --- | --- |
| 1971 | Intel 4004 | **2.300** | 10 µm | <Cite id="intel-4004" /> <Cite id="intel-chip-timeline" /> |
| 1978 | Intel 8086 | **29.000** | 3 µm | <Cite id="intel-chip-timeline" /> |
| 1985 | Intel 80386 | **275.000** | 1,5 µm | <Cite id="intel-chip-timeline" /> |
| 1993 | Intel Pentium | **3,1 milhões** | 0,8 µm | <Cite id="intel-chip-timeline" /> |
| 2000 | Pentium 4 | **42 milhões** | 180 nm | <Cite id="intel-chip-timeline" /> |
| 2006 | Core 2 Duo | **291 milhões** | 65 nm | <Cite id="intel-chip-timeline" /> |
| 2013 | Apple A7 | **1 bilhão** | 28 nm | <Cite id="dados-transistor-count" /> |
| 2018 | NVIDIA TU102 | **18,6 bilhões** | 12 nm | <Cite id="nvidia-ada-whitepaper" /> |
| 2020 | Apple M1 | **16 bilhões** | 5 nm | <Cite id="apple-m1" /> |
| 2022 | NVIDIA AD102 | **76,3 bilhões** | 4N (5 nm) | <Cite id="nvidia-ada-whitepaper" /> |
| 2024 | Apple M4 | **28 bilhões** | 3 nm | <Cite id="apple-m4" /> |
| 2025 | NVIDIA GB202 | **92,2 bilhões** | 4N (5 nm) | <Cite id="nvidia-blackwell-whitepaper" /> |

<DiagramFigure src="/assets/die-80386.jpg" alt="Fotografia do die de um Intel 80386 DX, com faixas regulares de células repetidas emolduradas por blocos irregulares de lógica e por uma borda de pads">
O die do Intel 80386, o chip de 1985 da tabela: 275.000 transistores <Cite id="intel-chip-timeline" />. As faixas de blocos densos e repetitivos são as matrizes de PLA e ROM, onde a mesma célula se repete em grade; entre elas ficam os blocos irregulares da lógica e dos caminhos de dados, e na borda a moldura de pads de contato. Pauli Rautakorpi, <a href="https://commons.wikimedia.org/wiki/File:Intel_80386_DX_die.JPG" target="_blank" rel="noopener noreferrer">Intel 80386 DX die</a> (CC BY 3.0, imagem reduzida), Wikimedia Commons.
</DiagramFigure>

A leitura da série muda com o botão acima. Em escala linear, os últimos pontos achatam todo o resto e a impressão de continuidade da lei de Moore desaparece. Em escala logarítmica, o que se vê é uma reta: crescimento exponencial com tempo de duplicação de poucos anos, e é essa regularidade que a indústria perseguiu por décadas.

A série desenhada acima termina em 2025, com a contagem que a NVIDIA publica para o GB202. O M6, anunciado em agosto de 2026 e estreando no Mac mini, é o primeiro chip da Apple em 2 nm, mas o comunicado descreve apenas “densidade maior de transistores num die menor” e não publica a contagem <Cite id="apple-m6" />. O M6 fica de fora da série, pela mesma regra que vale para o resto do site: um número sem fonte não entra no texto.

## Rendimento contra área

O segundo gráfico é o modelo de Poisson do rendimento, calculado a partir da equação apresentada no capítulo [Na fab](/na-fab), para cinco densidades de defeitos <Cite id="leachman-yield" />. É um modelo: as curvas saem da equação de Poisson.

<ClientOnly>
  <DataChart chart="yield-vs-area" />
</ClientOnly>

Dobrar a área de um die custa mais que o dobro por die bom: a D₀ = 0,1 defeito/cm², o rendimento cai de 90% para 82% quando a área dobra de 1 para 2 cm². É o motivo econômico pelo qual dies muito grandes são raros e pelo qual a indústria foi para [chiplets](/empacotamento#chiplets) em vez de continuar aumentando o monolito. O modelo de Poisson é conservador para áreas grandes, como o próprio capítulo registra, e a correção que a indústria usa é a distribuição binomial negativa <Cite id="murphy-1964" />.

## Classificação por frequência

O rendimento diz quantos dies sobrevivem; a classificação diz por quanto cada um é vendido. Uma casa de binning independente, a Silicon Lottery, media cada processador que revendia e publicava a distribuição de frequência máxima estável <Cite id="siliconlottery-stats" />. O gráfico compara dois modelos do mesmo die Coffee Lake: o 8086K é o lote escolhido a dedo pela Intel, com piso de 5,0 GHz, contra os 17 % do lote de 8700K que não chegam lá <Cite id="tomshardware-8086k" />.

<ClientOnly>
  <DataChart chart="binning-bins" />
</ClientOnly>

As fatias saem da diferença entre percentis consecutivos publicados, arredondados ao ponto percentual.

## As séries em arquivo

Cada gráfico do site existe também como arquivo de dados, gerado a partir da mesma definição que o desenha. Não existe planilha paralela para envelhecer sozinha:

- [Contagem de transistores](/data/transistor-count.csv)
- [Rendimento contra área](/data/yield-vs-area.csv)
- [Gap de banda × constante de rede](/data/band-gap.csv)
- [Concentração por etapa](/data/chokepoint-share.csv)
- [Eficiência fotovoltaica](/data/pv-efficiency.csv)
- [Água da TSMC por camada de máscara](/data/tsmc-water-per-layer.csv)
- [Curva da banheira](/data/bathtub.csv)
- [Classificação por frequência](/data/binning-bins.csv)
- [Crescimento do óxido térmico](/data/deal-grove-oxidation.csv)
- [Amostragem da metrologia](/data/metrology-sampling.csv)
- [Constantes dielétricas low-k](/data/low-k-dielectric.csv)
- [Divisão do valor de um chip](/data/chip-value-split.csv)
- [Participação no encapsulamento avançado](/data/advanced-packaging-share.csv)
- [Banda por pilha de HBM](/data/hbm-bandwidth.csv)
- [Eficiência do módulo por tecnologia de célula](/data/pv-cell-technologies.csv)
- [Nome do nó e dimensões medidas](/data/node-name-vs-dimensions.csv)
- [FIT e MTTF](/data/fit-to-mttf.csv)
- [Graus de temperatura da AEC-Q100](/data/aec-q100-grades.csv)
- [Demanda de polissilício por setor](/data/polysilicon-demand.csv)
- [Pontos de ebulição dos clorossilanos](/data/chlorosilane-boiling-points.csv)

O script `scripts/export-chart-data.ts` reescreve todos eles a partir de `docs/.vitepress/theme/charts/specs.ts`, então o gráfico e o CSV não podem divergir.

<SeeAlso title="Capítulos que explicam as séries" :links="[
  { text: 'Na fab', href: '/na-fab#rendimento', note: 'simulador de rendimento, crescimento do óxido, amostragem e dielétricos low-k' },
  { text: 'O elemento silício', href: '/o-elemento-silicio', note: 'gap de banda e constante de rede' },
  { text: 'Evolução dos transistores', href: '/transistores', note: 'contagens de transistores e dimensões dos nós' },
  { text: 'Gargalos', href: '/gargalos', note: 'concentração por etapa e participação no encapsulamento avançado' },
  { text: 'Células e módulos solares', href: '/celulas-solares', note: 'eficiência fotovoltaica e tecnologias de célula' },
  { text: 'Insumos da fab', href: '/insumos-fab', note: 'consumo de água da TSMC' },
  { text: 'Confiabilidade', href: '/confiabilidade', note: 'curva da banheira, FIT, MTTF e graus da AEC-Q100' },
  { text: 'Empacotamento e teste', href: '/empacotamento', note: 'classificação por frequência e banda de HBM' },
  { text: 'Preços e valor', href: '/precos-e-valor', note: 'divisão do valor de um chip' },
  { text: 'Polissilício', href: '/polissilicio', note: 'demanda por setor e pontos de ebulição dos clorossilanos' },
  { text: 'Referências', href: '/referencias', note: 'lista completa de fontes' },
]" />

## O selo de atualidade

Nem todo capítulo é igualmente recente, e até agora o leitor não tinha como saber. O capítulo de [células e módulos solares](/celulas-solares) usa, para a escala e o custo do setor, números de 2011, que o próprio texto admite estarem defasados, e o selo dele aponta o dado mais recente que o capítulo cita. Os números de 2011 ficam no texto, identificados como antigos. Já [estrutura e tipos](/estrutura-wafers) cita um levantamento de 2024 publicado em 2025.

Por isso cada capítulo declara, abaixo do título, o ano do dado mais recente que cita. É uma informação de leitura: diz a idade do dado. Um número de 2011 pode continuar sendo a melhor referência para o que ele descreve, mas o leitor tem o direito de saber que está lendo 2011.

<SourceNote :ids="['dados-transistor-count', 'intel-4004', 'apple-m1', 'apple-m4', 'apple-m6', 'nvidia-ada-whitepaper', 'nvidia-blackwell-whitepaper', 'leachman-yield', 'murphy-1964', 'siliconlottery-stats', 'tomshardware-8086k', 'intel-chip-timeline']" />
