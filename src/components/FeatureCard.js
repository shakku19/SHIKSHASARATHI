import React from 'react';

const FeatureCard = ({ title, desc }) => {
  return React.createElement(
    'div',
    {
      style: {
        background: 'rgba(255,255,255,0.18)',
        padding: '28px 24px',
        borderRadius: '18px',
        width: '200px',
        color: '#fff',
        boxShadow: '0 2px 10px rgba(60, 180, 160, 0.09)'
      }
    },
    React.createElement(
      'h3',
      {
        style: {
          fontSize: '1.2rem',
          fontWeight: 700,
          marginBottom: '8px'
        }
      },
      title
    ),
    React.createElement(
      'p',
      {
        style: {
          fontSize: '1rem',
          fontWeight: 400,
          margin: 0
        }
      },
      desc
    )
  );
};

export default FeatureCard;
