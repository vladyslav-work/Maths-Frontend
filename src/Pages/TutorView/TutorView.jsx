import React, { useEffect } from 'react';
import './TutorView.css';
import MainBox from './Components/MainBox';
import AboutBox from './Components/AboutBox';
import MessageBox from './Components/MessageBox';
import SocialLinksBox from './Components/SocialLinksBox';
import ControlBar from './Components/ControlBar';
import { useLocation, useParams } from 'react-router-dom';
import { getPositionFromPostcode } from '../../utils';
import SweetAlert from 'sweetalert2'
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, fetchTutors } from '../../store/search';

const TutorView = (props) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { tutorId } = useParams();
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const paramsLevel = params.get('level'),
      paramsIsOnline = params.get('option'),
      paramsDistance = params.get('distance'),
      paramsPrice = params.get('price'),
      paramsPostcode = params.get('postcode'),
      paramsGender = params.get('gender'),
      paramsExam = params.get('exam')
    let filterParams = {}
    if (paramsLevel && parseInt(paramsLevel) && parseInt(paramsLevel) > -1 && parseInt(paramsLevel) < 7)
      filterParams.level = parseInt(paramsLevel)
    if (paramsGender && parseInt(paramsGender) && parseInt(paramsGender) > -1 && parseInt(paramsGender) < 7)
      filterParams.gender = parseInt(paramsGender)
    if (paramsExam) {
      const exams = ['AQA', 'OCR', 'Edexcel', 'WJEC', 'CCEA', 'Other']
      if (exams.findIndex(paramsExam) > -1) filterParams.exam = paramsExam
    }
    if (paramsIsOnline && parseInt(paramsIsOnline) && parseInt(paramsIsOnline) > -1 && parseInt(paramsIsOnline) < 2)
      filterParams.isOnline = parseInt(paramsIsOnline)
    if (paramsDistance && parseInt(paramsDistance) && parseInt(paramsDistance) >= 0 && parseInt(paramsDistance) <= 30)
      filterParams.distance = parseInt(paramsDistance)
    if (paramsPrice) {
      let priceStringArray = paramsPrice.split(',').map(v => parseInt(v))
      let priceFilter = []
      priceFilter.push(
        (priceStringArray[0]
          && parseInt(priceStringArray[0])
          && parseInt(priceStringArray[0]) >= 0
          && parseInt(priceStringArray[0]) <= 30)
          ? parseInt(priceStringArray[0]) : 0
      )
      priceFilter.push(
        (priceStringArray[1]
          && parseInt(priceStringArray[1])
          && parseInt(priceStringArray[1]) >= 0
          && parseInt(priceStringArray[1]) <= 30)
          ? parseInt(priceStringArray[1]) : 0
      )
      if (priceFilter[0] > priceFilter[1]) {
        priceFilter = [priceFilter[1], priceFilter[0]]
      }
    }
    if (paramsPostcode) {
      try {
        let result = getPositionFromPostcode(paramsPostcode)
        if (result < 1) {
          SweetAlert.fire({
            imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
            imageHeight: '100px',
            title: 'Oops...',
            text: 'Your postcode is not valid, please use valid postcode.',
            confirmButtonColor: '#0099FF',
          });
          return
        }
        filterParams.latitude = result.position.latitude
        filterParams.longitude = result.position.longitude
      } catch (error) {
        SweetAlert.fire({
          imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
          imageHeight: '100px',
          title: 'Oops...',
          text: 'Your postcode is not valid, please use valid postcode.',
          confirmButtonColor: '#0099FF',
        });
        return
      }
      filterParams.level = parseInt(paramsLevel) || -1
      if (filterParams.level < -1 || filterParams.level > 6) filterParams.level = -1
    }
    if (filterParams.isOnline === 0 && !filterParams.latitude) {
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Please input your postcode',
        confirmButtonColor: '#0099FF',
      });
      return
    }
    dispatch(setFilters(filterParams))
    dispatch(fetchTutors(filterParams))
  }, [location, dispatch])
  const tutor = useSelector(state => state.search.results.find(teacher => teacher._id.toString() === tutorId.toString()))
  return (<>
    {tutor && <div className='tutor-view-container'>
      <ControlBar tutor={tutor}/>
      <div className='tutor-view-box'>
        <div className="left-container">
          <MainBox tutor={tutor} />
          <AboutBox tutor={tutor} />
        </div>
        <div className="right-container">
          <MessageBox tutor={tutor} />
          <SocialLinksBox tutor={tutor} />
        </div>
      </div>
    </div>}
  </>
  );
};

export default TutorView;
