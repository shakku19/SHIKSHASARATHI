import React, { useRef, useState } from 'react';
import NavButton from './NavButton';
import { Menu } from 'primereact/menu';
import { Avatar } from 'primereact/avatar';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const [username, setUsername] = useState('Shakuntala');

  const items = [
    {
      label: 'Profile',
      icon: 'pi pi-user',
      command: () => navigate('/Profile') // Navigate to profile page
    },
    {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      command: () => {
        localStorage.clear();
        sessionStorage.clear();
        setUsername('');
        navigate('/LoginPage'); // Navigate to login page
      }
    }
  ];

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      padding: '20px 40px',
      background: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      justifyContent: 'space-between'
    }}>
      {/* Brand */}
      <span style={{
        fontWeight: 'bold',
        fontSize: '1.3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <i className="pi pi-compass" style={{
          fontSize: '1.5rem',
          background: 'linear-gradient(135deg, #ff6a6a, #4fd1c5)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }} />
        SHIKSHA SARATHI
      </span>

      {/* Nav Buttons */}
      <div style={{ display: 'flex', gap: '16px' }}>
        <NavButton text="Home" />
        <NavButton text="Aptitude Test" />
        <NavButton text="Explore Courses" />
        <NavButton text="Find Colleges" />
        <NavButton text="Govt Jobs" />
        <NavButton text="Timeline" />
      </div>

      {/* Right Section */}
      {username ? (
        <div style={{ position: 'relative' }}>
          <button
            onClick={(e) => menuRef.current.toggle(e)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#fff',
              border: '1px solid #53a6e4',
              borderRadius: '40px',
              padding: '8px 16px',
              fontWeight: 600,
              color: '#2a6ebf',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease-in-out'
            }}
          >
            <Avatar icon="pi pi-user" shape="circle" size="small" style={{ backgroundColor: '#53a6e4' }} />
            {username} <i className="pi pi-angle-down" style={{ marginLeft: '4px' }} />
          </button>
          <Menu
            model={items}
            popup
            ref={menuRef}
            style={{ minWidth: '180px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
        </div>
      ) : (
        <button
          onClick={() => navigate('/LoginPage')} // Navigate to login page
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#fff',
            border: '1px solid #53a6e4',
            borderRadius: '40px',
            padding: '8px 16px',
            fontWeight: 600,
            color: '#2a6ebf',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease-in-out'
          }}
        >
          <Avatar icon="pi pi-user" shape="circle" size="small" style={{ backgroundColor: '#53a6e4' }} />
          Login
        </button>
      )}
    </nav>
  );
};

export default Navbar;
