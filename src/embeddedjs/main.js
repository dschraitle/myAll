import Dictation from "pebble/dictation"
import {Menu, Item} from "menu";
import {saveNote, clearNotes} from 'notes'
  
console.log("hello, dave");

function addNoteFromDictation() {
  let dt = new Dictation({
  	onReadable() {
      let note = this.read()
  		console.log(`Transcription: ${note}`);
      saveNote(note)
      this.close()
  	},
  	onError(e) {
  		console.log(`Dictation error: ${e}`);
  	}
  })
  
  console.log("Listening...");
  dt.start();
}

const MenuApp = Application.template($ => ({
  skin: new Skin({ fill: "white" }),
  contents: [
    new Menu({
      items: [
        new Item("Dictate Note", addNoteFromDictation), 
        new Item("Test Note", () => saveNote(`new note ${new Date().toLocaleString()}`)),
        new Item("X-View Notes"), 
        new Item("X-Delete Note"), 
        new Item("X-Todoist Task"),
        new Item("Clear Storage", clearNotes)
      ],
      onSelect(item, index) {
        item.onSelect();
      }
    })
  ]
}));

export default new MenuApp();
