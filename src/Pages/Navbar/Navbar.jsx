import React, { useState } from 'react';
import Logo from '../../assets/mathsteacherLogo.svg';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const logout = () => {}
    return (
        <div className="navbar" id="navbar">
            <div className="logo" id="logo">
                <Link to="/">
                    <img src={Logo} alt="Logo" height={70} />
                </Link>
            </div>

            <div className="nav-container">
                <ul className="top-nav-container">
                    <li>
                        <Link className="pink" to="/signup">
                            Join Directory
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/signin">
                            Sign in
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" onClick={logout}>
                            Log out
                        </Link>
                    </li>
                </ul>
                <ul className="bottom-nav-container">
                    <li>
                        <Link className="pink" to="/">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/search">
                            Find maths tutor
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/contact">
                            Contact us
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/services">
                            Use our services
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/profile">
                            Profile
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Mobile menu  */}
            <div className={'right ' + (menuOpen && 'active')}>
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    <span className="line1"></span>
                    <span className="line2"></span>
                    <span className="line3"></span>
                </div>
            </div>

            <div className={'menu ' + (menuOpen && 'active')}>
                <ul>
                    <li>
                        <Link className="pink" to="/" onClick={() => setMenuOpen(!menuOpen)}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/team" onClick={() => setMenuOpen(!menuOpen)}>
                            Find math tutor
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/contact" onClick={() => setMenuOpen(!menuOpen)}>
                            Contact us
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/services" onClick={() => setMenuOpen(!menuOpen)}>
                            Use our services
                        </Link>
                    </li>
                </ul>
                <ul>
                    <li>
                        <Link className="pink" to="/signup" onClick={() => setMenuOpen(!menuOpen)}>
                            Join directory
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/contact-us" onClick={() => setMenuOpen(!menuOpen)}>
                            Sign in
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
