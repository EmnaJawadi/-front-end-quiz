import React from 'react';

export default function QuestionCard({ question, onAnswer }) {
  const options = [question.option1, question.option2, question.option3, question.option4];

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      padding: '30px',
      borderRadius: '20px',
      maxWidth: '600px',
      margin: '0 auto',
      boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
    }}>
      <h2 style={{ marginBottom: '30px' }}>{question.text}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        {options.map((opt, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            style={{
              padding: '15px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: 'none',
              borderRadius: '10px',
              color: '#333',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}