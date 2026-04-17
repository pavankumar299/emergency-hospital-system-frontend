import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
})

export const getHospitals = () => API.get('/api/hospitals')
export const dispatchEmergency = (data) => API.post('/api/emergency/dispatch', data)
export const getAlerts = (hospitalId) => API.get(`/api/alert/${hospitalId}`)
export const acknowledgeAlert = (alertId) => API.patch(`/api/alert/${alertId}/acknowledge`)

export const getRoadRoute = async (fromLat, fromLng, toLat, toLng) => {
  const url = `https://router.project-osrm.org/route/v1/driving/${fromLng},${fromLat};${toLng},${toLat}?overview=full&geometries=geojson`
  const res = await fetch(url)
  const data = await res.json()
  if (data.routes && data.routes.length > 0) {
    const route = data.routes[0]
    return {
      distanceKm: (route.distance / 1000).toFixed(2),
      durationMin: Math.ceil(route.duration / 60),
      coordinates: route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
    }
  }
  return null
}

export default API