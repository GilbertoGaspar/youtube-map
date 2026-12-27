function decodeHtmlEntities(text) {
  if (!text) return ''
  const doc = new DOMParser().parseFromString(text, 'text/html')
  return doc.documentElement.textContent || ''
}

function YoutubeSidebar({ videos, selectHandler, location }) {
  const hasYoutubeKey = Boolean(
    import.meta.env.VITE_YOUTUBE_API_KEY || import.meta.env.REACT_APP_YOUTUBE_API_KEY
  )

  if (videos.length === 0) {
    if (!hasYoutubeKey) {
      return (
        <div className="empty-state-card">
          <h3 className="empty-state-title">YouTube API Key Required for Live Videos</h3>
          <p className="empty-state-text">
            Drag the marker or click anywhere on the map to update the search coordinates
            {location && (location.lat !== 0 || location.lng !== 0)
              ? ` (${Number(location.lat).toFixed(4)}, ${Number(location.lng).toFixed(4)})`
              : ''}
            .
          </p>
          <p className="empty-state-text">
            Set <code className="empty-state-code">VITE_YOUTUBE_API_KEY</code> in your environment
            to load nearby YouTube videos for this area.
          </p>
        </div>
      )
    }

    return (
      <div className="empty-state-card">
        <h3 className="empty-state-title">No videos found in this area</h3>
        <p className="empty-state-text">
          Try dragging the marker or clicking another location on the map.
        </p>
      </div>
    )
  }

  return (
    <ul className="youtube-sidebar">
      {videos.map((video) => {
        const title = decodeHtmlEntities(video.snippet.title)
        return (
          <li
            className="youtube-sidebar-video"
            key={video.id.videoId}
            onClick={() => selectHandler(video.id.videoId)}
          >
            <img
              className="youtube-sidebar-video-thumbnail"
              src={video.snippet.thumbnails.default.url}
              alt={title}
            />
            <div className="youtube-sidebar-video-info">
              <h4 className="youtube-sidebar-video-title">{title}</h4>
              <p className="youtube-sidebar-video-channel">{video.snippet.channelTitle}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default YoutubeSidebar
