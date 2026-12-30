import ReadingPath from './ReadingPath.vue'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import DiagramFigure from './DiagramFigure.vue'
import YouTubeEmbed from './YouTubeEmbed.vue'
import VideoPressEmbed from './VideoPressEmbed.vue'
import UsgsProductionChart from './UsgsProductionChart.vue'
import UsgsProductionTable from './UsgsProductionTable.vue'
import HomeSections from './HomeSections.vue'
import ChainFlow from './ChainFlow.vue'
import DataChart from './DataChart.vue'
import FurnaceChemistry from './FurnaceChemistry.vue'
import FabProcess from './FabProcess.vue'
import TransistorFacts from './TransistorFacts.vue'
import TransistorTimeline from './TransistorTimeline.vue'
import MilestoneRail from './MilestoneRail.vue'
import Cite from './Cite.vue'
import SourceNote from './SourceNote.vue'
import RefList from './RefList.vue'
import UsgsMcsLinks from './UsgsMcsLinks.vue'
import SeeAlso from './SeeAlso.vue'
import SupplyChainMap from './SupplyChainMap.vue'
import CrystalViewer from './CrystalViewer.vue'
import YieldExplorer from './YieldExplorer.vue'
import ChokepointMap from './ChokepointMap.vue'
import ScaleExplorer from './ScaleExplorer.vue'
import IngotDopingExplorer from './IngotDopingExplorer.vue'
import RayleighCalculator from './RayleighCalculator.vue'
import OxidationExplorer from './OxidationExplorer.vue'
import PolyEnergyCalculator from './PolyEnergyCalculator.vue'
import PolysiliconRoutes from './PolysiliconRoutes.vue'
import KerfCalculator from './KerfCalculator.vue'
import WaferEdgeDecoder from './WaferEdgeDecoder.vue'
import WaferFlatTable from './WaferFlatTable.vue'
import ChipletYieldCalculator from './ChipletYieldCalculator.vue'
import ArrheniusCalculator from './ArrheniusCalculator.vue'
import MillerPlaneExplorer from './MillerPlaneExplorer.vue'
import CellStackExplorer from './CellStackExplorer.vue'
import ReadingProgress from './ReadingProgress.vue'
import DocMeta from './DocMeta.vue'
import GlossaryTable from './GlossaryTable.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('DiagramFigure', DiagramFigure)
    app.component('YouTubeEmbed', YouTubeEmbed)
    app.component('VideoPressEmbed', VideoPressEmbed)
    app.component('UsgsProductionChart', UsgsProductionChart)
    app.component('UsgsProductionTable', UsgsProductionTable)
    app.component('HomeSections', HomeSections)
    app.component('ReadingPath', ReadingPath)
    app.component('ChainFlow', ChainFlow)
    app.component('DataChart', DataChart)
    app.component('FurnaceChemistry', FurnaceChemistry)
    app.component('FabProcess', FabProcess)
    app.component('TransistorFacts', TransistorFacts)
    app.component('TransistorTimeline', TransistorTimeline)
    app.component('MilestoneRail', MilestoneRail)
    app.component('Cite', Cite)
    app.component('SourceNote', SourceNote)
    app.component('RefList', RefList)
    app.component('UsgsMcsLinks', UsgsMcsLinks)
    app.component('SeeAlso', SeeAlso)
    app.component('SupplyChainMap', SupplyChainMap)
    app.component('CrystalViewer', CrystalViewer)
    app.component('YieldExplorer', YieldExplorer)
    app.component('ChokepointMap', ChokepointMap)
    app.component('ScaleExplorer', ScaleExplorer)
    app.component('IngotDopingExplorer', IngotDopingExplorer)
    app.component('RayleighCalculator', RayleighCalculator)
    app.component('OxidationExplorer', OxidationExplorer)
    app.component('PolyEnergyCalculator', PolyEnergyCalculator)
    app.component('PolysiliconRoutes', PolysiliconRoutes)
    app.component('KerfCalculator', KerfCalculator)
    app.component('WaferEdgeDecoder', WaferEdgeDecoder)
    app.component('WaferFlatTable', WaferFlatTable)
    app.component('ChipletYieldCalculator', ChipletYieldCalculator)
    app.component('ArrheniusCalculator', ArrheniusCalculator)
    app.component('MillerPlaneExplorer', MillerPlaneExplorer)
    app.component('CellStackExplorer', CellStackExplorer)
    app.component('ReadingProgress', ReadingProgress)
    app.component('DocMeta', DocMeta)
    app.component('GlossaryTable', GlossaryTable)
  },
}
