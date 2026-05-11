import React from 'react'

// ── Loading Screen ─────────────────────────────────────────────────────────
 const Loading = () => (
  <div 
    style={{ background: '#080b0f', fontFamily: "'Space Grotesk', sans-serif" }}
    className="min-h-screen flex flex-col items-center justify-center gap-6">

    <div 
      className="flex items-center gap-3 mb-2">

      <div 
        style={{ background: 'linear-gradient(135deg,#e8441a,#ff6b35)', boxShadow: '0 0 32px rgba(232,68,26,0.35)' }}
        className="w-11 h-11 rounded-2xl flex items-center justify-center">
          <svg width="20" height="20"  viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"  strokeLinecap="round"  strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
          </svg>
      </div>

       <span 
         style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
         Coffee<span style={{ color: '#e8441a' }}>With</span>Code
       </span>
    </div>
    
    <div style={{ width: 48, height: 48, border: '3px solid #1a1f28', borderTopColor: '#e8441a', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <p style={{ color: '#3a4050', fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase' }}>Loading</p>
  </div>
)

export default Loading
