import React from 'react';
import Home from './Home/Home';
import Classes from '../Components/Classes/Classes';
import Timetable from '../Components/Timetable/Timetable';
import Courses from '../Components/Courses/Courses';
import Resources from '../Components/Resources/Resources';
import Testimonials from '../Components/Testimonials/Testimonials';
import Team from '../Components/Team/Team';
// import Contact from './Contact/Contact';
import { Routes, Route } from 'react-router-dom';
import ResourceDetailsCard from '../Components/Resources/DetailsCard/ResourceDetailsCard';
import ClassDetailsCard from '../Components/Classes/DetailsCard/ClassDetailsCard';
import CourseDetailsCard from '../Components/Courses/DetailsCard/CourseDetailsCard';
import TeamDetailsCard from '../Components/Team/DetailsCard/TeamDetailsCard';
import ClassDetailsTimetable from '../Components/Timetable/ClassDetailsTimetable/ClassDetailsTimetable';
import AboutUs from './AboutUs';
import Faq from '../Components/FAQ';
import SignUp from './Signup/SignUp';
import SignIn from './Signin/SignIn';
import Gallery from '../Components/Gallery/Gallery';
import SuccessPage from '../Components/SuccessPage/SuccessPage';
import Profile from './Profile/Profile';
import Search from './Search/Search';
import Contact from './Contact/Contact';
import TutorView from './TutorView/TutorView';
import DashBoard from './Dashboard/Dashboard';

// import axios from 'axios';

// import { API_URL } from '../api';

const Routing = ({
    ClassesData,
    CoursesData,
    ResourcesData,
    TeachersData,
    classTimetable,
    TestimonialsData,
    SettingsData,
    TimeTableTitleData,
    AboutUsData,
    faqDetailsData,
    faqData,
    GalleryData,
    teamPageDetails,
}) => {
    return (
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path='/signin' element={<SignIn />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/thank-you" element={<SuccessPage />} />
                <Route path='/search' element={<Search/>}/>
                <Route path='/tutor/:tutorId' element={<TutorView />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<AboutUs AboutUsData={AboutUsData} />} />
                <Route path='/dashboard' element={<DashBoard/>} />
            </Routes>
    );
};

export default Routing;
