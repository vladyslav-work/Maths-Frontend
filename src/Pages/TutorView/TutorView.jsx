import React, { useState } from 'react';
import './TutorView.css';
import { FormControl, InputLabel, Select, MenuItem, Box, FormGroup, FormControlLabel, Checkbox,  Slider, Pagination} from '@mui/material';
import Button from '@mui/material/Button';

import { useDispatch, useSelector } from 'react-redux';
import { setGender, setInPerson, setLevel, setLocation, setOnLine, setRange, setPage } from '../../store/tutorView';

const TutorView = () => {
  const dispatch = useDispatch();
  

  return (
    <div className='tutor-view-container'>
      <div className='filter-box'>
        <div className="box">
          <div className="tutor-view-box">
          </div>
        </div>
      </div>
    </div>

  );
};

export default TutorView;
