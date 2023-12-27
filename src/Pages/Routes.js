import React from 'react';
import Home from './Home/Home';
// import Contact from './Contact/Contact';
import { Routes, Route, Navigate } from 'react-router-dom';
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


// import axios from 'axios';

// import { API_URL } from '../api';

const ProtectedRoute = ({ children, isAuthenticated }) => {
    return isAuthenticated ? children : <Navigate to="/signin" replace />;
};

// ... Rest of your code

const Routing = ({ AboutUsData }) => {
    const isAuth = useSelector(state => !!state.userId);

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path='/signin' element={<SignIn />} />
            <Route 
                path="/profile" 
                element={
                    <ProtectedRoute isAuthenticated={isAuth}>
                        <Profile />
                    </ProtectedRoute>
                }
            />
            <Route path="/thank-you" element={<SuccessPage />} />
            <Route path='/search' element={<Search />} />
            <Route path='/tutor/:tutorId' element={<TutorView />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
                path="/about" 
                element={<AboutUs AboutUsData={AboutUsData} />}
            />
            <Route 
                path="/dashboard"
                element={
                    <ProtectedRoute isAuthenticated={isAuth}>
                        <DashBoard />
                    </ProtectedRoute>
                }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default Routing;