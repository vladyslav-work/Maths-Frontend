import React, { useState, useEffect, useCallback } from 'react'
import './home.css'
import { Button, FormControl, Select, MenuItem, InputLabel, /*TextField*/ } from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setFilters } from '../../store/search'
// import { getPositionFromPostcode } from '../../utils'
import SweetAlert from "sweetalert2"
import PhotoBox from './Components/PhotoBox'
import AcrossCard from './Components/AcrossCard'
import axios from 'axios'
import { API_URL } from '../../api'
import { setUser } from '../../store/main'
import { ReactComponent as UnderCurve } from '../../assets/images/undercurve.svg';

const Home = () => {
  const dispatch = useDispatch()

  const [level, setLevel] = useState(null);
  // const [location, setLocation] = useState(-1);
  // const [postcode, setPostcode] = useState('');
  // const [postcodeError, setPostcodeError] = useState(false)
  const handleLevelChange = (e) => {
    setLevel(e.target.value)
  }
  // const handleLocationChange = (e) => {
  //   setLocation(e.target.value)
  // }
  const navigate = useNavigate();
  const search = async () => {
    const defaultFilters = {
      level: null,
      distance: 3,
      gender: -1,
      isOnline: -1,
      is: -1,
      price: [0, 100],
      postcode: '',
      latitude: -1,
      longitude: -1,
      load: 1
    }
    if (level) defaultFilters['level'] = level
    // if (location > -1) {
    //   if (location === 0) {
    //     defaultFilters['isOnline'] = 1
    //   } else {
    //     defaultFilters['isOnline'] = 0
    //     defaultFilters['distance'] = 10 * (location - 1)
    //     if (postcode.trim() === '') {
    //       setPostcodeError(true)
    //       return
    //     } else {
    //       setPostcodeError(false)
    //       defaultFilters["postcode"] = postcode.trim()
    //       const isPostcodeValid = await getPositionFromPostcode(defaultFilters["postcode"])
    //       if (isPostcodeValid.ok < 1) {
    //         setPostcodeError(true)
    //         SweetAlert.fire({
    //           imageUrl: '/assets/error-icon.png',
    //           imageHeight: '100px',
    //           title: 'Oops...',
    //           text: 'Your postcode is not valid, please input valid postcode.',
    //           confirmButtonColor: '#0099FF',
    //         });
    //         return
    //       } else {
    //         defaultFilters['latitude'] = isPostcodeValid.position.latitude
    //         defaultFilters['longitude'] = isPostcodeValid.position.longitude
    //       }
    //     }
    //   }
    // }
    dispatch(setFilters(defaultFilters))
    let filterParams = {};
    if (defaultFilters.level) filterParams.level = level;
    if (defaultFilters.isOnline > -1) filterParams.option = defaultFilters.isOnline;
    if (defaultFilters.isOnline === 0) {
      filterParams.distance = defaultFilters.distance;
      filterParams.postcode = defaultFilters.postcode;
    }

    const params = new URLSearchParams(filterParams);
    const url = '/search?' + params.toString();
    console.log(url);
    navigate(url);
  };

  const verify = useCallback(async (token) => {
    axios.post(`${API_URL}/api/auth/verify`, { token }).then((response) => {
      SweetAlert.fire({
        // position: 'top-end',
        imageUrl: '/assets/success-icon.png',
        imageHeight: '100px',
        title: 'Success!',
        html: 'Your email verification succeeded.',
        // text: ' I will respond to you as soon as I can.   ---Meera Vasudeva---',
        width: 600,
        confirmButtonColor: '#0099FF',
        customClass: {
          icon: 'no-before-icon',
        },
      });
      dispatch(setUser(response.data))
    }).catch(err => {
      SweetAlert.fire({
        imageUrl: '/assets/error-icon.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: err.response?.message || 'Your verification code is not valid, please sign up again.',
        confirmButtonColor: '#0099FF',
      });
    }).finally(() => navigate('/'))
  }, [dispatch, navigate])

  const locationUrl = useLocation();
  useEffect(() => {
    
    const params = new URLSearchParams(locationUrl.search)
    const verifyToken = params.get('verify')
    console.log('verifyToken', verifyToken);
    if (verifyToken) {
      verify(verifyToken)
    }
  }, [locationUrl, verify])

  return (
    <div className='home-container'>
      <div className='main-card'>
        <div className='search-card'>
          <div className='main-title'>Looking for a Maths Tutor?</div>
          <div>
            <div className='sub-title'>Search our Maths Tutor Directory</div>
            <UnderCurve />
          </div>
          <div className='search-box'>
            <FormControl className='select'>
              <InputLabel id="demo-simple-select-label">Maths Level</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={level || ' '}
                label="Maths Level"
                onChange={handleLevelChange}
              >
                <MenuItem value=' '>Maths ( All )</MenuItem>
                <MenuItem value="7+/11+">Maths ( 7+/11+ )</MenuItem>
                <MenuItem value="Primary">Maths ( Primary )</MenuItem>
                <MenuItem value="Secondary">Maths ( Secondary )</MenuItem>
                <MenuItem value="GCSE">Maths ( GCSE )</MenuItem>
                <MenuItem value="A-level">Maths ( A-level )</MenuItem>
                <MenuItem value="Degree/Adult">Maths ( Degree/Adult )</MenuItem>
              </Select>
            </FormControl>
            {/* <FormControl className='select'>
              <InputLabel id="demo-simple-select-label">Location</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={location < 0 ? '' : location}
                label="Location"
                onChange={handleLocationChange}
              >
                <MenuItem value={0}>Online</MenuItem>
                <MenuItem value={1}>Current Location</MenuItem>
                <MenuItem value={2}>Within 10 miles</MenuItem>
                <MenuItem value={3}>Within 20 miles</MenuItem>
                <MenuItem value={4}>Within 30 miles</MenuItem>
              </Select>
            </FormControl>
            {parseInt(location) > 0 && <FormControl className='select'>
              <TextField label="Postcode" variant="outlined" placeholder='Your postcode' value={postcode} onChange={(e) => setPostcode(e.target.value)} error={postcodeError} />
            </FormControl>} */}
            <Button variant="contained" className='button' onClick={search}>Search
            </Button>
          </div>
          <div className='levels-box'><pre>11+     Primary     Secondary     GCSE     A Level     University</pre></div>
        </div>
        <PhotoBox />
      </div>
      <div className='description-card'>
        <div className='center'>
          <div className='title'>Boost your confidence with specialist maths tutor</div>
          <div className='content'>Maths Directory helps you to find private math tutors as your child progresses from primary school to secondary exams and right through to university. Our website only deals with expert maths tutors who will lift that grade, raise confidence and help you or your child to discover the joy of learning through their private tuition journey.</div>
        </div>
      </div>
      <AcrossCard />
    </div>
  )
}

export default Home