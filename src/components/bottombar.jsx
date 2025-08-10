import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import "@fortawesome/fontawesome-free/css/all.min.css";

const BottomNav = ({ userId, activePage }) => {
  const navigate = useNavigate(); // Hook for navigation

  return (
    <div style={styles.navContainer}>
      <div style={styles.navItem} onClick={() => navigate(`/home/${userId}`)}>
        <i className="fas fa-exclamation-circle" style={styles.icon}></i>
        <span style={styles.label}>Lost Items</span>
        {activePage === 'lost' && <span style={styles.underline}></span>}
      </div>
      <div style={styles.navItem} onClick={() => navigate(`/found/${userId}`)}>
        <i className="fas fa-check-circle" style={styles.icon}></i>
        <span style={styles.label}>Found Items</span>
        {activePage === 'found' && <span style={styles.underline}></span>}
      </div>
    </div>
  );
};

const styles = {
  navContainer: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#fc7633",
    padding: "10px 0",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    boxShadow: "0 -2px 5px rgba(0, 0, 0, 0.2)",
  },
  navItem: {
    flex: 1,
    textAlign: "center",
    color: "white",
    cursor: "pointer",
    position: "relative", // Position relative for the underline
  },
  underline: {
    position: "absolute",
    bottom: "-3px", // Adjust this value to position the underline
    left: "50%", // Center the underline
    transform: "translateX(-50%)", // Center the underline
    width: "30%", // Adjust the width of the underline
    height: "2px", // Height of the underline
    backgroundColor: "white", // Color of the underline
  },
  icon: {
    fontSize: "24px",
  },
  label: {
    display: "block",
    fontSize: "12px",
  },
};

export default BottomNav;