import React from 'react';
import logo from '../images/Voting-logo.jpg'; // Adjust path as needed
import profilePic from '../images/profile.avif'; // Adjust path as needed
import { FaSignOutAlt } from 'react-icons/fa';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 30px',
    background: 'linear-gradient(90deg, #4e54c8, #8f94fb)',
    color: 'white',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  collegeLogo: {
    height: '50px',
    marginRight: '15px',
  },
  collegeName: {
    fontSize: '24px',
    fontWeight: 'bold',
    fontFamily: 'vedare',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  profilePic: {
    height: '40px',
    width: '40px',
    borderRadius: '50%',
    marginRight: '10px',
  },
  adminName: {
    marginRight: '10px',
    fontSize: '18px',
  },
  logoutIcon: {
    fontSize: '22px',
    cursor: 'pointer',
    transition: 'transform 0.2s ease',
  },
};

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.headerLeft}>
        <img src={logo} alt="College Logo" style={styles.collegeLogo} />
        <h1 style={styles.collegeName}>iVOTE360</h1>
      </div>
      <div style={styles.headerRight}>
        <img src={profilePic} alt="Admin Profile" style={styles.profilePic} />
        <span style={styles.adminName}>Admin</span>
        
      </div>
    </header>
  );
};

export default Header;
