---
title: Introdução
description: Do quartzo ao wafer, com dados do USGS sobre a produção de silício metálico e ferrossilício.
dataAsOf: 2025
---

# Introdução

O silício é o segundo elemento mais abundante na crosta terrestre <Cite id="pv-mfg-polysilicon" />. No quartzo, ele está ligado ao oxigênio. Para separar os dois, a indústria aquece quartzo (SiO₂) com carbono num forno de arco <Cite id="saimm" />.

O silício que sai do forno ainda contém impurezas que prejudicam o desempenho de células solares e transistores <Cite id="umg-si-paper" />. Nos próximos capítulos, acompanhe a purificação do silício, o crescimento do cristal e o corte em lâminas, os wafers.

<DiagramFigure src="/assets/silicon-wafer-300mm.jpg" alt="Wafer de silício de 300 mm com superfície espelhada">
Depois da purificação, do crescimento do cristal e do corte, o polimento deixa a superfície do wafer lisa a ponto de refletir a luz como um espelho. Peellden, <a href="https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg" target="_blank" rel="noopener noreferrer">12-inch silicon wafer</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, imagem reduzida), Wikimedia Commons.
</DiagramFigure>

Acompanhe primeiro a produção por país e depois compare as dimensões do wafer e do transistor.

1. [Produção estimada](#producao-estimada)
2. [Escala](#escala)

## Produção estimada {#producao-estimada}

O silício metálico que sai do forno pode seguir para a purificação. Já o ferrossilício é uma liga de ferro e silício usada na produção de aço. O Serviço Geológico dos Estados Unidos (USGS) informa quanto silício há em cada produto <Cite id="usgs-mcs-2026" />.

Em 2025, a China respondeu por quase 80 % da produção mundial estimada de silício contido no silício metálico e no ferrossilício <Cite id="usgs-mcs-2026" />.

Escolha o produto e leia uma coluna de cima para baixo para comparar os países no mesmo ano. A tabela indica milhares de toneladas de silício. No caso do ferrossilício, o ferro da liga fica fora da conta.

<UsgsProductionTable />

Na edição de 2023, o USGS somava o silício dos dois produtos na maioria das linhas. Para Butão, Índia, Malásia, Polônia e Ucrânia, a nota 9 indica que a estimativa incluía apenas o silício do ferrossilício <Cite id="usgs-mcs" />.

A edição de 2024 separou os produtos e forneceu os dados de 2022 <Cite id="usgs-mcs-2024" />. A coluna de 2023 vem da edição de 2025 <Cite id="usgs-mcs-2025" />. As colunas de 2024 e 2025 vêm da edição de 2026 <Cite id="usgs-mcs-2026" />.

Uma nova edição pode revisar a estimativa do ano anterior. Nas três edições usadas na tabela, o USGS marca a produção americana por produto com *W* (dado sigiloso) e a exclui do total mundial.

<SourceNote :ids="['usgs-mcs-2024', 'usgs-mcs-2025', 'usgs-mcs-2026']" />

### Gráfico interativo

<ClientOnly>
  <UsgsProductionChart />
</ClientOnly>

<SourceNote label="Dados do gráfico" :ids="['usgs-mcs-2024', 'usgs-mcs-2025', 'usgs-mcs-2026']" />

## Escala

Use a régua para comparar o diâmetro de um wafer com as dimensões de um transistor.

<ClientOnly>
  <ScaleExplorer />
</ClientOnly>

<SeeAlso :links="[
  { text: 'Mineração e MG-Si', href: '/mineracao-mg-si', note: 'primeiro passo industrial após o quartzo' },
  { text: 'Glossário', href: '/glossario', note: 'diferença entre MG-Si, polissilício e EG-Si' },
  { text: 'Referências', href: '/referencias', note: 'lista completa de fontes' },
]" />
