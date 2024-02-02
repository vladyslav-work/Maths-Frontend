import React, { useEffect, useState, useRef } from "react";
import { ReactComponent as Logo } from "../../assets/logo.svg";
import { Link } from "react-router-dom";
import "./navbar.css";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/main";
import { initProfile } from "../../store/setProfile";
import { Badge } from "@mui/material";
import { API_URL } from "../../api";
// import userAvatar from '../../assets/User-avatar.svg.png'

const Navbar = () => {
  const isAuth = useSelector((state) => !!state.main.userId);
  const { firstName, lastName } = useSelector((state) => state.main);
  const {
    avatar,
    gender
  } = useSelector((state) => state.profile.user);
  const unreadMessageCount = useSelector(
    (state) => state.profile.messages.filter((message) => !message.read).length
  );
  const fullName = isAuth
    ? `${firstName.charAt(0).toUpperCase() + firstName.slice(1)} ${
        lastName.length > 0 ? lastName.charAt(0).toUpperCase() + "." : ""
      }`
    : "";
  const maleAvatar = "/assets/image/user/male.png";
  const femaleAvatar = "/assets/image/user/female.png";
  const userAvatar = "/assets/image/user/User-avatar.svg.png";

  const defaultAvatar =
    gender === 1 ? femaleAvatar : gender === 0 ? maleAvatar : userAvatar;
  const [menuOpen, setMenuOpen] = useState(false);

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    // Attach event listener to document body for clicking outside the profileMenu
    const handleOutsideClick = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };

    document.body.addEventListener("click", handleOutsideClick);

    return () => {
      document.body.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  const handleClick = () => {
    console.log(showProfileMenu);
    setShowProfileMenu(!showProfileMenu);
  };
  const dispatch = useDispatch();
  const logoutHandle = () => {
    dispatch(logout());
    dispatch(initProfile());
  };
  return (
    <div className="navbar" id="navbar">
      <div className="logo" id="logo">
        <Link to="/">
          <Logo style={{ height: "50px" }} />
        </Link>
      </div>

      <ul className="nav-container">
        <li>
          <Link className="nav-item link" to="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="nav-item link" to="/search">
            Find maths tutor
          </Link>
        </li>
        <li>
          <Link className="nav-item link" to="/contact">
            Contact us
          </Link>
        </li>
        {isAuth ? (
          <li className="profile" onClick={handleClick} ref={profileMenuRef}>
            <span className="name">
              <strong>Nicholas teacher</strong>
            </span>
            <div
              className="avatar"
              style={{
                backgroundImage: `url(${
                  avatar ? `${API_URL}${avatar}` : defaultAvatar
                })`,
              }}
            ></div>
            {showProfileMenu && (
              <div className="profile-menu">
                <ul>
                  <li>
                    <Link to="/dashboard" className="link">
                      {fullName}
                    </Link>
                  </li>
                  <hr />
                  <li>
                    <Link to="/dashboard" className="link">
                      {unreadMessageCount > 0 ? (
                        <Badge badgeContent={unreadMessageCount} color="error">
                          Dashboard
                        </Badge>
                      ) : (
                        "Dashboard"
                      )}
                    </Link>
                  </li>
                  <li>
                    <Link to="/billing">Subscription</Link>
                  </li>
                  <li>
                    <Link
                      to="/"
                      onClick={() => {
                        logoutHandle();
                      }}
                      className="link"
                    >
                      Logout
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>
        ) : (
          <>
            <li>
              <Link className="nav-item link sign-in" to="/signin">
                Sign in
              </Link>
            </li>
            <li>
              <Link className="nav-item join" to="/signup">
                Join maths directory
              </Link>
            </li>
          </>
        )}
      </ul>

      {/* Mobile menu  */}
      <div className={"right " + (menuOpen && "active")}>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="line1"></span>
          <span className="line2"></span>
          <span className="line3"></span>
        </div>
      </div>

      <div className={"menu " + (menuOpen && "active")}>
        <ul>
          {isAuth && (
            <li className="full-name">
              <Link
                className="nav-item link"
                to="/dashboard"
                onClick={() => setMenuOpen(!menuOpen)}
                style={{ display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div
                  className="avatar"
                  style={{
                    backgroundImage: `url(${
                      avatar ? `${API_URL}${avatar}` : defaultAvatar
                    })`,
                    display: "inline-block",
                    justifyContent: "flex-start",
                  }}
                ></div>{" "}
                {fullName}
              </Link>
            </li>
          )}
          <li>
            <Link
              className="nav-item link"
              to="/"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Home
            </Link>
          </li>
          {isAuth && (
            <>
              <li>
                  <Link
                    className="nav-item link"
                    to="/dashboard"
                    onClick={() => setMenuOpen(!menuOpen)}
                  >
                    <span>
                      {unreadMessageCount > 0 ? (
                        <Badge badgeContent={unreadMessageCount} color="error">
                          Dashboard
                        </Badge>
                      ) : (
                        "Dashboard"
                      )}
                    </span>
                  </Link>
              </li>
              <li>
                <Link
                  className="nav-item"
                  to="/billing"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <span>Subscription</span>
                </Link>
              </li>
            </>
          )}
          <li>
            <Link
              className="nav-item link"
              to="/search"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Find math tutor
            </Link>
          </li>
          <li>
            <Link
              className="nav-item link"
              to="/contact"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Contact us
            </Link>
          </li>
        </ul>
        <ul>
          {isAuth ? (
            <li>
              <Link
                className="nav-item link"
                to="/"
                onClick={() => {
                  setMenuOpen(!menuOpen);
                  logoutHandle();
                }}
              >
                Log out
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link
                  className="nav-item link"
                  to="/signup"
                  onClick={() => {
                    setMenuOpen(!menuOpen);
                  }}
                >
                  Join Directory
                </Link>
              </li>
              <li>
                <Link
                  className="nav-item link"
                  to="/signin"
                  onClick={() => {
                    setMenuOpen(!menuOpen);
                  }}
                >
                  Sign in
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
