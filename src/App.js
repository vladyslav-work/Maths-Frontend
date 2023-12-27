import './App.css';
import * as React from 'react';
import Footer from './Pages/Footer/Footer';
import Navbar from './Pages/Navbar/Navbar';
import Routing from './Pages/Routes';
import axios from 'axios';

import { API_URL } from './api';

function App() {
    const [ClassesData, setClassesData] = React.useState([]);
    const [CoursesData, setCoursesData] = React.useState([]);
    const [TeachersData, setTeachersData] = React.useState([]);
    const [ResourcesData, setResourcesData] = React.useState([]);
    const [classTimetable, setClassTimetable] = React.useState([]);
    const [timeTableTitle, setTimeTableTitle] = React.useState([]);
    const [TestimonialsData, setTestimonialsData] = React.useState([]);
    const [SettingsData, setSettingsData] = React.useState([]);
    const [aboutUsData, setAboutUsData] = React.useState([]);
    const [faqDetailsData, setFaqDetailsData] = React.useState([]);
    const [faqData, setFaqData] = React.useState([]);
    const [teamPageDetails, setTeamPageDetails] = React.useState({});
    const [GalleryData, setGalleryData] = React.useState([]);

    React.useEffect(() => {
        axios
            .get(`${API_URL}/api/about-us`)
            .then((res) => {
                console.log(res.data);
                setAboutUsData(res.data[0]);
            })
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="App">
            <nav>
                <Navbar />
            </nav>
            <main className="header-component">
                <Routing
                    ClassesData={ClassesData}
                    GalleryData={GalleryData}
                    CoursesData={CoursesData}
                    ResourcesData={ResourcesData}
                    TeachersData={TeachersData}
                    classTimetable={classTimetable}
                    TestimonialsData={TestimonialsData}
                    SettingsData={SettingsData}
                    TimeTableTitleData={timeTableTitle}
                    AboutUsData={aboutUsData}
                    faqDetailsData={faqDetailsData}
                    faqData={faqData}
                    teamPageDetails={teamPageDetails}
                />
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}

export default App;
