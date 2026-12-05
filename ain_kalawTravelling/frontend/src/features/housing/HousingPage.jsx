import HousingList from './HousingList.jsx'
import HousingDetail from './HousingDetail.jsx'
import './housing.css'

export default function HousingPage({ id }) {
  return (
    <div className="client">
      <div className="client__main">
        {id ? <HousingDetail id={id} /> : <HousingList />}
      </div>
    </div>
  )
}
