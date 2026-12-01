import Dictation from "pebble/dictation"
import {Menu, Item} from "menu";
import {saveNote, clearNotes} from 'notes'
import Message from "pebble/message"
  
console.log("hello, dave");

// dictation likes complete sentences, I'm more informal
function stripTrailingPeriod(note) {
  if (!note || !note.at(-1) === '.') {
    return
  }
  return note.slice(0,-1)
}

function sendMessage(note) {
  const payload = new Map()
  payload.set("newnote", note)
  try {
    message.write(payload)
  } catch (e) {
    console.log(`error: ${e}`)
  }
}

function addNoteFromDictation() {
  let dt = new Dictation({
  	onReadable() {
      let note = stripTrailingPeriod(this.read())
  		console.log(`Transcription: ${note}`);
      sendMessage(note)
//       saveNote(note)
      this.close()
  	},
  	onError(e) {
  		console.log(`Dictation error: ${e}`);
      this.close()
  	}
  })
  
  console.log("Listening...");
  dt.start();
}

const message = new Message({
  keys: ["newnote"],
  onReadable() {
    console.log("reading some data from the phone")
    const msg = this.read();
    msg.forEach((value, key) => {
      console.log(key + ": " + value);
    });
  },
  onWritable() {
    console.log("Ready to send messages");
  },
  onSuspend() {
    console.log("Messages suspended");
  }
});

function getTestNote() {
  return `new note ${new Date().toLocaleString()}`
}
  
const MenuApp = Application.template($ => ({
  skin: new Skin({ fill: "white" }),
  contents: [
    new Menu({
      items: [
        new Item("Dictate Note", addNoteFromDictation), 
        new Item("Test Note", () => saveNote(getTestNote())),
        new Item("Phone Note", () => sendMessage(getTestNote())), 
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
