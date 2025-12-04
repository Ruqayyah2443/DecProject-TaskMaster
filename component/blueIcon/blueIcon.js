const buttonTemplate = document.createElement("template")

buttonTemplate.innerHTML = `
<style>
    @import url(/component/blueIcon/blueIcon.css)
</style>
<div>
<button>
    <slot name="button-icon"></slot>
    <slot name="button-name"> </slot>
</button>
</div>


`;

class Button extends HTMLElement{
    constructor(){
        super();
        this.attachShadow({mode: "open"});
        this.shadowRoot.append(buttonTemplate.content.cloneNode(true))
    } 
}
customElements.define(`app-button`, Button)