import {
    VanillaInspector,
    EventManager,
    EVENT_CLICK,
    type Vertex,
    type BrowserElement,
    Surface,
    Base
} from "@visuallyjs/browser-ui"

/**
 * Inspector
 */
export class OrgchartInspector extends VanillaInspector {

    retrieveDirectReports(person:Vertex) {
        return person.getSourceEdges().map(e => e.target)
    }

    getManager(person:Vertex) {
        return person.getTargetEdges().map(e => e.source)[0]
    }

    drawPersonCard(person:Vertex) {
        return `
            <a class="vjs-orgchart-inspector-person" href="#${person.data.id}" 
                    data-id="${person.data.id}">
                <img src="avatars/${person.data.img}" alt="${person.data.name}"/>
                <div>
                    ${person.data.name}
                    <span>${person.data.title}</span>
                </div>
            </a>`
    }

    constructor(surface:Surface, container:HTMLElement, selectPerson:(id:string) => any) {
        super({
            ui:surface,
            container,
            templateResolver:(obj:Base) => {

                const reports = this.retrieveDirectReports(obj as Vertex)
                const manager = this.getManager(obj as Vertex)

                return `<div class="vjs-orgchart-inspector">

                    <h1>{{name}}</h1>
                    <h2>{{title}}</h2>` +

                    (reports.length > 0 ? `<h5>Reports:</h5>` +
                        reports.map(r => this.drawPersonCard(r)).join('') : '') +

                    (manager != null ? `<h5>Reports to:</h5>${this.drawPersonCard(manager)}` : '' ) +

                    `</div>`
            },
            cacheTemplates:false
        })

        const em = new EventManager()
        em.on(this.container, EVENT_CLICK, "a", (e:MouseEvent) => {
            const el = e.target as BrowserElement
            const id = el.getAttribute("data-id") || (el.parentElement as BrowserElement).getAttribute("data-id")
            if (id != null) {
                selectPerson(id)
            }
        })

    }
}
