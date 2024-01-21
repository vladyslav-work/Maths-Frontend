import React, {  useState } from 'react';
import { LocationOnOutlined, EmailOutlined, PhoneOutlined, ComputerOutlined, PersonOutlined } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { API_URL } from '../../../api';
// import { LinkedIn, Twitter, Web, Instagram, Facebook } from '@mui/icons-material';

const MainBox = (props) => {
  const { tutor } = props
  const [showNumber, setShowNumber] = useState(false)
  const { user, avatar, location, price, title, email, phone, level, gender, qualifications, socialLinks, online, faceToFace } = tutor
  const { firstName, lastName } = user
  const { levelNames } = useSelector(state => state.main)
  const qualificationsArray = Object.keys(qualifications).filter(qualification => qualifications[qualification] > 0 && qualification !== 'Student')
  const costText = value => `\u00A3${value}`;
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const defaultAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar
  const countLinks = socialLinks ? Object.keys(socialLinks).filter(key => socialLinks[key]).length : 0
  console.log('socialLinks', socialLinks, countLinks);
  return (
    <div className="box main bd-grey">
      <div className="avatar">
        <div className="image" style={{backgroundImage: `url(${userAvatar})`}}></div>
      </div>
      <div className="description">
        <div className="text">
          <div className="text-header">
            <div>
              <div className="names">
                <span className="name blue">{firstName}</span>
                <span className="name blue">{lastName[0]}.</span>
              </div>
              <div className="title">{title}</div>
            </div>
            <div className='price-option'>
              <div className='price blue'> {costText(price[0])} ~ {price[1]} </div>
              <div className='grey'>
                {online && <span className="info-item grey"><ComputerOutlined /> Online</span>}
                {faceToFace && <span className="info-item grey"><PersonOutlined /> Face To Face</span>}
              </div>
            </div>
          </div>
          <div className="info">
            {location && <div className="info-item grey"><LocationOnOutlined /> {location}</div>}
            {email && email.length > 0 && <div className="info-item grey"><EmailOutlined /> {email}</div>}
            {phone && phone.length > 0 &&  <div className="info-item grey">
              <PhoneOutlined />
              {showNumber ? <span>{phone}</span> : <span className='click' onClick={() => setShowNumber(true)}>Show number</span>}
            </div>}
          </div>
          <div className="info">
            {level && <div className="info-item"><strong>Tutoring</strong> : {Object.keys(level).filter(levelKey => level[levelKey]).map((levelKey, index, array) => {
              return <strong key={index}>{levelNames[levelKey]}{index < array.length - 1 && ','}</strong>
            })}</div>}
          </div>
          <div className="qualifications">
            {qualificationsArray.map((qualification, index) => (<span key={index} className="qualification blue bd-blue">{qualification}</span>))}
          </div>
        </div>
      </div>
    </div>

  );
};

export default MainBox;
