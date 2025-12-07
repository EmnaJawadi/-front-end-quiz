import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return null;

  return (
    <div className="fade-in" style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Partie terminée !</h1>
      <h2>Bravo {state.username}</h2>
      
      <div style={{ 
        fontSize: '60px', 
        fontWeight: 'bold', 
        margin: '20px 0',
        textShadow: '0 0 20px rgba(255,255,255,0.5)' 
      }}>
        {state.score} / {state.total}
      </div>

      <button 
        onClick={() => navigate('/')}
        style={{
          padding: '15px 40px',
          borderRadius: '30px',
          border: 'none',
          background: '#00d2ff',
          color: 'white',
          fontSize: '20px',
          cursor: 'pointer',
          marginTop: '30px'
        }}
      >
        Rejouer
      </button>
    </div>
  );
}