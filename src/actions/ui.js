export const SHOW_LOADING = 'SHOW_LOADING'
export const HIDE_LOADING = 'HIDE_LOADING'
export const SET_ERROR = 'SET_ERROR'
export const CLEAR_ERROR = 'CLEAR_ERROR'

export function showLoading() {
  return { type: SHOW_LOADING }
}

export function hideLoading() {
  return { type: HIDE_LOADING }
}

export function setError(message) {
  return { type: SET_ERROR, message }
}

export function clearError() {
  return { type: CLEAR_ERROR }
}
