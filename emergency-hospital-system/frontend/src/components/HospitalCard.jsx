export default function HospitalCard({ hospital, isBest, rank, distance }) {
  return (
    <div style={{
      background: isBest ? 'rgba(0,214,143,0.05)' : 'var(--bg-card)',
      border: `1px solid ${isBest ? 'rgba(0,214,143,0.3)' : 'var(--border)'}`,
      borderRadius: '10px', padding: '16px', marginBottom: '10px',
      transition: 'all 0.2s',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ flex: 1 }}>
          {isBest && <span className="badge badge-green" style={{ marginBottom: '8px', display: 'inline-flex' }}>⭐ Best Match</span>}
          {rank && !isBest && (
            <span style={{ fontSize: '11px', color: '#4a5568', fontWeight: 600 }}>#{rank}</span>
          )}
          <div style={{ fontWeight: 600, fontSize: '15px', color: '#e8eaf0', marginTop: isBest ? '6px' : '2px' }}>
            {hospital.name}
          </div>
          <div style={{ fontSize: '12px', color: '#8892a4', marginTop: '3px' }}>
            📍 {hospital.address}
          </div>
        </div>
        {distance && (
          <div style={{
            textAlign: 'right', padding: '6px 12px',
            background: 'rgba(255,183,0,0.1)', border: '1px solid rgba(255,183,0,0.25)',
            borderRadius: '8px', marginLeft: '10px'
          }}>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#ffb700', fontFamily: 'Rajdhani' }}>{distance}</div>
            <div style={{ fontSize: '10px', color: '#8892a4' }}>km away</div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
        <div style={{ background: 'rgba(255,45,45,0.08)', borderRadius: '6px', padding: '8px 10px' }}>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>ICU Beds</div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#ff6b6b', fontFamily: 'Rajdhani' }}>{hospital.icuBeds}</div>
        </div>
        <div style={{ background: 'rgba(30,144,255,0.08)', borderRadius: '6px', padding: '8px 10px' }}>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>General Beds</div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#60a5fa', fontFamily: 'Rajdhani' }}>{hospital.generalBeds}</div>
        </div>
      </div>

      {hospital.phone && hospital.phone !== 'Not available' && (
        <div style={{ marginTop: '8px', fontSize: '12px', color: '#8892a4' }}>
          📞 {hospital.phone}
        </div>
      )}
    </div>
  )
}