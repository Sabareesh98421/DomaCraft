// utils.js
console.log("utils.js loaded");

/**
 * Creates an HTML element with attributes and children
 * @param {string} tag - HTML tag name
 * @param {Object} props - Attributes to set on the element
 * @param {Array<HTMLElement>|HTMLElement|string|null} children - Child elements or text
 * @returns {HTMLElement}
 */
export function createHtmlElement(tag, props = {}, children = null) {
    Object.freeze(props);

    const HTML_ELEMENT = document.createElement(tag);

    if (children) {
        const childNode = createChildren(children)

        childNode.flat().forEach((tag) => {
            appendChildToParent(HTML_ELEMENT, tag);
        })
    }

    setAttributes(HTML_ELEMENT, props);
    return HTML_ELEMENT;
}



function createChildren(children,props=[]) {
    
    
    

    // typeChecker(tag, HTMLElement)
    if (typeof children === "string") return [create_Text_Node(children)]

    if (Array.isArray(children)) return children.map((child) => 
        {
            return  processChild(child)
        }
)

    // For single objects representing element
    return [processChild(children)];


}



function create_Text_Node(child) {
    return document.createTextNode(child)
}


/**
 * 
 * @param {String | [{}] | HTMLElement} child 
 * @param {{}} props 
 * @returns Text | HTMLElement
 */
function processChild(child) {

    if (typeof child === "string") {
        return create_Text_Node(child);
    }
    if (typeof child === "object") {
        return nestedChildGenerator(child)
    }

    // Array → [tag, props, children]
    if (Array.isArray(child)) return handleArrayOfTags(child);
    return handleDirectHtmlElement(child);
}


/**
 * 
 * @param {HTMLElement} child 
 * @returns HTMLElement
 */
function handleDirectHtmlElement(child) {
    typeChecker(child, HTMLElement);
    return child;
}


/**
 * 
 * @param {Array } child 
 * @returns HTMLElement
 */
function handleArrayOfTags(child) {
    typeChecker(child, Array)
    const [tag, childProps = {}, children = null] = child;
    return createHtmlElement(tag, childProps, children);
}

function nestedChildGenerator(child) {
    const [[tag, value] ]= Object.entries(child);
    if (Array.isArray(value)) {

        const [props = {}, children = null] = value;
        return createHtmlElement(tag, props, children);
    }
    return createHtmlElement(tag, value, null)
}
// /**
//  * 
//  * @param {string} tag 
//  * @param {{}} value 
//  * @param {Array<{}>} child 
//  * @returns HTMLElement
//  */
// function handleNestedChildrenNProps(tag, value, child) {
//     if (typeof child == "object" && !Array.isArray(value)) {
//         const { children = null, ...attributes } = value;
//         return createHtmlElement(tag, attributes, children);
//     }
// }


/**
 * 
 * @param {HTMLElement} parentTag 
 * @param {Array<HTMLElement} childrenTags 
 * @description it appends the child tag to it's appropriate parent Element
 */
function appendChildToParent(parentTag, childrenTags) {
    if ((Array.isArray(childrenTags))) {
        // single level nesting 
        childrenTags.forEach((child) =>

            parentTag.appendChild(child)
        )
    }
    else {
        parentTag.appendChild(childrenTags)
    }
}



/**
 * @param {HTMLElement} tag
 * @param {{}} props
 * @description sets the attributes to an Html
 */

function setAttributes(tag, props = {}) {
    // dev helper not a prod runner
    typeChecker(tag, HTMLElement);
    for (const [key, value] of Object.entries(props)) {
        if (value == null) continue;
        // set the value of any attributes to string to avoid any issues in UI side
        tag.setAttribute(key.toString(), value.toString())

    }

}



function typeChecker(value, expectedType) {
    if (expectedType === Array) {
        if (!Array.isArray(value)) {
            throw new TypeError(`Expected Array, got ${typeof value}`);
        }
        return;
    }

    // splitting these two for better editing later
    if (!(value instanceof expectedType)) throw new TypeError(`the Tag ${value} is must be in ${expectedType},here we found ${value.constructor.name}`)

}


// testing the recursion for the create children


