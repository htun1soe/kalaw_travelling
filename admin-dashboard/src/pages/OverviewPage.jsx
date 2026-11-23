import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import TrafficFilters, { todayInMyanmar } from '../components/TrafficFilters.jsx'
import VisitsChart from '../components/VisitsChart.jsx'
import { sections } from '../data/sections.js'
import { apiRequest } from '../services/api.js'
import { isPreviewMode } from '../services/auth.js'

const number = new Intl.NumberFormat()
const metrics = [
  { key: 'visits', title: 'Visits', note: 'Sessions started during this period', icon: 'trending' },
  { key: 'visitors', title: 'Unique visitors', note: 'Distinct browser profiles in this period', icon: 'visitors' },
  { key: 'views', title: 'Page views', note: 'Home page loads and navigations', icon: 'eye' },
]

function TrafficReport({ report, onPage }) {
  const { totals, visitors, paths, visitor_page: page, last_visitor_page: last } = report
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: report.timezone, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  return (
    <>
      <VisitsChart report={report} />
      <section className="stats-grid" aria-label="Public home traffic totals">
        {metrics.map(({ key, title, icon, note }) => (
          <article className="stat-card" key={key}>
            <div className="stat-card__label">{title}<span><Icon name={icon} size={18} /></span></div>
            <strong>{number.format(totals[key])}</strong><p>{note}</p>
          </article>
        ))}
      </section>
      <div className="overview-grid">
        <section className="panel traffic-panel">
          <div className="section-heading"><h2>Top pages</h2></div>
          {paths.length ? <div className="traffic-scroll"><table>
            <thead><tr><th scope="col">Page</th><th scope="col">Visitors</th><th scope="col">Views</th></tr></thead>
            <tbody>{paths.map((row) => <tr key={row.path}>
              <th scope="row" className="traffic-path">{row.path}</th><td>{number.format(row.visitors)}</td><td>{number.format(row.views)}</td>
            </tr>)}</tbody>
          </table></div> : <p className="traffic-note">No tracked pages in this period.</p>}
        </section>
        <section className="panel traffic-panel">
          <div className="section-heading"><h2>Visits per visitor</h2><small>Most recent first</small></div>
          {visitors.length ? <div className="traffic-scroll"><table className="traffic-visitors">
            <thead><tr><th scope="col">Browser ID</th><th scope="col">Visits</th><th scope="col">Page views</th><th scope="col">Last seen · Myanmar time</th></tr></thead>
            <tbody>{visitors.map((visitor) => <tr key={visitor.label}>
              <th scope="row">
                <details className="visitor-pages">
                  <summary aria-label={'Pages viewed by browser ' + visitor.label}><code>{visitor.label}</code></summary>
                  <p>Top pages by views</p>
                  <ul>{visitor.paths.map((item) => <li key={item.path}>
                    <span>{item.path}</span><strong>{number.format(item.views)}</strong>
                  </li>)}</ul>
                </details>
                <small className="visitor-last-seen">Last seen <time dateTime={visitor.last_seen}>{time.format(new Date(visitor.last_seen))} MMT</time></small>
              </th>
              <td>{number.format(visitor.visits)}</td><td>{number.format(visitor.views)}</td>
              <td><time dateTime={visitor.last_seen}>{time.format(new Date(visitor.last_seen))}</time></td>
            </tr>)}</tbody>
          </table></div> : <p className="traffic-note">Visitors will appear here after someone opens a public home page.</p>}
          {last > 1 && <nav className="traffic-pages" aria-label="Visitor pages">
            <button className="button button--outline button--small" disabled={page === 1} onClick={() => onPage(page - 1)}>Previous</button>
            <span>Page {page} of {last}</span>
            <button className="button button--outline button--small" disabled={page === last} onClick={() => onPage(page + 1)}>Next</button>
          </nav>}
        </section>
      </div>
    </>
  )
}

export default function OverviewPage() {
  const [period, setPeriod] = useState('monthly')
  const [chosenDate, setChosenDate] = useState(null)
  const today = todayInMyanmar()
  const date = chosenDate ?? today
  const [page, setPage] = useState(1)
  const [refresh, setRefresh] = useState(0)
  const [result, setResult] = useState(null)
  const query = new URLSearchParams({ period, date, visitor_page: page }).toString()
  const key = query + '-' + refresh
  useEffect(() => {
    if (isPreviewMode) return
    const controller = new AbortController()
    apiRequest('/api/admin/overview?' + query, { signal: controller.signal }).then(
      (report) => { if (!controller.signal.aborted) setResult({ key, report }) },
      () => { if (!controller.signal.aborted) setResult({ key, error: true }) },
    )
    return () => controller.abort()
  }, [query, key])

  return (
    <>
      <div className="page-heading traffic-page-heading">
        <div><h1>Overview</h1><p className="page-heading__description muted">Visits to the public homepage and pages under <code>/home</code>.</p></div>
        {!isPreviewMode && <button className="button button--outline" onClick={() => setRefresh((value) => value + 1)}>Refresh</button>}
      </div>
      {!isPreviewMode && <TrafficFilters period={period} date={date} today={today}
        onPeriod={(value) => { setPeriod(value); setPage(1) }}
        onDate={(value) => { setChosenDate(value === today ? null : value); setPage(1) }} />}
      {isPreviewMode ? <p className="notice">Sign in with a super-admin account to view visitor statistics.</p>
        : result?.key !== key ? <p className="notice" role="status">Loading visitor activity…</p>
        : result.error ? <p className="notice notice--error" role="alert">Visitor activity could not be loaded. Select Refresh to try again.</p>
        : <TrafficReport report={result.report} onPage={setPage} />}
      <section className="panel traffic-links">
        <div className="section-heading"><h2>Manage content</h2></div>
        <div>{sections.map((section) => <Link className="quick-link" key={section.id} to={'/dashboard/' + section.id}>
          {section.label}<Icon name="arrow" size={16} />
        </Link>)}</div>
      </section>
    </>
  )
}
