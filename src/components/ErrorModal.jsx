import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearError } from '../actions/ui'

function ErrorModal() {
  const error = useSelector((state) => state.error)
  const dispatch = useDispatch()

  useEffect(() => {
    if (!error) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        dispatch(clearError())
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [error, dispatch])

  if (!error) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => dispatch(clearError())}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1100,
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#fff',
          borderRadius: '4px',
          maxWidth: '480px',
          width: '100%',
          padding: '1.5rem',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        <p style={{ marginTop: 0 }}>{error}</p>
        <button
          type="button"
          onClick={() => dispatch(clearError())}
          style={{
            padding: '0.5rem 1rem',
            cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ErrorModal
