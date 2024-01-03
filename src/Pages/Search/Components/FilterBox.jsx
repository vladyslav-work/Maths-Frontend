import React, { useEffect, useMemo } from 'react';
import { FormControl, InputLabel, Select, MenuItem, Box, FormControlLabel, Slider, FormLabel, TextField, Radio, RadioGroup } from '@mui/material';
import Button from '@mui/material/Button';

import { useDispatch, useSelector } from 'react-redux';
import { setGender, setLevel, setPostcode, setDistance, setIsOnline, setRange, setFilters, setExam } from '../../../store/search';
import { useLocation } from 'react-router-dom';

const FilterBox = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const {filters} = useSelector(state => state.search)
  const { level, gender, isOnline, range, distance, postcode, exam } = filters

  const defaultFilters = useMemo(() => ({
    level: -1,
    distance: 30,
    gender: -1,
    isOnline: false,
    faceToFace: false,
    range: [0, 100],
    postcode: '',
    loadSize: 1
  }), [])
  // --------- set params of url -----------
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const paramsSearching = params.get('searching')
    if (!paramsSearching) dispatch(setFilters(defaultFilters))
  }, [location, dispatch, defaultFilters])

  const search = () => {
    dispatch(setFilters({}))
  }

  const clear = () => {
    dispatch(setFilters(defaultFilters))
  }


  //  ------- pricing ---------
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
  const valuetext = value => `\u00A3${value}`
  const minDistance = 0
  const setNewRange = (_, newRange, activeThumb) => {
    if (!Array.isArray(newRange)) {
      return;
    }

    if (activeThumb === 0) {
      dispatch(setRange([Math.min(newRange[0], range[1] - minDistance), range[1]]));
    } else {
      dispatch(setRange([range[0], Math.max(newRange[1], range[0] + minDistance)]));
    }
  }
  const setNewDistance = (_, value) => {
    dispatch(setDistance(value))
  }

  // ---------- location -----------
  const handleIsOnlineChange = (e) => {
    dispatch(setIsOnline(e.target.value > 0))
  }

  return (
    <div className='filter-box'>
      <div className="box bd-grey">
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
                    <MenuItem value={-1}>Any Level</MenuItem>
                    <MenuItem value={0}>Maths(7+/11+)</MenuItem>
                    <MenuItem value={1}>Maths(Primary)</MenuItem>
                    <MenuItem value={2}>Maths(Secondary)</MenuItem>
                    <MenuItem value={3}>Maths(GCSE)</MenuItem>
                    <MenuItem value={4}>Maths(A-level)</MenuItem>
                    <MenuItem value={5}>Maths(Degree/Adult)</MenuItem>
                  </Select>
                </FormControl>
                
                <FormControl sx={{ m: 0, mt: 0 }} component="fieldset" variant="standard" style={{ width: '100%' }}>
                  {/* <FormLabel component="label" sx={{ mb: 1 }} style={{ fontWeight: 600 }}>Lesson Location</FormLabel> */}
                  <RadioGroup value={isOnline ? 1 : 0} onChange={handleIsOnlineChange} defaultValue={1} row className='name-box'>
                    <FormControlLabel
                      control={
                        <Radio value={1} />
                      }
                      label="Online"
                    />
                    <FormControlLabel
                      control={ <Radio value={0} /> }
                      label="Face To Face"
                    />
                  </RadioGroup>
                  {!isOnline && <><TextField id="outlined-basic" label="Postcode" variant="outlined"
                    placeholder="your postcode" className='name-box' style={{ width: '100%', margin: 0 }} fullWidth value={postcode} onChange={(e) => dispatch(setPostcode(e.target.value))}/>
                    <p id="distance" style={{ margin: "0.5rem 0 0 0" }}>Distance : Within {distance} Miles</p>
                    <div style={{padding:'0 0.5rem', width:'100%'}}>
                      <Slider
                      aria-label="distance"
                      valueLabelDisplay="auto"
                      step={1}
                      marks
                      min={0}
                      max={30}
                      value={distance}
                      onChange={setNewDistance}
                    /></div>
                    </>}
                </FormControl>
              </div>
              <div style={{ width: '100%', marginTop:0 }} className='name-box'>
                <FormControl className='name-box'>
                  <FormLabel id="price-range">Pricing Range : {valuetext(range[0])} ~ {valuetext(range[1])}</FormLabel>
                  <div style={{padding:'0 0.5rem', width:'100%'}}><Slider
                    getAriaLabel={() => 'Minimum distance'}
                    value={range}
                    onChange={setNewRange}
                    valueLabelDisplay="auto"
                    getAriaValueText={valuetext}
                    marks={marks}
                    disableSwap
                    aria-labelledby="price-range"
                  /></div>
                  
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">Exam board</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    defaultValue={-1}
                    value={exam}
                    label="Math Level"
                    onChange={(e) => dispatch(setExam(parseInt(e.target.value)))}
                  >
                    <MenuItem value={-1}>Any Exam Board</MenuItem>
                    <MenuItem value={0}>AQA</MenuItem>
                    <MenuItem value={1}>OCR</MenuItem>
                    <MenuItem value={2}>Edexcel</MenuItem>
                    <MenuItem value={3}>WJEC</MenuItem>
                    <MenuItem value={4}>CCEA</MenuItem>
                    <MenuItem value={5}>Other</MenuItem>
                  </Select>
                </FormControl>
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
            <span style={{ width: '100%', gap: '0.5rem' }} className='name-box'>
              <Button
                type="button"
                variant="contained"
                size="large"
                style={{ flex: 1 }}
                onClick={search}
                className='clear'
              >
                Search
              </Button>
              <Button
                type="button"
                variant="contained"
                size="large"
                style={{ flex: 1 }}
                onClick={clear}
                className='clear'
              >
                Clear
              </Button>
            </span>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default FilterBox;
