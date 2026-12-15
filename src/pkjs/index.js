
console.log("All the plugins:")
console.log(Pebble.enumeratePlugins())
// Import the Clay package
var Clay = require('@rebble/clay');
// Load our Clay configuration file
var clayConfig = require('./config');
// Initialize Clay
var clay = new Clay(clayConfig);

function getTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/New_York";
  } catch (e) {
    return "America/New_York";
  }
}

function getDueTodayISO() {
  var now = new Date();
  var startOfDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,0,0, 0
  );
  return startOfDay.toISOString();
}

function createTask(note) {
    Pebble.invokeAction({
      plugin: "0d520cba-326c-4a22-a269-d1ab1ae38977", // todoist
      action: "create_reminder",
      // the todoist plugin maybe has a bug since it always adds 0m reminders when there's a due date
      args: { title: note, due_iso: getDueTodayISO(), timezone: getTimeZone() },
//       args: { title: note },
    })
    .then(function(result){
      console.log(`result: ${JSON.stringify(result)}`)
      Pebble.sendAppMessage({
        newnote: 0
      });
    });
}

Pebble.addEventListener('ready', function() {
  // PebbleKit JS is ready!
  console.log('PebbleKit JS ready!');
  // sending a message from pkjs is apparently required to activate the app message connection to the watch
  Pebble.sendAppMessage({
    newnote: 123
  });
  console.log("sent from the phone")
});

// Get AppMessage events
Pebble.addEventListener('appmessage', function(e) {
  // Get the dictionary from the message
  var dict = e.payload;

  console.log('Got message: ' + JSON.stringify(dict));
  let note = e.payload.newnote
  if (!note) return
  console.log(`creating a new task from ${note}`)
  createTask(note)
});

console.log("finished initializing") 

var keys = require("message_keys");
console.log({keys})
