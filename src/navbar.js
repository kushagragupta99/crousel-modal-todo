import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">PayEase</div>
      <ul className="nav-links">
        <li>Overview</li>
        <li>Transactions</li>
        <li>Reports</li>
        <li>Customers</li>
        <li>Balance</li>
      </ul>
      <div className="profile-icon">👤</div>
    </nav>
  );
};

export default Navbar;