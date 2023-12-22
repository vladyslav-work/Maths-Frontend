import React, { useState } from 'react';
import './Search.css';
import { FormControl, InputLabel, Select, MenuItem, Box, FormGroup, FormControlLabel, Checkbox, FormLabel, Slider, Pagination, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import { Search as SearchIcon } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { setGender, setInPerson, setLevel, setLocation, setOnLine, setRange, setPage } from '../../store/search';
import TutorBox from '../../Components/TutorBox/TutorBox';

const Search = () => {
  const dispatch = useDispatch();
  const { filters, page, resultCount, results } = useSelector(state => state.search)
  const { level, gender, location, onLine, inPerson, range } = filters

  const resultText = resultCount === 0 ? 'No Tutor' : `${resultCount} Tutor${resultCount === 1 ? '' : 's'}`

  const marks = [
    {
      value: 0,
      label: '\u00A30',
    },
    {
      value: range[0],
      label: '\u00A3' + range[0],
    },
    {
      value: range[1],
      label: '\u00A3' + range[1],
    },
    {
      value: 100,
      label: '\u00A3100',
    },
  ];
  if (range[0] < 10) marks.shift()
  if (range[1] > 90) marks.pop()
  function valuetext(value) {
    return `\u00A3${value}`;
  }
  const minDistance = 0
  const setNewRange = (event, newRange, activeThumb) => {
    if (!Array.isArray(newRange)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(setRange([Math.min(newRange[0], range[1] - minDistance), range[1]]));
    } else {
      dispatch(setRange([range[0], Math.max(newRange[1], range[0] + minDistance)]));
    }
  }

  return (
    <div className='search-container'>
      <div className='filter-box'>
        <div className="box">
          <div className="search-box">
            <h2>Filter Options</h2>
            <Box
              component="form"
              onSubmit={null}
              sx={{
                '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
                '& .captcha': { m: 1, mt: 2 },
                '& .heading': { m: 1, textAlign: 'center' },
              }}
              noValidate
              autoComplete="off"
            >
              <div style={{ width: '100%' }} className='sub-search-box'>
                <div style={{ width: '100%' }} className='name-box'>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Math Level</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      defaultValue={-1}
                      value={level}
                      label="Math Level"
                      onChange={(e) => dispatch(setLevel(parseInt(e.target.value)))}
                    >
                      <MenuItem value={-1}>All Levels</MenuItem>
                      <MenuItem value={0}>Maths(All)</MenuItem>
                      <MenuItem value={1}>Maths(7+/11+)</MenuItem>
                      <MenuItem value={2}>Maths(Primary)</MenuItem>
                      <MenuItem value={3}>Maths(Secondary)</MenuItem>
                      <MenuItem value={4}>Maths(GCSE)</MenuItem>
                      <MenuItem value={5}>Maths(A-level)</MenuItem>
                      <MenuItem value={6}>Maths(Degree/Adult)</MenuItem>
                    </Select>
                  </FormControl>
                </div>
                <div style={{ width: '100%' }} className='name-box'>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Location</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      defaultValue={-1}
                      value={location}
                      label="Math Level"
                      onChange={(e) => dispatch(setLocation(parseInt(e.target.value)))}
                    >
                      <MenuItem value={-1}>Any Location</MenuItem>
                      <MenuItem value={0}>Location - 1</MenuItem>
                      <MenuItem value={1}>Location - 2</MenuItem>
                      <MenuItem value={2}>Location - 3</MenuItem>
                    </Select>
                  </FormControl>
                </div>
                <div style={{ width: '100%' }} className='name-box'>
                  <FormControl fullWidth>
                    <InputLabel id="demo-simple-select-label">Gender</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={gender}
                      defaultValue={-1}
                      label="Gender"
                      onChange={(e) => dispatch(setGender(parseInt(e.target.value)))}
                    >
                      <MenuItem value={-1}>Any Gender</MenuItem>
                      <MenuItem value={0}>Female</MenuItem>
                      <MenuItem value={1}>Male</MenuItem>
                      <MenuItem value={2}>Other</MenuItem>
                    </Select>
                  </FormControl>
                </div>
              </div>
              <div style={{ width: '100%' }} className='sub-search-box'>
              <div style={{ width: '100%' }} className='name-box'>
                <FormGroup row style={{ display: 'flex', justifyContent: "space-between", width: '100%' }}>
                  <FormControlLabel control={<Checkbox checked={onLine} onChange={(e) => dispatch(setOnLine(e.target.checked))} />} label="Online" />
                  <FormControlLabel control={<Checkbox checked={inPerson} onChange={(e) => dispatch(setInPerson(e.target.checked))} />} label="Face To Face" />
                </FormGroup>
              </div>
              <div style={{ width: '100%' }} className='name-box'>
                <FormControl className='name-box'>
                  {/* <FormLabel id="price-range">Your pricing range : {valuetext(range[0])} ~ {valuetext(range[1])}</FormLabel> */}
                  <Slider
                    getAriaLabel={() => 'Minimum distance'}
                    value={range}
                    onChange={setNewRange}
                    valueLabelDisplay="auto"
                    getAriaValueText={valuetext}
                    marks={marks}
                    disableSwap
                    aria-labelledby="price-range"
                  />
                </FormControl>
              </div>
              <span style={{ width: '100%' }} className='name-box'>
                <Button
                  type="button"
                  variant="contained"
                  size="large"
                  style={{ flex: 1 }}
                  sx={{ backgroundColor: '#ff0000bb', ':hover': { bgcolor: '#ff0000aa' } }}
                  onClick={() => {
                    dispatch(setLocation(-1))
                    dispatch(setLevel(-1))
                    dispatch(setGender(-1))
                  }}
                >
                  Clear
                </Button>
              </span>
              </div>

              
            </Box>
          </div>
        </div>
      </div>
      <div className='result-box'>
        <div className='name-box'>
          <span>{resultText}</span>
          <Pagination count={Math.ceil(resultCount / 10)} shape="rounded" showFirstButton showLastButton page={page} onChange={(e, v) => dispatch(setPage(v))} siblingCount={0} className='up-pagination' />
        </div>
        <div className='search-box'>
          {results.map((tutor, index) => (<TutorBox key={index} tutor={tutor} />))}
        </div>
        <div className='pagination-box'>
          <Pagination count={Math.ceil(resultCount / 10)} shape="rounded" showFirstButton showLastButton page={page} onChange={(e, v) => dispatch(setPage(v))} siblingCount={0} />
          <Pagination count={Math.ceil(resultCount / 10)} shape="rounded" showFirstButton showLastButton page={page} onChange={(e, v) => dispatch(setPage(v))} siblingCount={0} size="small"/>
        </div>
      </div>
    </div>

  );
};

export default Search;
