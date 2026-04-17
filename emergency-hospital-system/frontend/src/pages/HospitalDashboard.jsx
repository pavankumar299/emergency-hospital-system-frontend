import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

export default function HospitalDashboard() {
  const [alerts, setAlerts] = useState([])
  const [connected, setConnected] = useState(false)
  const hospitalId = '69b592ffd897db2d64580bf8'

  useEffect(() => {
    const socket = io('http://localhost:5000', { transports: ['websocket', 'polling'] })
    socket.on('connect', () => { setConnected(true); socket.emit('join_hospital', hospitalId) })
    socket.on('connect_error', () => setConnected(false))
    socket.on('incoming_alert', (data) => {
      setAlerts((prev) => [{ ...data, id: Date.now() }, ...prev])
    })
    return () => socket.disconnect()
  }, [])

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)',
        padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '8px',
            background: 'rgba(30,144,255,0.15)', border: '1px solid rgba(30,144,255,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px'
          }}>🏥</div>
          <div>
            <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '18px', letterSpacing: '0.05em' }}>
              HOSPITAL DASHBOARD
            </div>
            <div style={{ fontSize: '11px', color: '#8892a4', letterSpacing: '0.1em' }}>INCOMING ALERT MONITOR</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span className={`badge ${connected ? 'badge-green' : 'badge-red'} ${connected ? 'pulse' : ''}`}>
            {connected ? '● CONNECTED' : '● OFFLINE'}
          </span>
          {alerts.length > 0 && (
            <span className="badge badge-amber">{alerts.length} ALERTS</span>
          )}
          <a href="/" style={{
            padding: '8px 16px', borderRadius: '8px', fontSize: '13px',
            background: 'rgba(255,45,45,0.1)', border: '1px solid rgba(255,45,45,0.3)',
            color: '#ff6b6b', textDecoration: 'none', fontWeight: 500
          }}>← Dispatch Center</a>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
        {alerts.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '80px 40px',
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.4 }}>🏥</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: '20px', fontWeight: 600, color: '#4a5568', letterSpacing: '0.05em' }}>
              NO INCOMING ALERTS
            </div>
            <div style={{ fontSize: '13px', color: '#4a5568', marginTop: '8px' }}>
              Monitoring dispatch system for incoming emergencies...
            </div>
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="fade-in" style={{
              background: 'rgba(255,45,45,0.05)',
              border: '1px solid rgba(255,45,45,0.3)',
              borderRadius: '12px', padding: '20px', marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <span className="badge badge-red" style={{ marginBottom: '8px' }}>🚨 INCOMING</span>
                  <div style={{ fontFamily: 'Rajdhani', fontSize: '22px', fontWeight: 700, color: '#ff6b6b', letterSpacing: '0.05em' }}>
                    {alert.emergencyType?.toUpperCase().replace('_', ' ')}
                  </div>
                </div>
                <button style={{
                  padding: '8px 18px', borderRadius: '8px', border: 'none',
                  background: 'rgba(0,214,143,0.15)', color: '#00d68f',
                  cursor: 'pointer', fontWeight: 600, fontSize: '13px',
                  border: '1px solid rgba(0,214,143,0.3)'
                }}>
                  ✓ Acknowledge
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {alert.eta && (
                  <div style={{ background: 'var(--bg-card)', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontSize: '11px', color: '#8892a4' }}>ETA</div>
                    <div style={{ fontSize: '22px', fontWeight: 700, color: '#ffb700', fontFamily: 'Rajdhani' }}>{alert.eta} min</div>
                  </div>
                )}
                <div style={{ background: 'var(--bg-card)', borderRadius: '8px', padding: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#8892a4' }}>Required Unit</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#e8eaf0', textTransform: 'capitalize', marginTop: '2px' }}>
                    {alert.requiredUnit?.replace('_', ' ')}
                  </div>
                </div>
                <div style={{ background: 'var(--bg-card)', borderRadius: '8px', padding: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#8892a4' }}>Patient Coords</div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#60a5fa', marginTop: '2px' }}>
                    {alert.patientLocation?.lat?.toFixed(3)}, {alert.patientLocation?.lng?.toFixed(3)}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}