import { assetPath } from './paths.js'

export default function LoadingSplash({ progress }) {
  const hasArt = progress >= 55
  const ready = progress === 100
  return <div className={`site-loader${hasArt ? ' has-art' : ''}${ready ? ' is-ready' : ''}`} role="status" aria-live="polite" aria-label={`Carregando Sunny Eggs, ${progress}%`}>
    <span className="site-loader-egg" aria-hidden="true" />
    <span className="site-loader-art" aria-hidden="true" style={{ backgroundImage: `url(${assetPath('/assets/hero.png')})` }} />
    <strong className="site-loader-percent">{progress}%</strong>
  </div>
}
