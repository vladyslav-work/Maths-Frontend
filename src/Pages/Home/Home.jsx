import React, { useState } from 'react'
import './home.css'
import headerImg from '.././../assets/headerImg.png'
import { Button, FormControl, Select, MenuItem, InputLabel, TextField } from '@mui/material'
import { SearchOutlined } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {setFilters} from '../../store/search'
import { getPositionFromPostcode } from '../../utils'
import SweetAlert from "sweetalert2"

const Home = () => {
  const dispatch = useDispatch()

  const [level, setLevel] = useState(-1);
  const [location, setLocation] = useState(-1);
  const [postcode, setPostcode] = useState('');
  const [postcodeError, setPostcodeError] = useState(false)
  const handleLevelChange = (e) => {
    setLevel(e.target.value)
  }
  const handleLocationChange = (e) => {
    setLocation(e.target.value)
  }
  const navigate = useNavigate();
  const search = async () => {
    const defaultFilters = {
      level: -1,
      distance: 30,
      gender: -1,
      isOnline: -1,
      price: [0, 100],
      postcode : '',
      latitude: -1,
      longitude: -1,
      loadSize : 1
    }
    if (level > -1) defaultFilters['level'] = parseInt(level)
    if (location > -1) {
      if (location === 0) {
        defaultFilters['isOnline'] = 1
      } else {
        defaultFilters['isOnline'] = 0
        defaultFilters['distance'] = 10 * (location - 1)
        if (postcode.trim() === '') {
          setPostcodeError(true)
          return
        } else {
          setPostcodeError(false)
          defaultFilters["postcode"] = postcode.trim()
          const isPostcodeValid = await getPositionFromPostcode(defaultFilters["postcode"])
          if (isPostcodeValid.ok < 1) {
            setPostcodeError(true)
            SweetAlert.fire({
              imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
              imageHeight: '100px',
              title: 'Oops...',
              text: 'Your postcode is not valid, please input valid postcode.',
              confirmButtonColor: '#0099FF',
            });
            return
          } else {
            defaultFilters['latitude'] = isPostcodeValid.position.latitude
            defaultFilters['longitude'] = isPostcodeValid.position.longitude
          }
        }
      }
    }
    dispatch(setFilters(defaultFilters))
    let filterParams = {};
    if (defaultFilters.level > -1) filterParams.level = level;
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

  return (
    <div className='header'>
      <div className="header-image">
        <img src={headerImg} alt='' />
      </div>
      <div className="header-container">
        <div className="header-content">
          <h1>Looking for a Maths Tutors</h1>
          <h2>Search out Maths Tutor's Directory</h2>
          <h4>Primary / 11+ Secondary / GCSE / A Level / University</h4>
          <div className='search-bar'>
            <FormControl className='select'>
              <InputLabel id="demo-simple-select-label">Maths Level</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={level < 0 ? '' : level}
                label="Maths Level"
                onChange={handleLevelChange}
              >
                <MenuItem value={0}>Maths(All)</MenuItem>
                <MenuItem value={1}>Maths(7+/11+)</MenuItem>
                <MenuItem value={2}>Maths(Primary)</MenuItem>
                <MenuItem value={3}>Maths(Secondary)</MenuItem>
                <MenuItem value={4}>Maths(GCSE)</MenuItem>
                <MenuItem value={5}>Maths(A-level)</MenuItem>
                <MenuItem value={6}>Maths(Degree/Adult)</MenuItem>
              </Select>
            </FormControl>
            <FormControl className='select'>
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
              <TextField label="Postcode" variant="outlined" placeholder='Your postcode' value={postcode} onChange={(e) => setPostcode(e.target.value)} error={postcodeError}/>
            </FormControl>}
            <Button variant="contained" className='button' onClick={search}><SearchOutlined /></Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home