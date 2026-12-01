const NOTES = 'notes'

function retrieveNotes() {
  let notes = localStorage.getItem(NOTES)
  if (notes === null) {
    return []
  }
  try {
    return JSON.parse(notes)
  } catch (e) {
    console.log(`something failed to parse ${e}`)
    return []
  }
}

export function saveNote(note) {
  let notes = retrieveNotes()
  notes.push(note)
  localStorage.setItem(NOTES, JSON.stringify(notes))
  console.log(`saved note '${note}'`)
  logNotes()
}

function logNotes() {
  let notes = retrieveNotes()
  if (!notes) {
    console.log("no notes")
  }
  console.log('notes:')
  notes.forEach(note=>{console.log(note)})
}

export function clearNotes() {
  console.log(`notes were: ${retrieveNotes()}`)
  localStorage.setItem(NOTES, "[]")
}