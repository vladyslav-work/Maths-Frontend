import React, { useState } from 'react'
import './home.css'
import headerImg from '.././../assets/headerImg.png'
import { Button, FormControl, Select, MenuItem, InputLabel, TextField } from '@mui/material'
import { SearchOutlined } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import {setFilters} from '../../store/search'

const Home = () => {
  const dispatch = useDispatch()

  const [level, setLevel] = useState('');
  const [location, setLocation] = useState('');
  const [postcode, setPostcode] = useState('');
  const [postcodeError, setPostcodeError] = useState(false)
  const handleLevelChange = (e) => {
    setLevel(e.target.value)
  }
  const handleLocationChange = (e) => {
    setLocation(e.target.value)
  }
  const navigate = useNavigate();
  const search = () => {
    const defaultFilters = {
      level: -1,
      distance: 30,
      gender: -1,
      online: false,
      faceToFace: false,
      range: [0, 100],
      postcode : '',
      loadSize : 1
    }
    if (level !== '') defaultFilters['level'] = parseInt(level)
    if (location !== '') {
      if (location === 0) {
        defaultFilters['online'] = true
      } else {
        defaultFilters['faceToFace'] = true
        defaultFilters['distance'] = 10 * (location - 1)
        if (postcode.trim() === '') {
          setPostcodeError(true)
          return
        } else {
          setPostcodeError(false)
          defaultFilters["postcode"] = postcode.trim()
        }
      }
    }
    dispatch(setFilters(defaultFilters))
    let params = new URLSearchParams();
    params.append('searching', true)
    navigate('/search?' + params.toString());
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
                value={level}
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
                value={location}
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
              <TextField id="outlined-basic" label="Postcode" variant="outlined" placeholder='Your postcode' value={postcode} onChange={(e) => setPostcode(e.target.value)} error={postcodeError}/>
            </FormControl>}
            <Button variant="contained" className='button' onClick={search}><SearchOutlined /></Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home