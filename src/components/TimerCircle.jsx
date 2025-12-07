import React from 'react';

export default function TimerCircle({ current, total }) {
  return (
    <div style={{ 
      margin: '20px auto', 
      width: '60px', 
      height: '60px', 
      borderRadius: '50%', 
      border: '4px solid #00d2ff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      fontWeight: 'bold'
    }}>
      {current}/{total}
    </div>
  );
}