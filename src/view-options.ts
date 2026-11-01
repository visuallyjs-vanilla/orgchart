import {type ViewSpec, type BrowserElement, EVENT_TAP, type NodeEventCallbackPayload, Vertex} from "@visuallyjs/browser-ui";

function createViewOptions(selectPerson:(p:Vertex) => any):ViewSpec<BrowserElement>  {
    /**
     * View options map node/group types to the components used to render them and optionally to various aspects of the given vertex type's behaviour.
     */
    return {
        // For all nodes, use this component to render. It uses a `PersonComponent` to render the person's
        // card, and attaches a tap handler which invokes the selectPerson method passed in to this module.
        nodes: {
            "default": {
                events: {
                    [EVENT_TAP]: (p:NodeEventCallbackPayload<BrowserElement>) => {
                        selectPerson(p.obj)
                    }
                },
                template:`<div><img src="/avatars/{{img}}" alt="{{name}}"/>
                    <div>
                        <strong>{{name}}</strong>
    <span class="vjs-node-title">{{title}}</span>
    <div class="vjs-zoom-details"><div class="vjs-node-status-container"><span class="vjs-node-status" data-online="{{online}}"></span><span class="vjs-node-status-text" data-online="{{online}}"></span></div><a class="vjs-node-email" href="mailto:{{email}}">{{email}}</a><span class="vjs-node-location">{{location}} <span class="vjs-node-timezone"></span></span></div>
    </div></div>`
            }
        }
    }
}

export default createViewOptions
