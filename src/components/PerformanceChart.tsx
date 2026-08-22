import { useId, useState } from 'react'
import { performance } from '../data/mock-data'

const width = 720
const height = 250
const pad = { top: 20, right: 20, bottom: 38, left: 44 }
const max = 26000
const plotWidth = width - pad.left - pad.right
const plotHeight = height - pad.top - pad.bottom

function points(key: 'views' | 'reads') {
  return performance.map((point, index) => ({ x: pad.left + index * (plotWidth / (performance.length - 1)), y: pad.top + plotHeight - (point[key] / max) * plotHeight }))
}

function linePath(key: 'views' | 'reads') { return points(key).map((point, index) => `${index ? 'L' : 'M'}${point.x},${point.y}`).join(' ') }

export function PerformanceChart() {
  const gradientId = useId()
  const [active, setActive] = useState<number | null>(null)
  const selected = active == null ? null : performance[active]
  const selectedX = active == null ? 0 : pad.left + active * (plotWidth / (performance.length - 1))
  return <div className="chart-wrap">
    <div className="chart-legend" aria-label="Legenda grafik"><span><i className="line-key key-views"/>Tayangan</span><span><i className="line-key key-reads"/>Dibaca tuntas</span></div>
    <div className="chart-canvas">
      {selected && <div className="chart-tooltip" style={{ left: `${(selectedX / width) * 100}%` }}><strong>{selected.label}</strong><span><i className="line-key key-views"/>{selected.views.toLocaleString('id-ID')} <small>Tayangan</small></span><span><i className="line-key key-reads"/>{selected.reads.toLocaleString('id-ID')} <small>Dibaca tuntas</small></span></div>}
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="chart-title chart-desc">
        <title id="chart-title">Performa konten tujuh hari terakhir</title><desc id="chart-desc">Grafik garis tayangan dan konten dibaca tuntas dari Senin sampai Minggu.</desc>
        <defs><linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#b89adf" stopOpacity=".22"/><stop offset="1" stopColor="#b89adf" stopOpacity="0"/></linearGradient></defs>
        {[0, 6500, 13000, 19500, 26000].map((tick) => { const y = pad.top + plotHeight - (tick / max) * plotHeight; return <g key={tick}><line className="grid-line" x1={pad.left} x2={width - pad.right} y1={y} y2={y}/><text className="axis-label" x={pad.left - 9} y={y + 4} textAnchor="end">{tick === 0 ? '0' : `${tick / 1000}k`}</text></g> })}
        <path d={`${linePath('views')} L${width - pad.right},${pad.top + plotHeight} L${pad.left},${pad.top + plotHeight} Z`} fill={`url(#${gradientId})`}/>
        <path className="chart-line views-line" d={linePath('views')}/><path className="chart-line reads-line" d={linePath('reads')}/>
        {performance.map((point, index) => { const x = pad.left + index * (plotWidth / (performance.length - 1)); return <g key={point.label}><text className="axis-label" x={x} y={height - 12} textAnchor="middle">{point.label}</text><rect className="chart-hit" x={x - plotWidth / 12} y={pad.top} width={plotWidth / 6} height={plotHeight} tabIndex={0} aria-label={`${point.label}: ${point.views.toLocaleString('id-ID')} tayangan, ${point.reads.toLocaleString('id-ID')} dibaca tuntas`} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(index)} onBlur={() => setActive(null)}/>{active === index && <><line className="crosshair" x1={x} x2={x} y1={pad.top} y2={pad.top + plotHeight}/><circle className="point point-views" cx={x} cy={points('views')[index].y} r="5"/><circle className="point point-reads" cx={x} cy={points('reads')[index].y} r="5"/></>}</g> })}
      </svg>
    </div>
    <details className="chart-table"><summary>Lihat data tabel</summary><table><thead><tr><th>Hari</th><th>Tayangan</th><th>Dibaca tuntas</th></tr></thead><tbody>{performance.map((point) => <tr key={point.label}><td>{point.label}</td><td>{point.views.toLocaleString('id-ID')}</td><td>{point.reads.toLocaleString('id-ID')}</td></tr>)}</tbody></table></details>
  </div>
}
