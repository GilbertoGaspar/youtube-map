import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import YoutubeVideo from './YoutubeVideo'
import YoutubeSideBar from './YoutubeSidebar'
import { addSelectedVideo } from '../actions/selectedVideo'

function YoutubeViewer() {
  const dispatch = useDispatch()
  const videos = useSelector((state) => state.videos)
  const selectedVideo = useSelector((state) => state.selectedVideo)
  const location = useSelector((state) => state.location)
  const videoRef = useRef(null)

  const handleVideoSelected = (videoId) => {
    dispatch(addSelectedVideo(videoId))
    if (videoRef.current?.scrollIntoView) {
      videoRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main className="youtube-viewer">
      <YoutubeVideo id={selectedVideo} videoRef={videoRef} />
      <YoutubeSideBar
        videos={videos}
        selectHandler={handleVideoSelected}
        location={location}
      />
    </main>
  )
}

export default YoutubeViewer
