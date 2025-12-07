import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ 
      padding: '20px', 
      textAlign: 'center', 
      fontSize: '24px', 
      fontWeight: 'bold',
      textShadow: '0 2px 4px rgba(0,0,0,0.3)'
    }}>
      🎮 <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Quiz Game</Link>
    </nav>
  );
}