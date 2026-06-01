import "@visuallyjs/browser-ui/css/visuallyjs.css"
import './style.css'
import {
    createSurface,
    type Vertex
} from "@visuallyjs/browser-ui"

import {OrgchartInspector} from "./inspector.ts";
import createRenderOptions from "./render-options.ts";


// set a person to be the current selection. We also zoom to focus on that individual.
function selectPerson(obj:Vertex|string) {
    surface.model.setSelection(obj)
    surface.centerOnAndZoom(obj, 0.15)
}

// create a surface
const surface = createSurface(document.querySelector<HTMLDivElement>('.vjs-orgchart-canvas')!, createRenderOptions(selectPerson))

// attach inspector
new OrgchartInspector(surface,
    document.querySelector<HTMLDivElement>('.vjs-orgchart-rhs')!,
    selectPerson)


// load data
surface.model.load({url:"/dataset.json"})

