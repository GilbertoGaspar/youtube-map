function decodeHtmlEntities(text) {
  if (!text) return ''
  const doc = new DOMParser().parseFromString(text, 'text/html')
  return doc.documentElement.textContent || ''
}

function YoutubeSidebar({ videos, selectHandler }) {
  if (videos.length === 0) {
    return <h3>No videos in this area!</h3>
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
