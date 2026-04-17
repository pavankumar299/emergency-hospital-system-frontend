import { useState } from 'react'

const EMERGENCY_TYPES = [
  { value: 'stroke', label: 'Stroke', icon: '🧠', color: '#a78bfa' },
  { value: 'heart_attack', label: 'Heart Attack', icon: '❤️', color: '#ff6b6b' },
  { value: 'trauma', label: 'Trauma', icon: '🩹', color: '#fbbf24' },
  { value: 'accident', label: 'Accident', icon: '🚗', color: '#60a5fa' },
]

export default function EmergencyForm({ onDispatch, loading }) {
  const [emergencyType, setEmergencyType] = useState('')
  const [locationQuery, setLocationQuery] = useState('')
  const [patientLat, setPatientLat] = useState(null)
  const [patientLng, setPatientLng] = useState(null)
  const [locationStatus, setLocationStatus] = useState('')
  const [searching, setSearching] = useState(false)

  const searchLocation = async () => {
    if (!locationQuery) return
    setSearching(true)
    setLocationStatus('Searching...')
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(locationQuery)}&format=json&limit=1`
      )
      const data = await res.json()
      if (data.length > 0) {
        setPatientLat(parseFloat(data[0].lat))
        setPatientLng(parseFloat(data[0].lon))
        setLocationStatus(`found:${data[0].display_name.split(',').slice(0, 3).join(',')}`)
      } else {
        setLocationStatus('error:Location not found. Try a different name.')
      }
    } catch {
      setLocationStatus('error:Search failed. Check your internet.')
    } finally {
      setSearching(false)
    }
  }

  const useMyLocation = () => {
    setLocationStatus('loading:Detecting your location...')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPatientLat(pos.coords.latitude)
        setPatientLng(pos.coords.longitude)
        setLocationStatus(`found:${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`)
      },
      () => setLocationStatus('error:Location access denied.')
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!emergencyType) return alert('Please select emergency type')
    if (!patientLat || !patientLng) return alert('Please set patient location first')
    onDispatch({ emergencyType, patientLat, patientLng })
  }

  const statusType = locationStatus.split(':')[0]
  const statusMsg = locationStatus.split(':').slice(1).join(':')

  return (
    <div className="card" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '22px', fontWeight: 700, color: '#e8eaf0', letterSpacing: '0.03em' }}>
          New Emergency Dispatch
        </div>
        <div style={{ fontSize: '13px', color: '#8892a4', marginTop: '4px' }}>
          Select emergency type and patient location to find the optimal hospital
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Emergency Type */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#8892a4', marginBottom: '10px', textTransform: 'uppercase' }}>
            Emergency Type
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {EMERGENCY_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setEmergencyType(t.value)}
                style={{
                  padding: '14px 10px',
                  borderRadius: '10px',
                  border: emergencyType === t.value
                    ? `2px solid ${t.color}`
                    : '2px solid var(--border)',
                  background: emergencyType === t.value
                    ? `rgba(${t.color === '#a78bfa' ? '167,139,250' : t.color === '#ff6b6b' ? '255,107,107' : t.color === '#fbbf24' ? '251,191,36' : '96,165,250'},0.1)`
                    : 'var(--bg-card)',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.2s',
                  color: emergencyType === t.value ? t.color : '#8892a4',
                }}
              >
                <div style={{ fontSize: '22px', marginBottom: '6px' }}>{t.icon}</div>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>{t.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#8892a4', marginBottom: '10px', textTransform: 'uppercase' }}>
            Patient Location
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <input
              type="text"
              placeholder="Enter city or area (e.g. Vijayawada, Hyderabad...)"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), searchLocation())}
              style={{
                flex: 1, padding: '11px 14px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '14px',
                outline: 'none',
              }}
            />
            <button
              type="button"
              onClick={searchLocation}
              disabled={searching}
              style={{
                padding: '11px 18px', borderRadius: '8px',
                border: '1px solid rgba(30,144,255,0.4)',
                background: 'rgba(30,144,255,0.1)',
                color: '#1e90ff', cursor: 'pointer',
                fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap'
              }}
            >
              {searching ? '⏳' : '🔍 Search'}
            </button>
            <button
              type="button"
              onClick={useMyLocation}
              style={{
                padding: '11px 14px', borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                color: '#8892a4', cursor: 'pointer',
                fontSize: '13px', whiteSpace: 'nowrap'
              }}
            >
              📍 My Location
            </button>
          </div>

          {locationStatus && (
            <div style={{
              padding: '10px 14px', borderRadius: '8px', fontSize: '13px',
              background: statusType === 'found' ? 'rgba(0,214,143,0.08)' : statusType === 'error' ? 'rgba(255,45,45,0.08)' : 'rgba(30,144,255,0.08)',
              border: `1px solid ${statusType === 'found' ? 'rgba(0,214,143,0.25)' : statusType === 'error' ? 'rgba(255,45,45,0.25)' : 'rgba(30,144,255,0.25)'}`,
              color: statusType === 'found' ? '#00d68f' : statusType === 'error' ? '#ff6b6b' : '#60a5fa',
              display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              {statusType === 'found' ? '✓' : statusType === 'error' ? '✗' : '◌'} {statusMsg}
              {patientLat && statusType === 'found' && (
                <span style={{ marginLeft: 'auto', color: '#4a5568', fontSize: '11px' }}>
                  {patientLat.toFixed(4)}, {patientLng.toFixed(4)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%', padding: '14px',
            borderRadius: '10px', border: 'none',
            background: loading
              ? 'rgba(255,45,45,0.3)'
              : 'linear-gradient(135deg, #ff2d2d 0%, #cc1f1f 100%)',
            color: 'white', fontSize: '15px', fontWeight: 700,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Rajdhani, sans-serif',
            letterSpacing: '0.08em',
            boxShadow: loading ? 'none' : '0 4px 20px rgba(255,45,45,0.3)',
            transition: 'all 0.2s',
          }}
        >
          {loading ? '⏳  LOCATING OPTIMAL HOSPITAL...' : '🚨  DISPATCH AMBULANCE'}
        </button>
      </form>
    </div>
  )
}