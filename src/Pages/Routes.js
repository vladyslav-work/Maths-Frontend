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
//data
// import { ResourcesData } from './Resources/Resources'
// import { ClassesData } from './Classes/Classes';
// import { CoursesData } from './Courses/Courses';
import ChildProfileForm from '../Components/ChildProfileForm/ChildProfileForm';
import ClassDetailsTimetable from '../Components/Timetable/ClassDetailsTimetable/ClassDetailsTimetable';
import AboutUs from './AboutUs';
import Faq from '../Components/FAQ';
import SignUp from './Signup/SignUp';
import SignIn from './Signin/SignIn';
import Gallery from '../Components/Gallery/Gallery';
import SuccessPage from '../Components/SuccessPage/SuccessPage';
import Profile from './Profile/Profile';
import Search from './Search/Search';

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
                <Route exact path="/classes" element={<Classes ClassesData={ClassesData} />} />
                <Route
                    path="/timetable"
                    element={
                        <Timetable classTimetable={classTimetable} SettingsData={SettingsData} timeTableTitleData={TimeTableTitleData} />
                    }
                />
                <Route path="/courses" element={<Courses CoursesData={CoursesData} />} />
                <Route path="/gallery" element={<Gallery ClassesData={GalleryData} />} />
                <Route path="/resources" element={<Resources ResourcesData={ResourcesData} />} />
                <Route path="/testimonials" element={<Testimonials TestimonialsData={TestimonialsData} />} />
                <Route path="/team" element={<Team TeachersData={TeachersData} teamPageDetails={teamPageDetails} />} />
                {/* <Route path="/contact" element={<Contact />} /> */}
                <Route path="/contact" element={<ChildProfileForm />} />
                
                <Route path="/about" element={<AboutUs AboutUsData={AboutUsData} />} />
                <Route path="/faq" element={<Faq faqDetailsData={faqDetailsData} faqData={faqData} />} />
                {/* <Route path="/about-banne-demo" element={<AboutBannerDemo faqDetailsData={faqDetailsData} />} /> */}
                {ResourcesData.map((d, key) => {
                    return <Route key={key} path={`/resources/${d?._id}`} element={<ResourceDetailsCard resource={d} />} />;
                })}

                {ClassesData.map((c, key) => {
                    return <Route key={key} path={`/classes/${c?._id}`} element={<ClassDetailsCard c={c} />} />;
                })}

                {ClassesData.map((c, key) => {
                    return <Route key={key} path={`/classes/details/${c?.title}`} element={<ClassDetailsTimetable c={c} />} />;
                })}

                {CoursesData.map((c, key) => {
                    return <Route key={key} path={`/courses/${c?._id}`} element={<CourseDetailsCard course={c} />} />;
                })}

                {TeachersData.map((t, key) => {
                    return <Route key={key} path={`/team/${t?._id}`} element={<TeamDetailsCard team={t} />} />;
                })}
            </Routes>
    );
};

export default Routing;
