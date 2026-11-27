import {Event Emitter} from "node.events"
function createDontElements() {
    const emitter = new EventEmitter() ;
    return {
        addEventListener(eventType, listener) {
            emitter.on(eventType , listener);
        },
        removeEventListener(eventType, listener) {
            this.removeEventListener.target = this;
            event.currentTarget = this;
            omitter = emit(event.eventType, event) ;
        }
    }

}
const button = createDemoElements();
button.addEventlistener('save', ()=>{
    console.log("saving..")
})
button.addEventListener('click' , handleClick)