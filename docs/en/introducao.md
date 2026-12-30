---
title: Introduction
description: From quartz to wafers, with USGS production figures for silicon metal and ferrosilicon.
dataAsOf: 2025
---

# Introduction

Silicon is the second most abundant element in the Earth’s crust <Cite id="pv-mfg-polysilicon" />. In quartz, silicon is bound to oxygen. To separate them, producers heat quartz (SiO₂) with carbon in an arc furnace <Cite id="saimm" />.

Silicon from the furnace still contains impurities that impair the performance of solar cells and transistors <Cite id="umg-si-paper" />. The next chapters follow the material through purification, crystal growth and slicing into thin discs called wafers.

<DiagramFigure src="/assets/silicon-wafer-300mm.jpg" alt="A 300 mm silicon wafer with a mirror-like surface">
After purification, crystal growth and slicing, polishing gives the wafer its mirror finish. Peellden, <a href="https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg" target="_blank" rel="noopener noreferrer">12-inch silicon wafer</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, resized), Wikimedia Commons.
</DiagramFigure>

Start with production by country, then compare the dimensions of a wafer and a transistor.

1. [Production estimates](#producao-estimada)
2. [Scale](#scale)

## Production estimates {#producao-estimada}

Silicon metal from the furnace can go on to refining. Ferrosilicon is an alloy of iron and silicon used in steelmaking. The US Geological Survey (USGS) reports the amount of silicon in each product <Cite id="usgs-mcs-2026" />.

In 2025, China accounted for nearly 80% of the estimated world output of silicon contained in silicon metal and ferrosilicon <Cite id="usgs-mcs-2026" />.

Choose a product and read down a column to compare countries in the same year. The table measures silicon in thousands of tonnes. For ferrosilicon, that leaves out the weight of the iron in the alloy.

<UsgsProductionTable />

The 2023 edition combined the silicon content of both products in most rows. Footnote 9 identifies five countries where the figures covered only the silicon in ferrosilicon. These were Bhutan, India, Malaysia, Poland and Ukraine <Cite id="usgs-mcs" />.

The 2024 edition separated the products and supplied the figures for 2022 <Cite id="usgs-mcs-2024" />. The 2023 column comes from the 2025 edition <Cite id="usgs-mcs-2025" />. The 2024 and 2025 columns come from the 2026 edition <Cite id="usgs-mcs-2026" />.

A new edition can revise the previous year’s estimate. In all three editions used for this table, the USGS marks US production by product as *W* (withheld) and excludes it from the world total.

<SourceNote label="Sources" :ids="['usgs-mcs-2024', 'usgs-mcs-2025', 'usgs-mcs-2026']" />

### Interactive chart

<ClientOnly>
  <UsgsProductionChart />
</ClientOnly>

<SourceNote label="Chart data" :ids="['usgs-mcs-2024', 'usgs-mcs-2025', 'usgs-mcs-2026']" />

## Scale

Use the ruler to compare the diameter of a wafer with the dimensions of a transistor.

<ClientOnly>
  <ScaleExplorer />
</ClientOnly>

<SeeAlso title="See also" :links="[
  { text: 'Mining & MG-Si', href: '/en/mineracao-mg-si', note: 'the first industrial step after quartz' },
  { text: 'Glossary', href: '/en/glossario', note: 'the difference between MG-Si, polysilicon and EG-Si' },
  { text: 'References', href: '/en/referencias', note: 'the complete list of sources' },
]" />
