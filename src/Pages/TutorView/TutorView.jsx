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

  const showErrorMessage = (message) => {
    SweetAlert.fire({
      imageUrl: '/assets/error-icon.png',
      imageHeight: '100px',
      title: 'Oops...',
      text: message,
      confirmButtonColor: '#0099FF',
    });
  }

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filterParams = {};

    const getValidValue = (paramName, minValue, maxValue) => {
      const paramValue = params.get(paramName);
      if (paramValue && !Number.isNaN(parseInt(paramValue)) && parseInt(paramValue) >= minValue && parseInt(paramValue) <= maxValue) {
        return parseInt(paramValue);
      }
      return undefined;
    };

    const paramsLevel = params.get('level');
    if (paramsLevel) {
      filterParams.level = paramsLevel;
    }

    const paramsGender = getValidValue('gender', 0, 2);
    if (paramsGender !== undefined) {
      filterParams.gender = paramsGender;
    }

    const paramsExam = getValidValue('exam', 0, 5);
    if (paramsExam !== undefined) {
      filterParams.exam = paramsExam;
    }

    const paramsIsOnline = getValidValue('option', 0, 1);
    if (paramsIsOnline !== undefined) {
      filterParams.isOnline = paramsIsOnline;
    }

    const paramsDistance = getValidValue('distance', 0, 30);
    if (paramsDistance !== undefined) {
      filterParams.distance = paramsDistance;
    }

    const paramsPrice = params.get('price');
    if (paramsPrice) {
      const priceStringArray = paramsPrice.split(',').map(v => parseInt(v));
      const priceFilter = [
        (priceStringArray[0] && !Number.isNaN(parseInt(priceStringArray[0])) && parseInt(priceStringArray[0]) >= 0 && parseInt(priceStringArray[0]) <= 30)
          ? parseInt(priceStringArray[0])
          : 0,
        (priceStringArray[1] && !Number.isNaN(parseInt(priceStringArray[1])) && parseInt(priceStringArray[1]) >= 0 && parseInt(priceStringArray[1]) <= 30)
          ? parseInt(priceStringArray[1])
          : 0
      ];

      if (priceFilter[0] > priceFilter[1]) {
        priceFilter.reverse();
      }
    }

    const paramsPostcode = params.get('postcode');
    if (paramsPostcode) {
      try {
        const result = getPositionFromPostcode(paramsPostcode);
        if (result < 1) {
          showErrorMessage('Your postcode is not valid, please use a valid postcode.');
          return;
        }
        filterParams.latitude = result.position.latitude;
        filterParams.longitude = result.position.longitude;
      } catch (error) {
        showErrorMessage('Your postcode is not valid, please use a valid postcode.');
        return;
      }
    }

    if (filterParams.isOnline === 0 && !filterParams.latitude) {
      showErrorMessage('Please input your postcode.');
      return;
    }

    dispatch(setFilters(filterParams));
    dispatch(fetchTutors(filterParams));
  }, [location, dispatch]);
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
