---
title: O elemento silício
description: "A ficha do elemento: massa atômica, densidades, gap de banda, isótopos e por que esses números reaparecem em todo o resto do site."
dataAsOf: 2026
---

# O elemento silício

Todos os capítulos deste site tratam do silício como matéria-prima: minério, forno, lingote, wafer, transistor. Esta página faz o caminho inverso e olha para o átomo: as constantes que a indústria não escolhe, apenas obedece.

Elas reaparecem em cada etapa da cadeia. O [forno de arco](/mineracao-mg-si) precisa vencer uma ligação forte; o [crescimento do cristal](/fabricacao-wafers) precisa de uma rede que se repete; a [célula solar](/celulas-solares) é limitada por um número que está nesta tabela desde o começo.

Esta página percorre, nesta ordem:

1. [A ficha do elemento](#a-ficha-do-elemento): as constantes que a indústria não escolhe.
2. [A rede que o silício forma](#a-rede-que-o-silicio-forma): como esses números se arranjam no espaço, e o que o silício faz com carbono, germânio, oxigênio e nitrogênio.
3. [O gap indireto](#o-gap-indireto-explica-mais-do-que-o-solar): por que ele limita a absorção de luz.
4. [Os três isótopos](#os-tres-isotopos): a mistura que a natureza entrega.
5. [Por que a indústria usa este elemento](#por-que-a-industria-usa-este-elemento): o que o silício tem, e o que ele não tem.

O resto da página segue essa ordem.

## A ficha do elemento

As constantes abaixo são as que a indústria não escolhe, e três delas decidem processos inteiros: a densidade, a condutividade térmica e o gap.

| Grandeza | Valor |
| --- | --- |
| Número atômico | **14** (grupo 14, período 3) |
| Massa atômica padrão | **28,084 a 28,086 u** |
| Ponto de fusão | **1414 °C** |
| Ponto de ebulição | **3265 °C** |
| Densidade do sólido (25 °C) | **2,329 g/cm³** |
| Densidade do fundido | **≈ 2,57 g/cm³** |
| Constante de rede (cúbica de diamante) | **5,431 Å** |
| Gap de banda (300 K) | **1,12 eV**, indireto |
| Constante dielétrica relativa | **11,7** |
| Mobilidade dos elétrons / buracos | **1400 / 450 cm²/V·s** |
| Condutividade térmica | **148 W/(m·K)** |
| Coeficiente de expansão térmica | **2,6 × 10⁻⁶ /K** |
| Concentração intrínseca de portadores (300 K) | **≈ 1 × 10¹⁰ cm⁻³** |

<Cite id="elem-ioffe" /> <Cite id="elem-sze" /> <Cite id="elem-ciaaw" />

## A rede que o silício forma

A ficha descreve um arranjo: cada silício se liga a quatro vizinhos e a rede repete esse tetraedro em todas as direções. O visualizador abaixo desenha esse arranjo, junto com as quatro ligações que a indústria constrói com ele: carbono, germânio, oxigênio e nitrogênio. Arraste para girar, use as setas do teclado para girar sem mouse e o controle de extensão para repetir mais células; o painel de ocupação, que no celular aparece abaixo do desenho, mostra quanto de uma célula unitária é matéria e quanto é vazio.

<ClientOnly>
  <CrystalViewer />
</ClientOnly>

Com carbono, forma o carbeto de silício dos dispositivos de potência; com germânio, a liga que estica o canal; com oxigênio, o quartzo que abre a cadeia; com nitrogênio, o nitreto que mascara e reveste.

::: info
A rede está em escala. Na estrutura principal os átomos são desenhados a 72% do raio covalente; na célula unitária, no tamanho real.
:::

O cristal continua em [Estrutura e tipos de wafer](/estrutura-wafers), onde essa mesma rede explica os índices de Miller e a anisotropia dos planos.

Três dos números da ficha têm consequência industrial.

A primeira é a densidade. O silício sólido é **menos denso que o próprio fundido**, 2,33 contra cerca de 2,57 g/cm³. Quase todo material encolhe ao solidificar; o silício expande. É por isso que o cristal cresce flutuando sobre o banho no [Czochralski](/fabricacao-wafers), e não afundando nele <Cite id="zulehner-2000" />.

A segunda é a condutividade térmica. 148 W/(m·K) está na faixa de um metal, e é uma das razões pelas quais o silício continua o substrato preferido mesmo quando outro material poderia fazer o trabalho elétrico: ele também tira o calor <Cite id="elem-ioffe" />.

A terceira é o gap.

## O gap indireto explica mais do que o solar

O silício tem gap de 1,12 eV, estreito o suficiente para conduzir quando se quer e largo o suficiente para não conduzir quando não se quer: a razão pela qual ele desbancou o [germânio](/estrutura-wafers), cujo gap é de 0,66 eV <Cite id="elem-sze" />.

O detalhe decisivo, porém, é que esse gap é **indireto**: o mínimo da banda de condução e o máximo da banda de valência não estão no mesmo ponto do espaço de momentos. Absorver ou emitir um fóton exige, então, a ajuda de uma vibração da rede, o que torna os dois processos muito menos prováveis <Cite id="elem-sze" />.

Daí saem duas consequências. A primeira é que 1 µm de arseneto de gálio absorve o que 100 µm de silício absorvem, o que explica a espessura da lâmina solar e a escolha de materiais de filme fino no capítulo de [células e módulos](/celulas-solares) <Cite id="elem-ioffe" /> <Cite id="elem-sze" />. A segunda é que o silício não emite luz com eficiência, o que obriga a fotônica de silício a buscar o laser em outro material, como se discute em [Além do silício](/alem-do-silicio) <Cite id="si-photonics-laser" />.

<ClientOnly>
  <DataChart chart="band-gap" />
</ClientOnly>

O gráfico acima mostra onde o silício cai entre os semicondutores: gap estreito e rede grande, vizinho do germânio.

## Os três isótopos

O silício natural é uma mistura de três isótopos estáveis, e a proporção entre eles é quase constante na Terra <Cite id="elem-ciaaw" />:

| Isótopo | Abundância |
| --- | --- |
| ²⁸Si | **92,19 % a 92,32 %** |
| ²⁹Si | **4,65 % a 4,70 %** |
| ³⁰Si | **3,04 % a 3,11 %** |

A variação é pequena, mas não nula, e é medida com precisão suficiente para virar ferramenta: a razão entre isótopos de silício num sedimento conta a história do clima em que ele se formou <Cite id="elem-ciaaw" />.

Para a indústria, a consequência prática é outra. O núcleo do ²⁹Si, cerca de 4,7% do silício natural, tem spin, e um spin no silício é um ruído magnético para quem tenta usar o próprio silício como qubit. O silício vira material quântico quando se purifica o isótopo, assunto de [Além do silício](/alem-do-silicio) <Cite id="wbg-si28-qubit" />.

## Por que a indústria usa este elemento

- Ele é o segundo elemento mais abundante da crosta terrestre, o que mantém o insumo barato <Cite id="saimm" />.
- Ele forma um óxido nativo estável, isolante e insolúvel em água, que serve de máscara e de dielétrico de porta, o que o germânio não faz <Cite id="ge-vs-si" />.
- E ele tem uma temperatura de fusão que a metalurgia comum alcança, 1414 °C, o que permite reduzi-lo em fornos elétricos antes de qualquer química fina <Cite id="saimm" />.

Nenhuma dessas propriedades é a melhor possível isoladamente. É a combinação delas, mais a cadeia industrial construída em volta, que sustenta a posição do silício: a mesma conclusão a que chega o capítulo de [células e módulos solares](/celulas-solares). O argumento completo, com o germânio como contraponto, está em [Estrutura e tipos de wafer](/estrutura-wafers#por-que-silicio-e-nao-germanio).

<SourceNote :ids="['elem-ioffe', 'elem-sze', 'elem-ciaaw', 'zulehner-2000', 'saimm', 'ge-vs-si', 'wbg-si28-qubit', 'wbg-ioffe-sic', 'intel-strain', 'struct-quartz-levien', 'struct-si3n4-kohatsu']" />

<SeeAlso :links="[
  { text: 'Estrutura e tipos de wafer', href: '/estrutura-wafers', note: 'a rede cúbica de diamante e a dopagem' },
  { text: 'Além do silício', href: '/alem-do-silicio', note: 'SiC, GaN e as outras funções do silício' },
  { text: 'Células e módulos solares', href: '/celulas-solares', note: 'por que o gap indireto encarece a absorção' },
  { text: 'Introdução', href: '/introducao', note: 'o mercado e as duas purezas' },
  { text: 'Referências', href: '/referencias', note: 'lista numerada' },
]" />
