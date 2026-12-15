const SETTINGS = 'settings'
let cachedSettings = {}

function getSettings() {
  let settings = localStorage.getItem(SETTINGS)
  if (settings === null) {
    return {}
  }
  try {
    return JSON.parse(settings) || {}
  } catch (e) {
    console.log(`something failed to parse ${e}`)
    return {}
  }
}

export function refreshSettings() {
  cachedSettings = getSettings()
}

export function getSetting(setting) {
  return cachedSettings[setting]
}
  
export function saveSetting(setting, value) {
  cachedSettings[setting] = value
}

export function persistSettings() {
  localStorage.setItem(SETTINGS, JSON.stringify(cachedSettings))
}

refreshSettings()