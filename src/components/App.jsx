import { useSelector } from 'react-redux'
import LoadingBar from './LoadingBar'
import ErrorModal from './ErrorModal'
import Map from './Map'
import YoutubeViewer from './YoutubeViewer'

function App() {
  const location = useSelector((state) => state.location)
  const hasCoords = location && (location.lat !== 0 || location.lng !== 0)

  return (
    <div className="container">
      <LoadingBar />
      <ErrorModal />
      <header className="app-header">
        <div>
          <h1 className="app-title">YouTube Location Search Map</h1>
          <p className="app-subtitle">
            Drag the marker or click anywhere on the map to search nearby videos
          </p>
        </div>
        {hasCoords ? (
          <div className="coords-badge" aria-live="polite">
            Lat: {Number(location.lat).toFixed(4)}, Lng: {Number(location.lng).toFixed(4)}
          </div>
        ) : null}
      </header>
      <Map />
      <YoutubeViewer />
    </div>
  )
}

export default App
