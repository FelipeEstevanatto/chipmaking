---
title: Preços e valor
description: A escada de preços do silício (de dólares por quilo no MG-Si à fração de valor de um chip pronto) e o degrau que a indústria não publica.
dataAsOf: 2026
---

# Preços e valor

Antes de comparar dois preços, confira a unidade e o que está à venda. O preço de um quilo de silício e o de um chip pronto incluem etapas diferentes. Use a [geografia dos fornecedores](/gargalos) para identificar quem participa de cada etapa.

1. [A escada](#a-escada)
2. [O degrau de commodity](#o-degrau-de-commodity)
3. [O degrau que não se publica](#o-degrau-que-nao-se-publica)
4. [Do quilo ao milímetro quadrado](#do-quilo-ao-milimetro-quadrado)

As seções seguem essa ordem.

## A escada

| Degrau | Unidade | Ordem de grandeza | Fonte |
| --- | --- | --- | --- |
| Silício metalúrgico (MG-Si) | US\$/kg | **poucos dólares**, conforme qualidade e granulometria | <Cite id="saimm" /> |
| Polissilício - fundo do ciclo | US\$/kg | **6,75** (junho de 2020, preço à vista) | <Cite id="bernreuter-pork-cycle" /> |
| Polissilício - pico do ciclo | US\$/kg | **39** (agosto de 2022) | <Cite id="bernreuter-pork-cycle" /> |
| Célula solar | US\$/Wp | **≈ 1** (2011) | <Cite id="saimm" /> |
| Módulo solar | US\$/Wp; CNY/W | **≈ 2** de silício cristalino (2011); **CNY 0,70/W** em 2025 | <Cite id="saimm" /> <Cite id="trendforce-2025" /> |
| Teste do circuito integrado | % da receita | **menos de 2 a 3%** | <Cite id="itrs-2015-test" /> |
| Montagem, teste e empacotamento | % do valor do chip pronto | **cerca de 10%** (SIA/BCG estima **6%**) | <Cite id="cset-packaging" /> |
| Projeto + fabricação de front-end | % do valor do chip pronto | **cerca de 45%** | <Cite id="cset-packaging" /> |

Para medir a variação do preço do polissilício, compare as duas linhas em dólares por quilo. Para comparar módulos, confira também a moeda, o ano e a potência de referência.

A maior parte do valor, porém, não está no material. Projeto e front-end somam cerca de 45% do valor de um chip pronto. A etapa de montagem e teste, tratada em [empacotamento](/empacotamento), fica perto de 10%. O próprio material semicondutor é uma fração menor ainda <Cite id="cset-packaging" />.

<ClientOnly>
  <DataChart chart="chip-value-split" />
</ClientOnly>

## O degrau de commodity

O polissilício é o degrau da cadeia em que o preço se comporta como commodity, e o único em que se observa o ciclo inteiro em números públicos. Foram 6,75 US\$/kg no fundo histórico de junho de 2020 e 39 US\$/kg em agosto de 2022, com a subida completa em cerca de dois anos <Cite id="bernreuter-pork-cycle" />.

Esse intervalo (quase 6× entre fundo e pico) é o que decidiu quem construiu planta nova e quem fechou. A dinâmica do *pork cycle* e a lista de empresas que saíram do mercado estão no capítulo de [polissilício](/polissilicio).

Do outro lado da cadeia, o preço do módulo desceu por um motivo diferente: escala e eficiência, com o custo caindo uma fração fixa a cada duplicação da produção acumulada <Cite id="fraunhofer-pv-report" />. A [curva de aprendizado](/celulas-solares#escala-eficiencia-e-custo) é a mesma: a célula, que se aproximava de 1 US\$/Wp em 2011, é hoje uma fração disso, e o módulo inteiro ficou em torno de CNY 0,70/W em 2025 <Cite id="saimm" /> <Cite id="trendforce-2025" />.

## O degrau que não se publica

Falta na tabela o degrau mais interessante para quem quer entender o custo real de um chip: o preço do wafer e, sobretudo, o preço do wafer processado num nó de ponta.

Ele não aparece aqui porque não é publicado de forma comparável. Contratos de fornecimento de wafer são negociados caso a caso e cobertos por confidencialidade. Os números que circulam em apresentações raramente têm fonte primária. É o mesmo problema que este site já registrou ao tratar da participação de mercado dos fabricantes de wafer em [estrutura e tipos](/estrutura-wafers#quem-fabrica-os-wafers), onde a cifra redonda de "60%" não sobreviveu aos dados.

A consequência prática é uma regra de leitura: quando um degrau é apresentado como um número fechado, pergunte de onde ele veio. Onde há índice público (como o preço de contrato de polissilício) a série é auditável; onde não há, o que existe é estimativa de consultoria.

## Do quilo ao milímetro quadrado

A unidade final da cadeia não é massa nem área: é o custo por porta lógica, ou por transistor. Ela decide se vale a pena encolher o transistor.

O capítulo de [evolução dos transistores](/transistores) mostra que o "número do nó" deixou de medir uma dimensão física: hoje é nome de geração <Cite id="ieee-node" />.

Compare o nome de cada nó com o comprimento da porta no gráfico. Para estimar o custo por transistor, ainda é preciso saber quanto custa processar o wafer, quantas pastilhas funcionam e quantos transistores há em cada uma.

<ClientOnly>
  <DataChart chart="node-name-vs-dimensions" />
</ClientOnly>

<SourceNote :ids="['saimm', 'bernreuter-pork-cycle', 'trendforce-2025', 'itrs-2015-test', 'cset-packaging', 'fraunhofer-pv-report', 'ieee-node']" />

<SeeAlso :links="[
  { text: 'Polissilício', href: '/polissilicio', note: 'o ciclo de preço e a ascensão chinesa' },
  { text: 'O mapa dos gargalos', href: '/gargalos', note: 'onde o valor está concentrado' },
  { text: 'Células e módulos solares', href: '/celulas-solares', note: 'os preços da célula e do módulo' },
  { text: 'Dados e números', href: '/dados', note: 'as séries em gráfico e em CSV' },
  { text: 'Referências', href: '/referencias', note: 'lista numerada' },
]" />
