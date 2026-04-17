import { useState } from 'react'
import EmergencyForm from '../components/EmergencyForm'
import HospitalCard from '../components/HospitalCard'
import HospitalMap from '../components/HospitalMap'
import RouteNav from '../components/RouteNav'
import AlertStatus from '../components/AlertStatus'
import { dispatchEmergency } from '../services/api'

export default function DispatcherView() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [patientCoords, setPatientCoords] = useState({ lat: null, lng: null })

  const handleDispatch = async (formData) => {
    setLoading(true)
    setError(null)
    setResult(null)
    setPatientCoords({ lat: formData.patientLat, lng: formData.patientLng })
    try {
      const res = await dispatchEmergency(formData)
      setResult(res.data)
    } catch (err) {
      setError('Dispatch failed. Check backend connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', padding: '0' }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(90deg, #0a0e1a 0%, #0f1628 100%)',
        borderBottom: '1px solid #1e2d45',
        padding: '16px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '8px',
            background: 'rgba(255,45,45,0.15)', border: '1px solid rgba(255,45,45,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
          }}>🚨</div>
          <div>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '0.05em', color: '#e8eaf0' }}>
              EMERGENCY DISPATCH
            </div>
            <div style={{ fontSize: '11px', color: '#8892a4', letterSpacing: '0.1em' }}>HOSPITAL ROUTING SYSTEM</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span className="badge badge-green pulse">● LIVE</span>
          <a href="/hospital" style={{
            padding: '8px 16px', borderRadius: '8px', fontSize: '13px',
            background: 'rgba(30,144,255,0.1)', border: '1px solid rgba(30,144,255,0.3)',
            color: '#1e90ff', textDecoration: 'none', fontWeight: 500
          }}>Hospital Dashboard →</a>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '32px 24px' }}>

        <EmergencyForm onDispatch={handleDispatch} loading={loading} />

        {error && (
          <div className="fade-in" style={{
            background: 'rgba(255,45,45,0.08)', border: '1px solid rgba(255,45,45,0.3)',
            borderRadius: '10px', padding: '14px 18px', marginTop: '16px',
            color: '#ff6b6b', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px'
          }}>
            ⚠️ {error}
          </div>
        )}

        {loading && (
          <div className="fade-in" style={{
            textAlign: 'center', padding: '48px',
            color: '#8892a4', fontSize: '14px'
          }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }} className="pulse">🔍</div>
            Scanning nearby hospitals and calculating optimal route...
          </div>
        )}

        {result && (
          <div className="fade-in" style={{ marginTop: '28px' }}>
            <AlertStatus alert={result.alert} hospital={result.bestHospital} />

            <div style={{
              display: 'grid', gridTemplateColumns: '380px 1fr',
              gap: '24px', marginTop: '24px'
            }}>
              {/* Left panel */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#8892a4', marginBottom: '12px', textTransform: 'uppercase' }}>
                  Best Match
                </div>
                <HospitalCard hospital={result.bestHospital} isBest={true} />

                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#8892a4', margin: '20px 0 12px', textTransform: 'uppercase' }}>
                  All Ranked Hospitals
                </div>
                {result.ranked.map((r, i) => (
                  <HospitalCard key={i} hospital={r.hospital} rank={i + 1} distance={r.distance} />
                ))}
              </div>

              {/* Right panel */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', color: '#8892a4', marginBottom: '12px', textTransform: 'uppercase' }}>
                  Route & Navigation
                </div>
                <RouteNav route={result.route} hospital={result.bestHospital} />
                <HospitalMap
                  hospital={result.bestHospital}
                  ranked={result.ranked}
                  patientLat={patientCoords.lat}
                  patientLng={patientCoords.lng}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}