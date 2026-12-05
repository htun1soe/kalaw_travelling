import { KalawSite } from './features/kalaw-ui/index.js'
import './features/kalaw-ui/styles.css'

export default function App() {
  return <KalawSite persistState storagePrefix="kalaw-client" />
}
