import Dictation from "pebble/dictation"
import {Menu, Item} from "menu";
import {saveNote, clearNotes} from 'notes'
import Message from "pebble/message" 
import Vibes from "pebble/vibes"
  
console.log("hello, dave");
const isQuickLaunch = watch.launch.reason == 5 // quicklaunch enum
console.log(`launch reason:  ${JSON.stringify(watch.launch)}`)

// dictation likes complete sentences, I'm more informal
function stripTrailingPeriod(note) {
  if (!note || !note.at(-1) === '.') {
    return
  }
  return note.slice(0,-1)
}

function tryToClose() {
    if(isQuickLaunch) {
      console.log('trying to exit after quicklaunch')
      Natives.window_stack_pop_all(1)
    }
}

// sends a message to the phone to forward on to the todo app
function sendMessage(note) {
  const payload = new Map()
  payload.set("newnote", note)
  try {
    message.write(payload)
  } catch (e) {
    console.log(`error: ${e}`)
  }
}

// start a dictation session, send the text to the target
function addNoteFromDictation(target) {
  let dt = new Dictation({
  	onReadable() {
      let note = stripTrailingPeriod(this.read())
  		console.log(`Transcription: ${note}`);
//       sendMessage(note)
//       saveNote(note)
      target(note)
      this.close()
  	},
  	onError(e) {
  		console.log(`Dictation error: ${e}`);
      this.close()
  	}
  })
  dt.configure({
    confirm: false
  })
  
  console.log("Listening...");
  dt.start();
}

function tryToVibrate() {
  Vibes.shortPulse()
}

// start an appMessage thing to communicate with phone
const message = new Message({
  keys: ["newnote"],
  onReadable() {
    console.log("reading some data from the phone")
    const msg = this.read();
    msg.forEach((value, key) => {
      console.log(key + ": " + value);
    });
    if (msg.get('newnote') == "0") {
      // the save was successful
      console.log('the note saved successfully')
      tryToVibrate()
      tryToClose()
    }
  },
  onWritable() {
    console.log("Ready to send messages");
  },
  onSuspend() {
    console.log("Messages suspended");
  }
});

// just an easy, distinct note
function getTestNote() {
  return `new note ${new Date().toLocaleString()}`
}

function createMainMenu() {
  // start it all up
  const MenuApp = Application.template($ => ({
    skin: new Skin({ fill: "white" }),
    contents: [
      new Menu({
        items: [
          new Item("Dictate Todoist", () => addNoteFromDictation(sendMessage)), 
          new Item("Test Note", () => saveNote(getTestNote())),
          new Item("Phone Note", () => sendMessage(getTestNote())), 
          new Item("Dictate Local", () => addNoteFromDictation(saveNote)), 
          new Item("Clear Storage", clearNotes)
        ],
        onSelect(item, index) {
          item.onSelect();
        }
      })
    ]
  }));
  return new MenuApp();
}

function createQuickLaunchPlaceholder() {
  const Placeholder = Application.template($ => ({
    skin: new Skin({ fill: "white" }),
    contents: [
      new Label(null, {
        left: 0, right: 0, top: 50,
        style: new Style({ font: "bold 24px Gothic", color: "black" }),
        string: "Saving..."
      })
    ],
    Behavior: class extends Behavior {
      onCreate(app, data) {
        console.log('launching dictation right away for quick launch')
        // Immediately trigger your reminder/dictation flow!
        addNoteFromDictation(sendMessage)
      }
    }
  }))
  return new Placeholder()
}

const menu = isQuickLaunch ? createQuickLaunchPlaceholder() : createMainMenu();

export default menu;