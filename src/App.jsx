import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Classic from './modes/Classic.jsx'
import LinkedIn from './modes/LinkedIn.jsx'
import VSCode from './modes/VSCode.jsx'
import ModeSwitcher from './ModeSwitcher.jsx'
import { modes, readMode, saveMode } from './modes/modes.js'
import { startScene } from './modes/scenes.js'

const layouts = { classic: Classic, linkedin: LinkedIn, vscode: VSCode }

function Scene({ name }) {
  const canvas = useRef(null)
  useEffect(() => startScene(canvas.current, name), [name])
  return <canvas ref={canvas} className="scene" aria-hidden="true" />
}

export default function App() {
  const [current, setCurrent] = useState(readMode)
  const { layout, scene, themeColor } = modes.find((mode) => mode.id === current)
  const Layout = layouts[layout]

  useLayoutEffect(() => {
    document.documentElement.dataset.mode = current
    document.documentElement.dataset.layout = layout
    document.querySelector('meta[name="theme-color"]').content = themeColor
  }, [current, layout, themeColor])

  function changeMode(id) {
    const apply = () => {
      flushSync(() => setCurrent(id))
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    saveMode(id)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !calm) document.startViewTransition(apply)
    else apply()
  }

  return (
    <>
      {scene && <Scene key={current} name={current} />}
      <Layout />
      <ModeSwitcher current={current} onChange={changeMode} />
    </>
  )
}
