import { describe, it, expect } from 'vitest'
import locationReducer from './reducers/location'
import videosReducer from './reducers/videos'
import selectedVideoReducer from './reducers/selectedVideo'
import { ADD_LOCATION } from './actions/location'
import { addSelectedVideo } from './actions/selectedVideo'

describe('youtube-map reducers', () => {
  it('updates location and videos on ADD_LOCATION', () => {
    const loc = { lat: 40.71, lng: -74.0 }
    const vids = [{ id: { videoId: 'abc123' }, snippet: { title: 'Test' } }]
    const action = { type: ADD_LOCATION, location: loc, videos: vids }

    expect(locationReducer(undefined, action)).toEqual(loc)
    expect(videosReducer(undefined, action)).toEqual(vids)
  })

  it('updates selected video on SELECT_VIDEO', () => {
    expect(selectedVideoReducer('', addSelectedVideo('xyz789'))).toBe('xyz789')
  })
})
