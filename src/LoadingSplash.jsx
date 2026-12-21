import { assetPath } from './paths.js'

export default function LoadingSplash({ progress }) {
  const ready = progress === 100
  return <div className={`site-loader${ready ? ' is-ready' : ''}`} role="status" aria-live="polite" aria-label={`Carregando Sunny Eggs, ${progress}%`}>
    <div className="site-loader-window" aria-hidden="true">
      <span className="site-loader-art" style={{ backgroundImage: `url(${assetPath('/assets/hero.png')})` }} />
      <strong className="site-loader-percent">{progress}%</strong>
    </div>
  </div>
}
