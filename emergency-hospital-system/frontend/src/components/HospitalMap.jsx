import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { getRoadRoute } from '../services/api'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const patientIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

const bestIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

export default function HospitalMap({ hospital, ranked, patientLat, patientLng }) {
  const [routeData, setRouteData] = useState(null)
  const [loadingRoute, setLoadingRoute] = useState(false)

  useEffect(() => {
    if (!hospital || !patientLat || !patientLng) return
    setLoadingRoute(true)
    getRoadRoute(patientLat, patientLng, hospital.location.lat, hospital.location.lng)
      .then((data) => {
        setRouteData(data)
        setLoadingRoute(false)
      })
      .catch(() => setLoadingRoute(false))
  }, [hospital, patientLat, patientLng])

  if (!hospital) return null

  const centerLat = patientLat ? (patientLat + hospital.location.lat) / 2 : hospital.location.lat
  const centerLng = patientLng ? (patientLng + hospital.location.lng) / 2 : hospital.location.lng

  return (
    <div>
      {loadingRoute && (
        <div style={{ background: '#ebf8ff', padding: '12px', borderRadius: '10px', marginBottom: '12px', textAlign: 'center' }}>
          ⏳ Calculating road route...
        </div>
      )}

      {routeData && (
        <div style={{
          background: '#f0fff4', border: '2px solid #48bb78',
          borderRadius: '10px', padding: '12px 16px', marginBottom: '12px',
          display: 'flex', alignItems: 'center', gap: '16px'
        }}>
          <span style={{ fontSize: '28px' }}>🛣️</span>
          <div>
            <p style={{ margin: 0, fontWeight: 'bold', color: '#276749', fontSize: '20px' }}>
              {routeData.distanceKm} km by road
            </p>
            <p style={{ margin: 0, color: '#4a5568', fontSize: '14px' }}>
              ⏱️ Estimated travel time: <strong>{routeData.durationMin} minutes</strong>
            </p>
            <p style={{ margin: 0, color: '#4a5568', fontSize: '13px' }}>
              🏥 To: {hospital.name}
            </p>
          </div>
        </div>
      )}

      <div style={{ borderRadius: '10px', overflow: 'hidden' }}>
        <MapContainer
          center={[centerLat, centerLng]}
          zoom={10}
          style={{ height: '420px', width: '100%' }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {patientLat && patientLng && (
            <Marker position={[patientLat, patientLng]} icon={patientIcon}>
              <Popup>
                <strong>🚨 Patient Location</strong><br />
                {patientLat.toFixed(4)}, {patientLng.toFixed(4)}
              </Popup>
            </Marker>
          )}

          {ranked?.map((r, i) => (
            <Marker
              key={i}
              position={[r.hospital.location.lat, r.hospital.location.lng]}
              icon={i === 0 ? bestIcon : new L.Icon.Default()}
            >
              <Popup>
                <strong>{i === 0 ? '⭐ BEST: ' : ''}{r.hospital.name}</strong><br />
                ICU Beds: {r.hospital.icuBeds}<br />
                Distance: {r.distance} km
              </Popup>
            </Marker>
          ))}

          {routeData && routeData.coordinates.length > 0 && (
            <Polyline
              positions={routeData.coordinates}
              color="#e53e3e"
              weight={4}
              opacity={0.8}
            />
          )}
        </MapContainer>
      </div>
    </div>
  )
}