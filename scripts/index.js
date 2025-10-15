// index.js
console.log("index.js loaded");

import { createHtmlElement } from './utils.js';
function getBody() {
    return document.body;
}
function test() {
    window.addEventListener("load", () => { abstractElementCreation() })
}
test()
function abstractElementCreation() {
    const parentProps = {
        id: "parentDiv",
        class: "parent"
    }
    const children = [
        { section: [{ id: "section1", class: "testSection" },{"div":{id:"div-id-1"}}] },
        {
            nav: [
                { id: "navID" },
                {
                    ul: [
                        { id: "ulID" },
                        {
                            li: [
                                { id: "list1" },
                                "Hello List 1"
                            ]
                        }
                    ]
                }
            ]
        }
    ];

    try {

        const container = createHtmlElement("div", parentProps, children);
        getBody().appendChild(container);
    }
    catch (err) {
        console.log(err)
    }
}
/*


function createChildren(children, props = [],) {
    Object.freeze(props);
    // typeChecker(tag, HTMLElement)
    if (typeof children === "string") return [create_Text_Node(children)]

    if (Array.isArray(children)) return children.map((child, index) => processChild(child, props[index]))

    // For single objects representing element
    if(typeof child ==="object" && !(Array.isArray(child))){
        const [tag,value] = Object.entries(child);
        handleNestedChildren(tag,value,child)
        // return [processChild(children, props[0] || {})];
    }
    
    typeChecker(children, HTMLElement);
    return children

}

function handleNestedChildren(tag,value,child){
    if(typeof child =="object" && !Array.isArray(value) ){
        const {children=null,...attributes}= value;
        return createHtmlElement(tag,attributes,children)
    }
}
 */