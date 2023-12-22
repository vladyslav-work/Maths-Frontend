import React, { useState } from 'react';
import './TutorView.css';
import { LocationOnOutlined, EmailOutlined, PhoneOutlined, SendOutlined, Instagram, Twitter,LinkedIn, Web, Facebook } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import userAvatar from '../../assets/User-avatar.svg.png'
import Textarea from '../../Components/TextArea';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';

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
          <h3 style={{ margin: '0 0 0.5rem 1rem' }}>Message</h3>
          <Textarea minRows={5} style={{ width: '100%' }} placeholder='your message...' />
          <div className="message-button-box">
            <Button
              type="button"
              variant="contained"
              sx={{ backgroundColor: '#0084ff', ':hover': { bgcolor: '#0084ffaa' } }}
              onClick={() => {
              }}
            >
              <SendOutlined style={{ marginRight: '0.75rem' }} /> Send
            </Button>
          </div>
        </div>
        <div className="box links">
          <h3 style={{ margin: '0 0 0.5rem 1rem' }}>Social Links</h3>
          <a href="https://pdfcake.com" target='_blank' rel='noreferrer' className='social-link'> <Facebook style={{ marginRight: '0.75rem'}} /> facebook</a>
          <a href="https://pdfcake.com" target='_blank' rel='noreferrer' className='social-link'> <Instagram style={{ marginRight: '0.75rem', color:'#7700ff'  }} /> instagram</a>
          <a href="https://pdfcake.com" target='_blank' rel='noreferrer' className='social-link'> <Twitter style={{ marginRight: '0.75rem',color:'#000000' }} /> twitter</a>
          <a href="https://pdfcake.com" target='_blank' rel='noreferrer' className='social-link'> <LinkedIn style={{ marginRight: '0.75rem',color:'#0d4c94' }} /> linkedin</a>
          <a href="https://pdfcake.com" target='_blank' rel='noreferrer' className='social-link'> <Web style={{ marginRight: '0.75rem',color:'#10ac02' }} /> website</a>
        </div>
      </div>
    </div>

  );
};

export default TutorView;
