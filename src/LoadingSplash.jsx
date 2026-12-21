import { assetPath } from './paths.js'

export default function LoadingSplash({ progress }) {
  const ready = progress === 100
  return <div className="site-loader" role="status" aria-live="polite" aria-label={`Carregando Sunny Eggs, ${progress}%`}>
    <div className="site-loader-head"><span>Sunny Eggs</span><small>{ready ? 'pronto para abrir' : 'feito com cuidado'}</small></div>
    <div className="site-loader-track"><span className="site-loader-line" style={{ width: `${progress}%` }} /><span className="site-loader-egg" style={{ left: `${Math.min(progress, 96)}%` }}><img src={assetPath('/assets/egg-benefit.png')} alt="" /></span></div>
    <div className="site-loader-foot"><span>{ready ? 'Sunny Eggs pronta' : 'carregando a casa'}</span><strong>{progress}%</strong></div>
  </div>
}
