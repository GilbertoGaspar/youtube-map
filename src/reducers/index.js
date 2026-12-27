import { combineReducers } from '@reduxjs/toolkit'
import { loadingBar, error } from './ui'
import location from './location'
import videos from './videos'
import selectedVideo from './selectedVideo'

export default combineReducers({
  loadingBar,
  error,
  location,
  videos,
  selectedVideo,
})
