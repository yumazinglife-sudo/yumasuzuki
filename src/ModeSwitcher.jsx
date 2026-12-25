import { useEffect, useRef, useState } from 'react'
import { Icon } from './shared.jsx'
import { modes } from './modes/modes.js'
import './ModeSwitcher.css'

export default function ModeSwitcher({ current, onChange }) {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const root = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => { if (!root.current.contains(event.target)) setOpen(false) }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="mode-switcher" ref={root}>
      {open && (
        <fieldset id="visual-modes" className="mode-panel">
          <legend>Visual mode</legend>
          {modes.map((mode) => (
            <label key={mode.id} className="mode-option">
              <input type="radio" name="visual-mode" value={mode.id} checked={mode.id === current} onChange={() => onChange(mode.id)} />
              <span className={'mode-swatch swatch-' + mode.id} aria-hidden="true" />
              {mode.label}
            </label>
          ))}
        </fieldset>
      )}
      <button ref={button} type="button" className={atTop ? 'mode-button' : 'mode-button compact'} aria-expanded={open} aria-controls="visual-modes" onClick={() => setOpen(!open)}>
        <Icon name="modes" />
        <span>Visual mode</span>
      </button>
    </div>
  )
}
