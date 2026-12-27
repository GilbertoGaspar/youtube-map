import { hideLoading, showLoading, setError, clearError } from './ui'
import { addSelectedVideo } from './selectedVideo'

export const ADD_LOCATION = 'ADD_LOCATION'

const addLocation = (location, videos) => ({
  type: ADD_LOCATION,
  location,
  videos,
})

export const handleAddLocation = (location) => {
  return async (dispatch) => {
    const apiKey =
      import.meta.env.VITE_YOUTUBE_API_KEY ||
      import.meta.env.REACT_APP_YOUTUBE_API_KEY ||
      ''
    const { lat, lng } = location

    if (!apiKey) {
      dispatch(addLocation(location, []))
      return
    }

    dispatch(clearError())
    dispatch(showLoading())
    try {
      const params = new URLSearchParams({
        part: 'snippet',
        location: `${lat},${lng}`,
        locationRadius: '10mi',
        maxResults: '20',
        order: 'date',
        type: 'video',
        key: apiKey,
      })
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?${params.toString()}`
      )
      if (!response.ok) {
        throw new Error(`YouTube API responded with status ${response.status}`)
      }
      const data = await response.json()
      const items = Array.isArray(data.items) ? data.items : []
      dispatch(addLocation(location, items))
      if (items.length > 0 && items[0]?.id?.videoId) {
        dispatch(addSelectedVideo(items[0].id.videoId))
      }
    } catch (error) {
      console.error(error)
      dispatch(
        setError(
          'Sorry, we have exceeded our daily Youtube API Quota. Please come back after 12 Midnight PST.'
        )
      )
    } finally {
      dispatch(hideLoading())
    }
  }
}
