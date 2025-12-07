import React from 'react';
import avatarImg from '../assets/avatar.jpeg'; // Assurez-vous que l'image est bien dans assets

export default function Avatar() {
  return (
    <div className="avatar-container" style={{ margin: '20px auto', width: '250px' }}>
      <img 
        src={avatarImg} 
        alt="Gamer Avatar" 
        style={{ 
          width: '100%', 
          borderRadius: '15px', 
          boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
          border: '4px solid rgba(255,255,255,0.2)'
        }} 
      />
    </div>
  );
}