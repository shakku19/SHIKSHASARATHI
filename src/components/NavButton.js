import React from 'react';

const NavButton = ({ text, onClick }) => {
  return React.createElement(
    'button',
    {
      style: {
        background: '#e6f0fa',
        border: 'none',
        borderRadius: '8px',
        padding: '8px 16px',
        fontWeight: 500,
        cursor: 'pointer',
        marginRight: '10px'
      },
      onClick
    },
    text
  );
};

export default NavButton;
