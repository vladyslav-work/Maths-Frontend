import React, { useEffect, useState, useRef } from 'react';
import Logo from '../../assets/mathsteacherLogo.svg';
import { Link } from 'react-router-dom';
import './navbar.css';
import { useSelector } from 'react-redux';
// import userAvatar from '../../assets/User-avatar.svg.png'

const Navbar = () => {
    const defaultAvatar = 'url(/assets/User-avatar.svg.png)'
    const isAuth = useSelector(state => state.main.userId)
    const profile = useSelector(state => state.main.profile)

    const [menuOpen, setMenuOpen] = useState(false);


    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const profileMenuRef = useRef(null);

    useEffect(() => {
        // Attach event listener to document body for clicking outside the profileMenu
        const handleOutsideClick = (event) => {
            console.log('outside');
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setShowProfileMenu(false);
            }
        };

        document.body.addEventListener('click', handleOutsideClick);

        return () => {
            document.body.removeEventListener('click', handleOutsideClick);
        };
    }, []);

    const handleClick = () => {
        console.log(showProfileMenu);
        setShowProfileMenu(!showProfileMenu);
      };

    const logout = () => { }
    return (
        <div className="navbar" id="navbar">
            <div className="logo" id="logo">
                <Link to="/">
                    <img src={Logo} alt="Logo" height={70} />
                </Link>
            </div>

            <div className="nav-container">
                <ul className="top-nav-container" style={{ display: isAuth ? 'none' : 'flex' }}>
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
                        <Link className="pink" to="/profile">
                            Profile
                        </Link>
                    </li>
                    <li className='profile' onClick={handleClick} ref={profileMenuRef}>
                        <span className='name'><strong>Nicholas teacher</strong></span>
                        <div className='avatar' style={{ backgroundImage: profile?.avatar ?? defaultAvatar }}></div>
                        {showProfileMenu && (<div className="profile-menu" >
                            <ul>
                                <li>Vladyslav M.</li>
                                <hr />
                                <li><Link to="/dashboard">Dashboard</Link></li>
                                <li><Link to="/my_profile">My Tutor Profile</Link></li>
                                <hr />
                                <li><Link>Logout</Link></li>
                            </ul>
                        </div>)}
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
                        <Link className="pink" to="/search" onClick={() => setMenuOpen(!menuOpen)}>
                            Find math tutor
                        </Link>
                    </li>
                    <li>
                        <Link className="pink" to="/contact" onClick={() => setMenuOpen(!menuOpen)}>
                            Contact us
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
                        <Link className="pink" to="/signin" onClick={() => setMenuOpen(!menuOpen)}>
                            Sign in
                        </Link>
                    </li>
                </ul>
            </div>

        </div>
    );
};

export default Navbar;
