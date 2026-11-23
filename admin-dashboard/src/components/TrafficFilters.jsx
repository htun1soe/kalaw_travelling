const periods = ['daily', 'monthly', 'yearly']
const units = { daily: 'day', monthly: 'month', yearly: 'year' }

export function todayInMyanmar() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Yangon', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date())
  const part = (type) => parts.find((item) => item.type === type).value
  return [part('year'), part('month'), part('day')].join('-')
}

export default function TrafficFilters({ period, date, today, onPeriod, onDate }) {
  const unit = units[period]
  const length = { daily: 10, monthly: 7, yearly: 4 }[period]
  const current = date.slice(0, length) === today.slice(0, length)

  function selectDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '1001-01-01' || value > today) return
    onDate(value.slice(0, length) === today.slice(0, length) ? today : value)
  }

  function move(delta) {
    const target = new Date(date + 'T00:00:00Z')
    if (period === 'daily') target.setUTCDate(target.getUTCDate() + delta)
    if (period === 'monthly') target.setUTCMonth(target.getUTCMonth() + delta, 1)
    if (period === 'yearly') target.setUTCFullYear(target.getUTCFullYear() + delta, 0, 1)
    selectDate(target.toISOString().slice(0, 10))
  }

  function applyYear(input) {
    if (input.validity.valid && /^\d{4}$/.test(input.value)) selectDate(input.value + '-01-01')
    else input.value = date.slice(0, 4)
  }

  return (
    <div className="traffic-filters">
      <div className="traffic-segments" role="group" aria-label="Reporting period">
        {periods.map((option) => <button key={option} type="button" aria-pressed={period === option}
          onClick={() => onPeriod(option)}>{option[0].toUpperCase() + option.slice(1)}</button>)}
      </div>
      <div className="traffic-dates">
        {!current && <button className="traffic-current" onClick={() => onDate(today)}>{period === 'daily' ? 'Today' : 'This ' + unit}</button>}
        <button className="traffic-step" aria-label={'Previous ' + unit} onClick={() => move(-1)}
          disabled={date.slice(0, length) === '1001-01-01'.slice(0, length)}>‹</button>
        {period === 'yearly'
          ? <input aria-label="Report year" type="number" min="1001" max={today.slice(0, 4)}
              key={date} defaultValue={date.slice(0, 4)} onBlur={(event) => applyYear(event.target)}
              onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur() }} />
          : <input aria-label={'Report ' + unit} type={period === 'monthly' ? 'month' : 'date'}
              value={date.slice(0, length)} min={'1001-01-01'.slice(0, length)} max={today.slice(0, length)}
              onChange={(event) => selectDate(event.target.value + (period === 'monthly' ? '-01' : ''))} />}
        <button className="traffic-step" aria-label={'Next ' + unit} onClick={() => move(1)} disabled={current}>›</button>
      </div>
    </div>
  )
}
