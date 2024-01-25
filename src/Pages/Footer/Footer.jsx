import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';
const Footer = () => {
  var year = new Date().getFullYear();

  return (
    <div className="footer">
      <p>Copyright © 2023-{year} Math Teacher. All rights reserved.</p>
      <span style={{display: 'inline-flex', gap: '1rem'}}>
        <Link className="pink" to="/terms">
          Terms and Conditions
        </Link>
        <Link className="pink" to="/about">
          About us
        </Link>
      </span>
    </div>
  );
};

export default Footer;
