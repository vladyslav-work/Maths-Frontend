import React, { useState } from 'react';
import './TutorView.css';
import { LocationOnOutlined, EmailOutlined, PhoneOutlined } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import userAvatar from '../../assets/User-avatar.svg.png'

const TutorView = () => {
  const dispatch = useDispatch();
  const { firstName, lastName, avatar, location, about, range, qualifications, title, online, inPerson, email, phone, level, gender } = useSelector(state => state.tutorView)
  const costText = value => `\u00A3${value}`;

  return (
    <div className='tutor-view-container'>
      <div className="left-container">
        <div className="box main">
          <div className="avatar">
            <img src={avatar ?? userAvatar} alt="" />
          </div>
          <div className="description">
            <div className="text">
              <div className="text-header"><div className="names">
                <span className="name">{firstName}</span>
                <span className="name">{lastName[0]}.</span>
              </div>
                <div className='price'> {costText(range[0])} ~ {costText(range[1])} </div>
              </div>

              <div className="title">{title}</div>
              <div className="info">
                <div className="info-item"><LocationOnOutlined /> {location}</div>
                <div className="info-item"><EmailOutlined /> {email}</div>
                <div className="info-item"><PhoneOutlined /> {phone}</div>
                {/* <div className="available">
                  {online || (<span className="info-item"><ComputerOutlined /> online</span>)}
                  {inPerson || (<span className="info-item"><PersonOutlined /> Face To Face</span>)}
                </div> */}
              </div>
              <div className="info">
                <div className="info-item">Maths-Level : {level}</div>
                <div className="info-item">Gender : {gender}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="box about">
          <h3>About the Tutor</h3>
          <p dangerouslySetInnerHTML={{ __html: about.replace(/\n/g, '<br>') }} />
        </div>
      </div>
      <div className="right-container">
        <div className="box message">
          <textarea cols="30" rows="10"></textarea>
        </div>
        <div className="box links">
          <div className="tutor-view-box">
          </div>
        </div>
      </div>
    </div>

  );
};

export default TutorView;
