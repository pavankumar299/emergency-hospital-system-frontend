export default function AlertStatus({ alert, hospital }) {
  if (!alert) return null
  return (
    <div className="fade-in" style={{
      background: 'rgba(0,214,143,0.05)',
      border: '1px solid rgba(0,214,143,0.25)',
      borderRadius: '12px', padding: '20px',
      display: 'flex', alignItems: 'center', gap: '20px'
    }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: 'rgba(0,214,143,0.15)', border: '1px solid rgba(0,214,143,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '22px', flexShrink: 0
      }}>🔔</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '16px', color: '#00d68f', letterSpacing: '0.05em' }}>
          PRE-ALERT SENT TO HOSPITAL
        </div>
        <div style={{ fontSize: '13px', color: '#8892a4', marginTop: '4px' }}>
          {hospital?.name} has been notified — staff are preparing for arrival
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
        <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>Type</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#e8eaf0', textTransform: 'capitalize' }}>{alert.emergencyType?.replace('_', ' ')}</div>
        </div>
        <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>Unit</div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#e8eaf0', textTransform: 'capitalize' }}>{alert.requiredUnit?.replace('_', ' ')}</div>
        </div>
        <div style={{ textAlign: 'center', padding: '8px 14px', background: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '11px', color: '#8892a4' }}>Status</div>
          <span className="badge badge-green">{alert.status}</span>
        </div>
      </div>
    </div>
  )
}