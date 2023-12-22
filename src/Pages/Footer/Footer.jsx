import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';
const Footer = () => {
    var year = new Date().getFullYear();

    return (
        <div className="footer">
            <p>Copyright © 2014-{year} Math Teacher. All rights reserved.</p>
            <Link className="pink" to="/about">
                About us
            </Link>
        </div>
    );
};

export default Footer;
