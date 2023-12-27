import React, { useState } from 'react';
import { LocationOnOutlined, EmailOutlined, PhoneOutlined } from '@mui/icons-material';
import { useSelector } from 'react-redux';
// import { LinkedIn, Twitter, Web, Instagram, Facebook } from '@mui/icons-material';

const MainBox = () => {
  const [showNumber, setShowNumber] = useState(false)

  const { firstName, lastName, avatar, location, range, title, email, phone, level, gender, qualifications, socialLinks } = useSelector(state => state.tutorView)
  const costText = value => `\u00A3${value}`;
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const userAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const countLinks = socialLinks ? Object.keys(socialLinks).filter(key => socialLinks[key]).length : 0
  console.log('socialLinks', socialLinks, countLinks);
  return (
    <div className="box main">
      <div className="avatar">
        <img src={avatar ?? userAvatar} alt="" />
      </div>
      <div className="description">
        <div className="text">
          <div className="text-header blue"><div className="names">
            <span className="name blue">{firstName}</span>
            <span className="name blue">{lastName[0]}.</span>
          </div>
            <div className='price'> {costText(range[0])} ~ {costText(range[1])} </div>
          </div>

          <div className="title">{title}</div>
          <div className="info">
            <div className="info-item"><LocationOnOutlined /> {location}</div>
            <div className="info-item"><EmailOutlined /> {email}</div>
            <div className="info-item">
              <PhoneOutlined />
              {showNumber ? <span>{phone}</span> : <span className='click' onClick={() => setShowNumber(true)}>Show number</span>}
            </div>
          </div>
          <div className="info">
            <div className="info-item"><strong>Maths-Level</strong> : {level}</div>
            <div className="info-item"><strong>Gender</strong> : {gender}</div>
          </div>
          <h4 className="qualification-title"><strong>Information</strong></h4>
          <div className="qualifications">
            {Object.keys(qualifications).filter(qualification => qualifications[qualification]).map(qualification => (<span key={qualification} className="qualification blue bd-blue">{qualifications[qualification]}</span>))}
          </div>
        {/* <div className='socialLinks'><strong>Social Links</strong> &nbsp; : &nbsp; {true && (
          <>
            {true && <a href={socialLinks['facebook']} target='_blank' rel='noreferrer' className='social-link'> <Facebook style={{ marginRight: '0.75rem' }} /> </a>}
            {socialLinks?.instagram && <a href={socialLinks['instagram']} target='_blank' rel='noreferrer' className='social-link'> <Instagram style={{ marginRight: '0.75rem', color: '#7700ff' }} /> </a>}
            {socialLinks?.twitter && <a href={socialLinks['twitter']} target='_blank' rel='noreferrer' className='social-link'> <Twitter style={{ marginRight: '0.75rem', color: '#000000' }} /></a>}
            {socialLinks?.linkedin && <a href={socialLinks['linkedin']} target='_blank' rel='noreferrer' className='social-link'> <LinkedIn style={{ marginRight: '0.75rem', color: '#0d4c94' }} /></a>}
            {socialLinks?.website && <a href={socialLinks['website']} target='_blank' rel='noreferrer' className='social-link'> <Web style={{ marginRight: '0.75rem', color: '#10ac02' }} /></a>}
          </>)}</div> */}

        </div>
      </div>
    </div>

  );
};

export default MainBox;
