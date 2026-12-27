import { useEffect, useRef } from 'react'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'
import { useDispatch } from 'react-redux'
import { handleAddLocation } from '../actions/location'

const FALLBACK_LOCATION = { lat: 40.711976, lng: -74.006171 } // New York City Fallback

function Map() {
  const mapRef = useRef(null)
  const dispatch = useDispatch()

  useEffect(() => {
    let cancelled = false
    const apiKey =
      import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
      import.meta.env.REACT_APP_GOOGLE_MAPS_API_KEY ||
      ''

    const initMapAt = async (location) => {
      if (cancelled || !mapRef.current) return
      dispatch(handleAddLocation(location))

      if (!apiKey) return

      try {
        setOptions({ key: apiKey, v: 'weekly' })
        const { Map: GoogleMap } = await importLibrary('maps')
        if (cancelled || !mapRef.current) return

        const map = new GoogleMap(mapRef.current, {
          center: location,
          zoom: 10,
        })

        const marker = new window.google.maps.Marker({
          position: location,
          map,
          draggable: true,
          title: 'Drag me!',
        })

        marker.addListener('dragend', ({ latLng }) => {
          if (!latLng) return
          dispatch(
            handleAddLocation({
              lat: latLng.lat(),
              lng: latLng.lng(),
            })
          )
        })
      } catch (err) {
        console.error('Failed to load Google Maps:', err)
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          initMapAt({ lat: coords.latitude, lng: coords.longitude })
        },
        () => {
          initMapAt(FALLBACK_LOCATION)
        }
      )
    } else {
      initMapAt(FALLBACK_LOCATION)
    }

    return () => {
      cancelled = true
    }
  }, [dispatch])

  return (
    <div id="map" ref={mapRef}>
      Map
    </div>
  )
}

export default Map
