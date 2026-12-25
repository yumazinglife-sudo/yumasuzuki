export const modes = [
  { id: 'origin', label: 'Origin', layout: 'classic', themeColor: '#f7f5ef' },
  { id: 'linkedin', label: 'LinkedIn', layout: 'linkedin', themeColor: '#ffffff' },
  { id: 'vscode', label: 'VS Code', layout: 'vscode', themeColor: '#3c3c3c' },
  { id: 'undersea', label: 'Undersea', layout: 'classic', themeColor: '#06303f', scene: true },
  { id: 'astro', label: 'Astro', layout: 'classic', themeColor: '#04060d', scene: true },
]

const key = 'visual-mode'

export function readMode() {
  try {
    const saved = localStorage.getItem(key)
    return modes.some((mode) => mode.id === saved) ? saved : 'origin'
  } catch {
    return 'origin' // Storage can be blocked by the browser
  }
}

export function saveMode(id) {
  try {
    localStorage.setItem(key, id)
  } catch {
    // The choice still applies until the page is closed
  }
}
