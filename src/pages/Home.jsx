import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { getCategories } from '../services/api';

export default function Home() {
  const [username, setUsername] = useState('');
  const [categories, setCategories] = useState([]);
  const [step, setStep] = useState(1); // 1 = Nom, 2 = Catégorie
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then(data => setCategories(data));
  }, []);

  const handleStart = () => {
    if (username.trim()) setStep(2);
  };

  const selectCategory = (catId) => {
    navigate('/quiz', { state: { username, categoryId: catId } });
  };

  return (
    <div className="fade-in" style={{ textAlign: 'center', marginTop: '50px' }}>
      <Avatar />
      
      {step === 1 ? (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '30px' }}>
          <input 
            type="text" 
            placeholder="Votre nom..." 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              padding: '12px 20px',
              borderRadius: '25px',
              border: 'none',
              outline: 'none',
              width: '200px'
            }}
          />
          <button 
            onClick={handleStart}
            style={{
              padding: '12px 25px',
              borderRadius: '25px',
              border: 'none',
              background: '#00d2ff',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Commencer
          </button>
        </div>
      ) : (
        <div className="fade-in">
          <h3>Choisissez un thème :</h3>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '600px', margin: '20px auto' }}>
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => selectCategory(cat.id)}
                style={{
                  padding: '15px 30px',
                  borderRadius: '15px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  background: 'rgba(0,0,0,0.2)',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}