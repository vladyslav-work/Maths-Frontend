import React, { useState } from 'react'
import './home.css'
import headerImg from '.././../assets/headerImg.png'
import { Button, FormControl, Select, MenuItem, InputLabel } from '@mui/material'
import { SearchOutlined } from '@mui/icons-material'
const Home = () => {
  const [level, setLevel] = useState('');
  const [location, setLocation] = useState();
  const handleLevelChange = (e) => {
    setLevel(e.target.value)
  }
  const handleLocationChange = (e) => {
    setLocation(e.target.value)
  }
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
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
            <Button variant="contained" className='button'><SearchOutlined/> Search</Button>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Home