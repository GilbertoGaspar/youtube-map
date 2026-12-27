export default function YoutubeVideo({ id, videoRef }) {
  if (!id) {
    return null
  }

  return (
    <iframe
      ref={videoRef}
      title="YouTube video player"
      className="youtube-video"
      width="560"
      height="315"
      src={`https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1`}
      frameBorder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  )
}
