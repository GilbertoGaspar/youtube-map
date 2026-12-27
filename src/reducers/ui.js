import { SHOW_LOADING, HIDE_LOADING, SET_ERROR, CLEAR_ERROR } from '../actions/ui'

export function loadingBar(state = 0, action) {
  switch (action.type) {
    case SHOW_LOADING:
      return state + 1
    case HIDE_LOADING:
      return Math.max(0, state - 1)
    default:
      return state
  }
}

export function error(state = null, action) {
  switch (action.type) {
    case SET_ERROR:
      return action.message
    case CLEAR_ERROR:
      return null
    default:
      return state
  }
}
