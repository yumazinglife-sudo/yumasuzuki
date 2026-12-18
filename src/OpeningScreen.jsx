import { useEffect, useRef } from 'react'
import openingImage from './assets/ninja-opening.jpg'
import './OpeningScreen.css'

const openingDuration = 1600

export default function OpeningScreen({ quote, onFinish }) {
  const continueButton = useRef(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    continueButton.current?.focus({ preventScroll: true })

    const timeout = window.setTimeout(onFinish, openingDuration)

    function handleKeyDown(event) {
      if (event.key === 'Escape') onFinish()
      if (event.key === 'Tab') {
        event.preventDefault()
        continueButton.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onFinish])

  return (
    <div className="opening-screen" role="dialog" aria-modal="true" aria-labelledby="opening-heading">
      <img className="opening-art" src={openingImage} alt="" fetchPriority="high" />
      <div className="opening-shade" aria-hidden="true" />
      <div className="opening-petals" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="opening-shell">
        <div className="opening-brand">
          <span className="seal" aria-hidden="true">Y</span>
          Yuma Suzuki
        </div>
        <div className="opening-copy">
          <p className="opening-kicker" lang="ja">哲学</p>
          <h2 id="opening-heading">{quote}</h2>
        </div>
        <button className="opening-enter" ref={continueButton} type="button" onClick={onFinish}>
          Continue to portfolio <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}

