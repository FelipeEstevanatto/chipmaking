# Content architecture and interactive review

This is a fresh read of the site as a whole: 19 chapters plus the home page, both locales, 58 SVGs, a dozen interactive components and 292 citations. It asks two questions:

1. Does the separation of content make sense?
2. Where would an interactive explain the subject better than the current prose, table or drawing?

It does not re-audit facts, prose style or citations. Those have their own reports and gates.

## Status after the first implementation

The first and second waves are implemented: `KerfCalculator`, `WaferEdgeDecoder`, `ChipletYieldCalculator`, `ArrheniusCalculator`, `MillerPlaneExplorer` and `CellStackExplorer`. `CrystalViewer` now lives only in `o-elemento-silicio`, and `YieldExplorer` only in `na-fab`; `dados` links to the explorer instead of embedding a second copy. `DocMeta` counts the interactive classes as figures. The summary link, the learning-rate link and the current-process/history boundary sentence are in.

The CSV index in `dados` links to the chapters that explain the series. The sidebar grouping, the scope of the home trail and the other SeeAlso gaps in 3.4 remain open.

## Findings before implementation

The top-level separation is sound. The chain order is real, the process-versus-properties split works, and the lithography chapter is a clean hub-and-spoke around the fab loop. The site is not a pile of related articles; it has an argument about how the chain works, and the chapter order follows it.

The problems are local and identifiable:

- **Two interactives live in two places.** `CrystalViewer` appears in `o-elemento-silicio` and `estrutura-wafers`; `YieldExplorer` appears in `na-fab` and `dados`.
- **Two explanations are told twice.** The "why silicon, not germanium" argument is a full section in `estrutura-wafers` and a three-bullet summary in `o-elemento-silicio`. The solar learning rate appears in `celulas-solares` and again in `precos-e-valor`.
- **The sidebar mixes four different layers.** It puts a branch after the last chain stage, a history chapter inside a process stage, and a data reference page inside the economic panorama.
- **The data hub does not route back.** `dados` plots series from several chapters, but its SeeAlso links go only to `na-fab` and `precos-e-valor`.
- **Interactive coverage is uneven.** The longest chapter (`empacotamento`, 4,889 words) and the solar chapter (2,334 words) have no bespoke interactive, while shorter chapters have several.

The rest of this report gives the evidence and a sequence of fixes.

## 1. The current chapter map

The site has four kinds of page, even though the sidebar groups them by production stage:

| Layer | Pages | Role |
| --- | --- | --- |
| Chain | `mineracao-mg-si`, `polissilicio`, `fabricacao-wafers`, `na-fab`, `transistores`, `empacotamento` | The production sequence, stages 1 to 6. |
| Branches | `celulas-solares`, `alem-do-silicio` | The same wafer or material going somewhere else. |
| Context | `introducao`, `o-elemento-silicio`, `estrutura-wafers`, `fotolitografia`, `historia-fotolitografia`, `insumos-fab`, `linha-do-tempo` | Background, properties, one deep module, history and inputs. |
| Reference | `precos-e-valor`, `gargalos`, `dados`, `glossario`, `referencias` | Economics, geography, data, definitions and sources. |

The chain itself is coherent. `fabricacao-wafers` is the process, `estrutura-wafers` is the object, `na-fab` is the loop, `fotolitografia` is one module expanded, `transistores` is what the loop builds, and `empacotamento` is what happens after the loop. That is a good separation: each chapter answers a different question about the same wafer.

## 2. What the separation gets right

- **A real spine.** Most chapters open with an ordered list of what they explain, and the H2s follow it. PT and EN have the same H2 count in every pair, so the mirror is structural, not just linguistic.
- **Process versus properties.** `fabricacao-wafers` explains how the wafer is made; `estrutura-wafers` explains what the wafer is and how to read it. The two do not compete for the same question.
- **Hub and spoke for lithography.** `na-fab` says the loop has seven modules and that lithography has its own chapter. `fotolitografia` then goes deep on one module. `historia-fotolitografia` explains why the industry ended up with that module, and `insumos-fab` covers its materials. This is the clearest example of intentional separation on the site.
- **The solar branch is marked as a branch.** `celulas-solares` opens by saying the wafer has two industrial destinations, and the home chain draws the fork. The chapter does not pretend to be stage 7.
- **Reference material stays at the end.** Prices, chokepoints and data are after the narrative, not in front of it. The reading aids (`DocMeta`, `ReadingProgress`) tell the reader how long a chapter is and how fresh its data is.
- **The timeline is a rail, not a third narrative.** `linha-do-tempo` and the lithography chronology read from `milestones.ts` and `transistor-eras.ts`, the same modules the chapters use. The repetition is data, and the data cannot drift. That is the right way to repeat something.
- **Cross-links exist where duplication is legitimate.** CMP appears in `fabricacao-wafers`, `na-fab` and `insumos-fab`, but each section links to the others and each answers a different question: wafer stock removal, copper damascene, and slurry chemistry. Burn-in appears in `empacotamento` and `confiabilidade`, with links in both directions. That is the right pattern.

**Three splits worth keeping.** `empacotamento` is long, but its sequence from wafer test to final test is the argument; splitting it would break the line. `fabricacao-wafers` and `estrutura-wafers` answer different questions (process versus object) and should stay separate. `precos-e-valor` and `gargalos` are different lenses on the same chain (money versus geography), and both are short enough to stand alone.

## 3. Where the separation blurs

### 3.1 Two interactives have two homes

The most concrete defect is duplicated interactive content.

| Component | Pages | What happens |
| --- | --- | --- |
| `CrystalViewer` | `o-elemento-silicio` (line 50), `estrutura-wafers` (line 25) | The same WebGL viewer, same default silicon structure, in two chapters. The element chapter frames it as the lattice and the bonds with C, Ge, O and N; the structure chapter frames it as the crystal cell. The prose differs, the component does not. |
| `YieldExplorer` | `na-fab` (line 275), `dados` (line 57) | The same area/defect-density/clustering explorer, in the chapter that derives the yield equation and in the data hub that plots it. `na-fab` explains the area and clustering controls and points to the data page for the Poisson curve; `dados` then embeds the same explorer and explains the same controls. The reader gets two copies and the site maintains two sets of prose around one component. |

This is not a style problem. It is a separation problem: the reader cannot tell which page owns the interactive, and the site maintains two copies of the same prose around it.

**Recommendation.** Choose one home per interactive.

- `CrystalViewer`: keep it in `o-elemento-silicio`, which is where the lattice is first explained and where the five structures (Si, SiC, SiGe, SiO2, Si3N4) are used. In `estrutura-wafers`, replace the duplicate with a **Miller plane explorer** (see 5.5) or, if that is not built, a static unit-cell figure plus a link to the element chapter.
- `YieldExplorer`: keep it in `na-fab`, where the equation is derived. In `dados`, keep the `yield-vs-area` chart and the CSV, and add a link to the interactive in `na-fab`. The data page is the reference layer; the narrative chapter owns the explanation.

### 3.2 Two explanations are told twice

**Why silicon, not germanium.** `estrutura-wafers` has a 229-word section with the full argument: band gap, native oxide, abundance, and the SiGe return. `o-elemento-silicio` has a 179-word section with three bullets that say the same three things. Both cite `ge-vs-si`.

The summary is useful, but it should announce itself as a summary. Add one sentence and a link: "O argumento completo, com o germânio como contraponto, está em [Estrutura e tipos de wafer](/estrutura-wafers#por-que-silicio-e-nao-germanio)." Keep the three bullets as a recap, remove the duplicate detail if it grows, and let the structure chapter own the full case.

**The solar learning rate.** `celulas-solares` states the 26.7% learning rate in "Escala, eficiência e custo". `precos-e-valor` restates the same curve in "Do quilo ao milímetro quadrado" ("A curva de aprendizado é a mesma"). The price chapter should link to the solar section instead of repeating the number, or state it as a cross-reference: "a taxa de aprendizado do capítulo solar". This is a small duplication, but it shows the rule: the first chapter that needs a number explains it; later chapters link.

**Current process and history.** `fotolitografia` explains how the current machine works, but it also carries historical material on immersion and the 157 nm detour. `historia-fotolitografia` covers the same decisions in more detail. The boundary is mostly clear (how it works versus why it was chosen), but the reader has no signpost. Add one sentence at the top of each: the process chapter is the machine of today, the history chapter is the decision that led to it.

**The good examples.** CMP and burn-in are already split correctly. Do not merge them. The three CMP sections are short, each answers a different question, and each links to the others. That is the model for the two cases above.

### 3.3 The sidebar mixes layers

The sidebar currently reads:

```
Overview: Home, Introduction, Element, Timeline, Glossary
1. Raw material: Mining
2. Refining: Polysilicon
3. Wafer: Fabrication, Structure
4. In the fab: Na fab, Lithography, History, Consumables
5. Devices: Transistors, Reliability
6. After the fab: Packaging
Photovoltaics: Solar cells
Panorama: Prices, Beyond silicon, Chokepoints, Data
Sources: References
```

That order has four problems:

- **The photovoltaic branch looks like stage 7.** It comes after stage 6, with no branch marker. The home chain draws a fork; the sidebar does not.
- **History sits inside a process stage.** `historia-fotolitografia` is a chronology, not a process step. It interrupts the reader who is following the fab loop.
- **Consumables sit after history.** `insumos-fab` is a materials reference; it is useful next to the lithography chapter, but its current position after the history makes the group read as a sequence.
- **Panorama mixes three kinds of page.** `precos-e-valor` and `gargalos` are economic geography; `alem-do-silicio` is a materials branch; `dados` is a data reference. They do not belong in one group.

**Recommendation.** Make the four layers explicit in the sidebar, without changing the chapter order:

```
Cadeia (1-6)
Ramais: Fotovoltaica, Além do silício
Contexto: O elemento, Linha do tempo, História da fotolitografia, Insumos da fab
Panorama: Preços e valor, O mapa dos gargalos
Fontes e dados: Dados e números, Glossário, Referências
```

This is an information architecture change, not a content rewrite. It would make the sidebar say what the home page already says. If a smaller change is preferred, at minimum rename "Fotovoltaica" to "Ramal fotovoltaico" and move `historia-fotolitografia` after `insumos-fab` or into a "Contexto" subgroup.

### 3.4 The data hub does not route back

`dados` is the reference layer for the series: transistor counts, yield, binning, PV efficiency, FIT, HBM bandwidth and the rest. It plots them and offers the CSV. But its SeeAlso only points to `na-fab` and `precos-e-valor`, and the CSV list is a bare list of files. A reader who arrives at `dados` from search cannot tell which chapter explains each series.

**Recommendation.** Add a "series to chapter" table or a sentence per group:

| Series | Chapter that explains it |
| --- | --- |
| Transistor count | `transistores` |
| Yield against area | `na-fab` |
| Binning by frequency | `empacotamento` |
| PV efficiency and cell technologies | `celulas-solares` |
| Bathtub curve, FIT and MTTF | `confiabilidade` |
| HBM bandwidth | `empacotamento` |
| Advanced packaging share and chokepoint share | `gargalos` |
| TSMC water per mask layer | `insumos-fab` |
| Node name versus dimensions | `transistores` |
| Polysilicon demand and chlorosilane boiling points | `polissilicio` |

A compact table before the CSV list, or a `SeeAlso` with the four main chapters, would close the gap. The data page should be a hub, not a cul-de-sac.

Smaller navigation gaps follow the same pattern:

- `transistores` discusses reliability in several generations, but its SeeAlso does not include `confiabilidade`.
- `celulas-solares` uses wafer properties and module prices, but its SeeAlso does not include `estrutura-wafers` or `precos-e-valor`.
- `na-fab` introduces the loop, but it does not point to `insumos-fab` at the top; only the CMP section links there.
- `gargalos` includes polysilicon in the map, but its SeeAlso does not include `polissilicio`.

### 3.5 The home reading trail stops at packaging

The home page's "Trilha de leitura" lists 11 chapters and ends at `empacotamento`. It never says what it leaves out: the solar branch, `alem-do-silicio`, `precos-e-valor`, `gargalos`, `dados`, `historia-fotolitografia`, `insumos-fab`, `linha-do-tempo` and the glossary.

**Recommendation.** Add one sentence after the list: "Esta é a trilha essencial; os ramais (fotovoltaica, além do silício), o contexto (história, insumos, linha do tempo) e as fontes (preços, gargalos, dados) ficam no menu lateral." That is enough. The reader now knows the trail is a choice, not the whole site.

### 3.6 The reading aid undercounts interactive content

`DocMeta` counts only `.diagram-figure`. A chapter with three diagrams and two interactives reports three figures. That makes the interactive work invisible in the reading aid and makes `empacotamento` look less visual than it is.

**Recommendation.** Either extend the selector to the interactive root classes (`.data-chart`, `.crystal-viewer`, `.yield-explorer`, `.fab-process`, `.oxidation-explorer`, `.rayleigh-calc`, `.ingot-explorer`, `.poly-energy`, `.chokepoint-map`, `.transistor-timeline`, `.milestone-rail`, `.scale-explorer`, `.furnace-chemistry`, `.usgs-production-chart`) or rename the label from "figures" to "diagrams". Counting them is more honest. This is a small code change with a visible payoff.

### 3.7 Sections with no visual

Not every section needs a visual. A table, a chronology rail or a short argument can carry a section on its own. But some sections explain a process or a quantitative trade-off and have neither a figure nor an interactive. The strongest gaps:

| Chapter | Section | Words | Current visual | Why it matters |
| --- | --- | --- | --- | --- |
| `fabricacao-wafers` | Corte em fatias | 392 | KerfCalculator (added) | The only spine section that had no visual; kerf and wafers per ingot are a geometric trade-off. |
| `celulas-solares` | Da célula ao módulo | 100 | none | The step from cell to module is a physical assembly the reader cannot see. |
| `celulas-solares` | O silício não é o material ideal | 165 | none | The loss mechanisms are quantitative and would benefit from a chart. |
| `celulas-solares` | Escala, eficiência e custo | 139 | none | The learning rate is a curve, not a sentence. |
| `estrutura-wafers` | Como ler um wafer | 109 | none | The four axes are a reading protocol; a diagram or decoder would help. |
| `estrutura-wafers` | Por que silício, não germânio | 229 | none | The comparison is a three-property argument; a small comparison panel would fix it. |
| `empacotamento` | Quanto vale o empacotamento | 341 | none | The value split is a chart, and the chapter already has the numbers. |
| `precos-e-valor` | four sections | 582 | one chart | A price chapter with one chart; the polysilicon cycle and the learning curve are the obvious missing pictures. |
| `historia-fotolitografia` | A decisão do século / Por que os concorrentes perderam | 503 | none | A candidate-elimination diagram would show the funnel better than prose. |
| `gargalos` | O dinheiro da política / O controle de exportação / Por que a concentração não é acidente | 400 | none | The policy and concentration arguments are comparative; a chart or map would help. |

The ranking is deliberate: the first row is a clear hole, the next rows are visual arguments, and the last rows are text-led sections that can stay text-led if the budget is tight.

## 4. Interactive inventory

The site already has a strong interactive layer. The components are not decoration; most of them carry a model that the prose would otherwise have to assert.

| Component | Where | What it teaches | Status |
| --- | --- | --- | --- |
| `CrystalViewer` | `o-elemento-silicio` | Unit cell, bonds, packing fraction, five structures | One home |
| `YieldExplorer` | `na-fab` | Poisson versus clustered yield, die area, defect density | One home; `dados` links |
| `KerfCalculator` | `fabricacao-wafers` | Wafers per ingot versus kerf and thickness | New |
| `WaferEdgeDecoder` | `estrutura-wafers` | Flat and notch lookup by diameter, type and orientation | New |
| `ChipletYieldCalculator` | `empacotamento` | Monolithic versus chiplet yield and silicon per good product | New |
| `ArrheniusCalculator` | `confiabilidade` | Test time versus temperature and activation energy | New |
| `MillerPlaneExplorer` | `estrutura-wafers` | (100), (110) and (111) planes and their spacing | New |
| `CellStackExplorer` | `celulas-solares` | Layer roles and the step that creates each one | New |
| `FabProcess` | `na-fab` | The seven-module loop and where each step sits | Good |
| `OxidationExplorer` | `na-fab` | Deal-Grove growth versus time, temperature and ambient | Good |
| `RayleighCalculator` | `fotolitografia` | Resolution versus wavelength, NA and k1 | Good |
| `IngotDopingExplorer` | `fabricacao-wafers` | Dopant segregation along the ingot | Good |
| `PolyEnergyCalculator` | `polissilicio` | Energy per kilogram across routes | Good |
| `ChokepointMap` | `gargalos` | Concentration by stage | Good |
| `FurnaceChemistry` | `mineracao-mg-si` | The carbothermal reactions as a sequence | Good |
| `ScaleExplorer` | `introducao` | The size range from wafer to transistor | Good |
| `UsgsProductionChart` / table | `introducao` | Silicon metal and ferrosilicon production | Good |
| `TransistorTimeline` / `MilestoneRail` / `TransistorFacts` | `linha-do-tempo`, `historia-fotolitografia`, `transistores` | The chronology and the generation sequence | Good |
| `DataChart` | Many pages | The series behind the arguments | Good |
| `HomeSections` / `ChainFlow` | Home | The chain and the fork | Good |

The gaps are not evenly distributed:

- **Rich:** `na-fab` (three bespoke interactives plus charts), `introducao` (scale, USGS), `linha-do-tempo` (two timelines), `dados` (charts, with a link to the yield explorer), `fabricacao-wafers`, `fotolitografia`, `mineracao-mg-si`, `polissilicio`, `gargalos`, `estrutura-wafers`, `empacotamento`, `confiabilidade`, `celulas-solares`.
- **None:** `precos-e-valor`, `insumos-fab`, `alem-do-silicio`.

The first wave closed the strongest cases: `empacotamento` and `celulas-solares` now have a bespoke interactive, and `confiabilidade` has the Arrhenius calculator. The remaining candidates are `precos-e-valor` (the price cycle and the learning curve) and `insumos-fab` (a supply-dependency view); both can stay as charts unless the section grows.

## 5. Where an interactive would earn its place

The criterion is not "could this be interactive?" It is "does a parameter change the outcome in a way the reader needs to feel?" An interactive is justified when:

- there are one to three inputs with clear units and ranges;
- the output is a number, a curve or a drawing that changes immediately;
- the model is simple enough to state in one sentence and is backed by a cited source;
- the interaction teaches a trade-off, not a taxonomy;
- it works with a keyboard, without a pointer, with reduced motion, and without WebGL when possible.

Under that test, these are the strongest candidates, in order.

### 5.1 Kerf and wafers-per-ingot calculator

**Where:** `fabricacao-wafers`, "Corte em fatias" (392 words, no visual).

**Inputs:** ingot length, wafer thickness, kerf (wire diameter plus damage), wafer diameter.

**Output:** wafers per ingot, silicon lost to kerf, and a stacked bar of usable wafer versus kerf versus top/bottom loss.

**Why it earns its place:** the section explains why wire sawing matters and why kerf is an economic variable, but the reader cannot see how a 40 µm kerf compares with a 100 µm wafer. The trade-off is geometric and immediate. It fills the only spine section with no visual.

**Model and source:** simple geometry, with the wafer thickness from SEMI M1 and the kerf values already cited in the chapter. No new source is needed beyond the existing table.

**Effort:** small. A range input and a stacked bar, following the `RayleighCalculator` pattern.

### 5.2 Wafer edge decoder

**Where:** `estrutura-wafers`, "Como identificar um wafer pela borda" (792 words, one static SVG).

**Inputs:** diameter, doping type, orientation.

**Output:** the flat/notch pattern and the reading (which flat is the primary, which is the secondary, what the notch means).

**Why it earns its place:** the section is a lookup table disguised as prose. The reader has to hold diameter, type and orientation in their head to decode the edge. A selector turns the table into a tool. The data already exists in the chapter and in `scripts/gen-wafer-identification-svg.py`.

**Model and source:** SEMI M1, already cited. The component would render the same geometry as the SVG, not a new claim.

**Effort:** small to medium. A selector plus an SVG or canvas drawing, following `ChokepointMap`'s tab pattern.

### 5.3 Chiplet yield calculator

**Where:** `empacotamento`, "Chiplets" (326 words, one static `chiplet-yield.svg`).

**Inputs:** die area, defect density, number of chiplets.

**Output:** monolithic yield, per-chiplet yield, compound yield of the chiplet assembly, and the area overhead of the interposer.

**Why it earns its place:** the chapter already has the static curve that shows one scenario (800 mm² at about 45%, 200 mm² at about 82%). The reader can see the idea but cannot test it. A calculator lets them move the defect density and the chiplet count and see why the trade-off flips. It also connects `empacotamento` to `na-fab`'s yield model.

**Model and source:** `yield-model.ts` already implements Poisson and negative binomial yield. The chapter cites the yield model. No new model is needed.

**Effort:** medium. A slider for area, density and chiplet count, plus a small bar chart. Reuses the existing model.

### 5.4 Arrhenius acceleration calculator

**Where:** `confiabilidade`, "Quantificar a falha", subsection "Teste acelerado" (310 words, one chart).

**Inputs:** activation energy, use temperature, test temperature.

**Output:** acceleration factor and equivalent test time at the use temperature.

**Why it earns its place:** the section gives the equation and a worked example (Ea = 0.7 eV, 1,393 h) but the reader cannot feel how strongly temperature changes the test time. A calculator makes the exponential tangible and shows why reliability tests are run hot.

**Model and source:** the Arrhenius equation and the AEC-Q100 constants already in the chapter. The source is `rel-aec-q100`.

**Effort:** small. A three-input calculator with a result line and a small curve, following `RayleighCalculator`.

### 5.5 Miller plane explorer

**Where:** `estrutura-wafers`, "Estrutura do silício puro" or "Índices de Miller".

**Inputs:** plane family (100, 110, 111).

**Output:** the plane cutting the unit cell, the atom density on that plane, and a note on why the plane is anisotropic.

**Why it earns its place:** it would replace the duplicated `CrystalViewer` with a distinct interactive that belongs to this chapter. The chapter's spine item is the diamond lattice and the Miller indices; a plane explorer is the natural tool for that item. It also explains why anisotropic etching in `fabricacao-wafers` depends on orientation.

**Model and source:** the lattice geometry already in `crystal/geometry.ts` and the Miller-index section. No new claim; the atom count per plane is derived from the cell.

**Effort:** medium to high. A 2D projection of the cell with the plane highlighted is enough; a full 3D renderer is not required.

### 5.6 Cell stack explorer

**Where:** `celulas-solares`, "As sete etapas da célula" (1,116 words, one cross-section).

**Inputs:** click or hover a layer in `solar-cell.svg`.

**Output:** the layer's function, the trade-off it resolves, and the step that creates it.

**Why it earns its place:** the chapter's central figure is a cross-section with six or seven layers, and the prose explains each one in sequence. A layer explorer turns the figure into the index of the section. It gives the solar chapter its first bespoke interactive and makes the seven-step spine easier to navigate.

**Model and source:** the existing `solar-cell.svg` and the seven-step prose; each layer already has a cited explanation. No new model.

**Effort:** medium. The work is mapping the SVG layers to the text, not the interaction.

### 5.7 Etch profile explorer

**Where:** `na-fab`, "Corrosão" (400 words, one figure).

**Inputs:** anisotropy and selectivity.

**Output:** a profile that goes from isotropic undercut to vertical, with a note on what the choice costs.

**Why it earns its place:** the section explains isotropic versus anisotropic etching and the trade-off with selectivity. A profile slider makes the geometry immediate. But `na-fab` already has three bespoke interactives, so this is a second-wave item.

**Effort:** medium. A canvas profile, no WebGL.

### 5.8 Learning-curve calculator

**Where:** `precos-e-valor`, "Do quilo ao milímetro quadrado", or `celulas-solares`, "Escala, eficiência e custo".

**Inputs:** cumulative production doublings, learning rate.

**Output:** price index and a curve.

**Why it earns its place:** the 26.7% rate is a sentence; a curve shows what a doubling buys. But the chapters already give the number and the conclusion. This is a lower priority than the four above.

**Effort:** small.

### 5.9 Later candidates

- **HBM stack calculator** (`empacotamento`, "HBM"): stacks × channels × rate. The chart already shows bandwidth per stack. Low value.
- **Interconnect pitch calculator** (`empacotamento`, "Flip-chip"): pitch versus connections per area. A chart would do. Low value.
- **Module temperature coefficient** (`celulas-solares`): simple, but the chapter does not currently carry the coefficient data. Needs a source first.
- **Shockley-Queisser curve** (`celulas-solares`): high value in principle, but the model and the source are heavier than the chapter needs. A cited chart is better than a homemade model.

## 6. What not to make interactive

- **The transistor generations.** The timeline already covers the sequence and the products. A per-generation slider would duplicate it.
- **The seven-step cell process as an animation.** A layer explorer is enough. A timed animation would add motion without a new variable.
- **The supply-chain map as a what-if simulation.** It would need assumptions about substitution and inventory that the sources do not support. The current map is honest because it shows shares, not predictions.
- **The price ladder as a slider.** A table is clearer for a set of prices at different stages.
- **The glossary.** The filter and the table are already the right interaction.
- **The history candidate matrix.** A static elimination diagram would be clearer than a filterable matrix unless the matrix carries real criteria and data for every candidate.

## 7. Recommended sequence

### Phase 1: settle ownership

1. Decide the home of `CrystalViewer` and `YieldExplorer`.
2. Add the summary link in `o-elemento-silicio` to the full "why silicon" argument in `estrutura-wafers`.
3. Add the learning-rate link from `precos-e-valor` to `celulas-solares`.
4. Add a boundary sentence at the top of `fotolitografia` and `historia-fotolitografia`: one is how the machine works today, the other is why the industry chose it.

### Phase 2: fix the navigation

1. Regroup the sidebar into Cadeia, Ramais, Contexto and Fontes e dados.
2. Add the scope sentence to the home reading trail.
3. Add the series-to-chapter table to `dados`.
4. Extend `DocMeta` to count interactives, or rename "figures" to "diagrams".

### Phase 3: build the first two interactives

1. **Kerf calculator** in `fabricacao-wafers`. Small effort, fills the only spine section with no visual.
2. **Wafer edge decoder** in `estrutura-wafers`. Small to medium effort, turns a 792-word lookup table into a tool.

### Phase 4: build the two high-value model interactives

1. **Chiplet yield calculator** in `empacotamento`. Reuses `yield-model.ts`.
2. **Arrhenius calculator** in `confiabilidade`. Reuses the equation already in the prose.

### Phase 5: revisit the crystal and solar chapters

1. **Miller plane explorer** in `estrutura-wafers`, replacing the duplicate viewer.
2. **Cell stack explorer** in `celulas-solares`.

Every new component follows the existing rules: bilingual strings, a cited model, native controls, keyboard access, reduced-motion fallback, and a place on the glossary audit's ignore list.

One engineering note: the theme registers every component globally in `theme/index.ts`, and the client bundle already produces a chunk-size warning. Add the new components with `defineAsyncComponent` or a page-level import if they pull in WebGL, a chart library or a large data table. The kerf, decoder and Arrhenius calculators are small enough to stay global; the Miller plane and cell stack components should be checked before they are added to the main bundle.

## 8. Verification

This review is structural. Before implementing a proposal, check:

- the section still matches its spine item;
- the model has a cited source and the numbers are not invented;
- the component does not duplicate an existing interactive;
- the PT and EN pages get the same component and the same fallback;
- `bun run build` and `bun run audit` still pass;
- the new component's class is on the glossary audit's ignore list.

## Appendix: chapter map

| Chapter | Words PT | H2 | Static visuals | Bespoke interactive | Main role |
| --- | --- | --- | --- | --- | --- |
| `introducao` | 377 | 1 | 1 | ScaleExplorer, USGS chart/table | Market and scale |
| `o-elemento-silicio` | 1,008 | 5 | 1 | CrystalViewer | The atom and its constants |
| `mineracao-mg-si` | 2,082 | 2 | 6 | FurnaceChemistry | Quartz to MG-Si |
| `polissilicio` | 4,674 | 8 | 11 | PolyEnergyCalculator | MG-Si to polysilicon |
| `fabricacao-wafers` | 3,399 | 10 | 12 | IngotDopingExplorer | Polysilicon to wafer |
| `estrutura-wafers` | 1,868 | 6 | 4 | CrystalViewer (duplicate) | The wafer as an object |
| `na-fab` | 3,882 | 9 | 11 | FabProcess, OxidationExplorer, YieldExplorer | The fab loop |
| `fotolitografia` | 2,880 | 11 | 12 | RayleighCalculator | One module in depth |
| `historia-fotolitografia` | 1,992 | 8 | 3 | MilestoneRail | Why the industry chose EUV |
| `insumos-fab` | 1,288 | 6 | 4 | None | The fab's materials |
| `transistores` | 3,974 | 15 | 15 | TransistorFacts | What the loop builds |
| `confiabilidade` | 1,889 | 6 | 5 | None | How it ages |
| `empacotamento` | 4,889 | 9 | 9 | None | Wafer to product |
| `celulas-solares` | 2,334 | 7 | 3 | None | The solar branch |
| `alem-do-silicio` | 1,065 | 3 | 2 | None | The materials branch |
| `precos-e-valor` | 810 | 4 | 1 | None | The chain in money |
| `gargalos` | 717 | 4 | 2 | ChokepointMap | The chain in geography |
| `dados` | 1,046 | 5 | 4 | YieldExplorer (duplicate) | The series and files |
| `linha-do-tempo` | 199 | 2 | 0 | MilestoneRail, TransistorTimeline | The chronology |

The word counts are prose words from the Markdown, so table-heavy sections undercount. The visual counts include diagrams and charts, not every small icon.
