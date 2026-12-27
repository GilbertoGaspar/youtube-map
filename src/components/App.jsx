import LoadingBar from './LoadingBar'
import ErrorModal from './ErrorModal'
import Map from './Map'
import YoutubeViewer from './YoutubeViewer'

function App() {
  return (
    <div className="container">
      <LoadingBar />
      <ErrorModal />
      <h3 className="text-align-center">Youtube Location Search Map</h3>
      <Map />
      <YoutubeViewer />
    </div>
  )
}

export default App
