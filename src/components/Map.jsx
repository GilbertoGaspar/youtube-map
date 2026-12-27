import { useEffect, useRef } from 'react'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { useDispatch } from 'react-redux'
import { handleAddLocation } from '../actions/location'

const FALLBACK_LOCATION = { lat: 40.711976, lng: -74.006171 } // New York City Fallback

const defaultLeafletIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

function Map() {
  const mapRef = useRef(null)
  const dispatch = useDispatch()

  useEffect(() => {
    let cancelled = false
    let leafletMap = null

    const apiKey =
      import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
      import.meta.env.REACT_APP_GOOGLE_MAPS_API_KEY ||
      ''

    const initLeafletMap = (location) => {
      if (cancelled || !mapRef.current) return
      if (leafletMap) {
        leafletMap.remove()
        leafletMap = null
      }

      const map = L.map(mapRef.current).setView([location.lat, location.lng], 11)
      leafletMap = map

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)

      const marker = L.marker([location.lat, location.lng], {
        draggable: true,
        icon: defaultLeafletIcon,
        title: 'Drag me!',
      })
        .addTo(map)
        .bindPopup('Drag me or click anywhere on the map!')

      marker.on('dragend', () => {
        const pos = marker.getLatLng()
        dispatch(handleAddLocation({ lat: pos.lat, lng: pos.lng }))
      })

      map.on('click', (e) => {
        const { lat, lng } = e.latlng
        marker.setLatLng([lat, lng])
        dispatch(handleAddLocation({ lat, lng }))
      })
    }

    const initMapAt = async (location) => {
      if (cancelled || !mapRef.current) return
      dispatch(handleAddLocation(location))

      if (!apiKey) {
        initLeafletMap(location)
        return
      }

      try {
        setOptions({ key: apiKey, v: 'weekly' })
        const { Map: GoogleMap } = await importLibrary('maps')
        if (cancelled || !mapRef.current) return

        const map = new GoogleMap(mapRef.current, {
          center: location,
          zoom: 11,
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

        map.addListener('click', ({ latLng }) => {
          if (!latLng) return
          marker.setPosition(latLng)
          dispatch(
            handleAddLocation({
              lat: latLng.lat(),
              lng: latLng.lng(),
            })
          )
        })
      } catch (err) {
        console.error('Failed to load Google Maps, falling back to OpenStreetMap:', err)
        initLeafletMap(location)
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          initMapAt({ lat: coords.latitude, lng: coords.longitude })
        },
        () => {
          initMapAt(FALLBACK_LOCATION)
        },
        { timeout: 4000 }
      )
    } else {
      initMapAt(FALLBACK_LOCATION)
    }

    return () => {
      cancelled = true
      if (leafletMap) {
        leafletMap.remove()
        leafletMap = null
      }
    }
  }, [dispatch])

  return <div id="map" ref={mapRef} aria-label="Interactive location map" />
}

export default Map
