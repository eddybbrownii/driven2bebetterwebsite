import { useEffect, useState } from 'react'

const themeKey = 'd2bb-theme'
const modes = ['system', 'light', 'dark']

function currentPreference() {
  const mode = document.documentElement.dataset.theme
  return modes.includes(mode) ? mode : 'system'
}

function applyTheme(mode) {
  if (mode === 'system') delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = mode
}

export default function ThemeControl() {
  const [mode, setMode] = useState(currentPreference)

  useEffect(() => {
    function syncStorage(event) {
      if (event.key !== themeKey && event.key !== null) return
      const next = modes.includes(event.newValue) ? event.newValue : 'system'
      applyTheme(next)
      setMode(next)
    }
    window.addEventListener('storage', syncStorage)
    return () => window.removeEventListener('storage', syncStorage)
  }, [])

  function changeTheme(event) {
    const next = event.target.value
    if (!modes.includes(next)) return
    applyTheme(next)
    setMode(next)
    try {
      if (next === 'system') localStorage.removeItem(themeKey)
      else localStorage.setItem(themeKey, next)
    } catch { /* The override still works without persistent storage. */ }
  }

  return (
    <label className="theme-control">
      <span>Theme</span>
      <select value={mode} onChange={changeTheme} aria-label="Color theme">
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  )
}
