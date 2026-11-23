import { useEffect, useRef, useState } from 'react'

const number = new Intl.NumberFormat()
const format = (options) => new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' })
const monthName = format({ month: 'long' })
const shortMonth = format({ month: 'short' })
const dayName = format({ day: 'numeric', month: 'long' })
const periodNames = {
  hour: format({ weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }),
  day: format({ month: 'long', year: 'numeric' }),
  month: format({ year: 'numeric' }),
}
const calendarDate = (value) => new Date(value.slice(0, 10) + 'T00:00:00Z')

function bucketLabel(date, interval, short = false) {
  if (interval === 'hour') return date.slice(11)
  if (interval === 'month') return (short ? shortMonth : monthName).format(calendarDate(date))
  return short ? String(Number(date.slice(8, 10))) : dayName.format(calendarDate(date))
}

function axisLabels(interval, length, compact) {
  const last = length - 1
  if (interval === 'hour') return compact ? [0, 6, 12, 18, last] : [0, 4, 8, 12, 16, 20, last]
  if (interval === 'month') return compact ? [0, 3, 6, 9, last] : Array.from({ length }, (_, i) => i)
  return compact ? [0, 7, 14, 21, last] : [0, 4, 9, 14, 19, 24, last]
}

export default function VisitsChart({ report }) {
  const { series, interval, start } = report
  const plot = useRef(null)
  const [width, setWidth] = useState(720)
  const [selection, setSelection] = useState(null)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(1, entry.contentRect.width)))
    observer.observe(plot.current)
    return () => observer.disconnect()
  }, [])

  const elapsed = series.filter((point) => point.visits !== null)
  const last = elapsed.length - 1
  const active = Math.min(selection ?? last, last)
  const peak = Math.max(1, ...elapsed.map((point) => point.visits))
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, peak / 4)))
  const step = ([1, 2, 5, 10].find((n) => n * magnitude >= peak / 4) ?? 10) * magnitude
  const ticks = Math.max(2, Math.ceil(peak / step))
  const compact = width < 540
  const height = compact ? 182 : 220
  const left = 16 + number.format(ticks * step).length * 7
  const right = width - (compact ? 20 : 26)
  const top = 14
  const bottom = height - 28
  const x = (i) => left + i / (series.length - 1) * (right - left)
  const y = (visits) => bottom - visits / (ticks * step) * (bottom - top)
  const points = elapsed.map((point, i) => x(i) + ',' + y(point.visits)).join(' ')
  const selected = elapsed[active]
  const title = periodNames[interval].format(calendarDate(start))
  const reading = bucketLabel(selected.date, interval) + ' · ' + number.format(selected.visits) +
    (selected.visits === 1 ? ' visit' : ' visits')

  function inspectPointer(event) {
    const offset = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.round((offset - left) / (right - left) * (series.length - 1))
    setSelection(Math.max(0, Math.min(last, index)))
  }

  function inspectKey(event) {
    const destinations = { ArrowLeft: active - 1, ArrowDown: active - 1, ArrowRight: active + 1, ArrowUp: active + 1, Home: 0, End: last }
    if (!Object.hasOwn(destinations, event.key)) return
    event.preventDefault()
    setSelection(Math.max(0, Math.min(last, destinations[event.key])))
  }

  return (
    <section className="panel traffic-chart" aria-labelledby="visits-heading">
      <div className="traffic-chart__heading">
        <div><h2 id="visits-heading">Visitor activity</h2><p>{title} · Visits by {interval} · Myanmar time</p></div>
        <div className="traffic-chart__reading"><span aria-hidden="true" />{reading}</div>
      </div>
      <div ref={plot} className="traffic-chart__canvas">
        <svg width="100%" height={height} viewBox={'0 0 ' + width + ' ' + height}
          role="slider" tabIndex="0" aria-label={'Inspect visits by ' + interval}
          aria-valuemin={1} aria-valuemax={elapsed.length} aria-valuenow={active + 1} aria-valuetext={reading}
          onPointerMove={inspectPointer} onPointerDown={inspectPointer} onKeyDown={inspectKey}>
          <defs><linearGradient id="visits-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#90b59c" stopOpacity=".35" />
            <stop offset="100%" stopColor="#90b59c" stopOpacity=".03" />
          </linearGradient></defs>
          {Array.from({ length: ticks + 1 }, (_, i) => (
            <g key={i}>
              <line className="visits-gridline" x1={left} x2={right} y1={y(i * step)} y2={y(i * step)} />
              <text x={left - 8} y={y(i * step) + 4} textAnchor="end">{number.format(i * step)}</text>
            </g>
          ))}
          {axisLabels(interval, series.length, compact).map((i) => (
            <text key={i} x={x(i)} y={bottom + 20} textAnchor="middle">{bucketLabel(series[i].date, interval, true)}</text>
          ))}
          <polygon fill="url(#visits-fill)" points={left + ',' + bottom + ' ' + points + ' ' + x(last) + ',' + bottom} />
          <polyline className="visits-line" points={points} />
          <line className="visits-cursor" x1={x(active)} x2={x(active)} y1={top} y2={bottom} />
          <circle className="visits-point" cx={x(active)} cy={y(selected.visits)} r={5} />
        </svg>
      </div>
      <p className="traffic-note">{report.totals.visits === 0 ? 'No visits started in this period.' : 'Hover, tap, or use the arrow keys to inspect a point.'}</p>
    </section>
  )
}
