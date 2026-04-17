export default function RouteNav({ route, hospital }) {
  if (!route) return null

  const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + hospital?.location?.lat + "," + hospital?.location?.lng

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: '10px', padding: '16px', marginBottom: '12px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>Road Distance</div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: '#ffb700', fontFamily: 'Rajdhani' }}>{route.distance}</div>
        </div>
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <div>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>ETA</div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: '#60a5fa', fontFamily: 'Rajdhani' }}>{route.duration}</div>
        </div>
      </div>
      <a href={mapsUrl} target="_blank" rel="noreferrer" style={{
        padding: '8px 16px', borderRadius: '8px', fontSize: '13px',
        background: 'rgba(30,144,255,0.1)', border: '1px solid rgba(30,144,255,0.3)',
        color: '#1e90ff', textDecoration: 'none', fontWeight: 500
      }}>
        Open in Maps →
      </a>
    </div>
  )
}