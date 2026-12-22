import { assetPath } from './paths.js'
import { useEffect, useState } from 'react'

export default function LoadingSplash({ progress }) {
  const loaded = progress === 100
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    if (!loaded) {
      setOpening(false)
      return undefined
    }
    const timer = window.setTimeout(() => setOpening(true), 1100)
    return () => window.clearTimeout(timer)
  }, [loaded])

  return <div className={`site-loader${loaded ? ' has-art' : ''}${opening ? ' is-ready' : ''}`} role="status" aria-live="polite" aria-label={`Carregando Sunny Eggs, ${progress}%`}>
    <span className="site-loader-egg" aria-hidden="true" />
    <span className="site-loader-art" aria-hidden="true" style={{ backgroundImage: `url(${assetPath('/assets/hero.png')})` }} />
    <strong className="site-loader-percent">{progress}%</strong>
  </div>
}
