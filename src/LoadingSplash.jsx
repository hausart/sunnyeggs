export default function LoadingSplash({ progress }) {
  return <div className={progress === 100 ? 'site-loader is-ready' : 'site-loader'} role="status" aria-label="Carregando Sunny Eggs">
    <span className="site-loader-egg" aria-hidden="true">
      <svg className="sunny-yolk" viewBox="0 0 100 100">
        <g transform={`translate(0 ${106 - Math.min(1, Math.max(0, (progress - 35) / 42)) * 114})`}>
          <path fill="var(--orange)" d="M-100 0q25 -12 50 0t50 0t50 0t50 0t50 0t50 0v120h-300Z" />
        </g>
        <g className={progress >= 68 ? 'yolk-face smiling' : 'yolk-face'} fill="white">
          <circle cx="34" cy="42" r="3.6" /><circle cx="66" cy="42" r="3.6" />
          <path d="M34 56 Q50 73 66 56" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    </span>
    <strong className="site-loader-percent" aria-hidden="true">{progress}%</strong>
  </div>
}
