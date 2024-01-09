import React from 'react';
import Home from './Home/Home';
// import Contact from './Contact/Contact';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AboutUs from './AboutUs';
import SignUp from './Signup/SignUp';
import SignIn from './Signin/SignIn';
import SuccessPage from '../Components/SuccessPage/SuccessPage';
import Profile from './Profile/Profile';
import Search from './Search/Search';
import Contact from './Contact/Contact';
import TutorView from './TutorView/TutorView';
import DashBoard from './Dashboard/Dashboard';
import { useSelector } from 'react-redux';
import Billing from './Billing/Billing';

// import axios from 'axios';

// import { API_URL } from '../api';

const ProtectedRoute = ({ children, isAuthenticated, redirect }) => {
  return isAuthenticated ? children : <Navigate to={{ pathname: '/signin', search: `?redirect=${redirect}` }} replace />;
};

// ... Rest of your code

const Routing = () => {
  // const cookieValue = Cookies.get('token');
  const isAuth = useSelector(state => !!state.main.userId);
  const location = useLocation()
  const currentURL = location.pathname + location.search;


  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path='/signin' element={<SignIn />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute isAuthenticated={isAuth} redirect={currentURL}>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="/thank-you" element={<SuccessPage />} />
      <Route path='/search' element={<Search />} />
      <Route path='/tutor/:tutorId' element={<TutorView />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<AboutUs />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAuthenticated={isAuth} redirect={currentURL}>
            <DashBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/billing"
        element={
          <ProtectedRoute isAuthenticated={isAuth} redirect={currentURL}>
            <Billing />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default Routing;