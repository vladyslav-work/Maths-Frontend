import React from "react";
import { ComputerOutlined, EmailOutlined, Facebook, Instagram, LinkedIn, LocationOnOutlined, PersonOutlined, PhoneOutlined, Twitter, Web, WhatsApp } from "@mui/icons-material";
import { Button } from "@mui/material";
import './MyProfile.css'
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { API_URL } from "../../../../api";


const MyProfile = (props) => {
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const socialLinkIcons = {
    'facebook': <Facebook />,
    'website': <Web />,
    'linkedin': <LinkedIn />,
    'instagram': <Instagram />,
    'twitter': <Twitter />,
    'whatsapp': <WhatsApp />
  }
  const navigate = useNavigate()
  const { avatar, location, about, price, qualifications, title, isOnline, gender, links, email, phone, level, _id } = useSelector(state => state.profile.user)
  const { firstName, lastName } = useSelector(state => state.main)
  const { levelNames } = useSelector(state => state.main)
  const qualificationArray = Object.keys(qualifications).filter(key => qualifications[key] > 0)
  const availableLinkObject = {}
  Object.keys(links).filter(key => links[key]).forEach(key => availableLinkObject[key] = links[key])
  const costText = value => `\u00A3${value}`;
  const defaultAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar
  console.log('_id', _id);
  return (
    <div className="my-profile bd-grey">
      <div className="avatar">
        <div className="image" style={{backgroundImage: `url(${userAvatar})`}}></div>
        <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={() => navigate('/profile')} className="bg-blue">{_id ? 'Edit' : 'Add'}</Button></div>
      </div>
      <div className="description">
        <div className="tutor-header">
          <div className="text">
            <div className="main-text">
              <div className="names">
                <span className="name">{firstName}</span>
                <span className="name">{lastName}</span>
              </div>
              <div className="title blue">{title}</div>
            </div>
            <div className="info">
              <div className="info-items">
                {location && <span className="info-item"><LocationOnOutlined /> {location}</span>}
                {email && <span className="info-item grey"><EmailOutlined /> {email}</span>}
                {phone && <span className="info-item grey"><PhoneOutlined /> {phone}</span>}
              </div>
            </div>
          </div>
          <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={() => navigate('/profile')} className="bg-blue">{_id ? 'Edit' : 'Add'}</Button></div>
        </div>
        <hr />
        <div className="tutor-body">
          <div className="right-side">
            <div className="price">
              <span className="blue">{costText(price[0])} ~ {price[1]}</span> hr
            </div>
            <div className="available">
              {isOnline === 1 && <span className="info-item grey"><ComputerOutlined /> Online</span>}
              {isOnline === 0 && <span className="info-item grey"><PersonOutlined /> Face To Face</span>}
            </div>
          </div>
          <div className="about">
            <pre style={{ marginTop: '0.5rem', color: 'darkgrey' }}>{about}</pre>
          </div>
          {level > -1 && <pre style={{ margin: '0.5rem 0', textWrap: 'pretty' }}>Tutoring : <strong>{levelNames[level]}</strong></pre>}
          {qualificationArray.length > 0 && <>
            <h3 className="qualification-title"><strong>Qualifications</strong></h3>
            <div className="qualifications">
              {qualificationArray.map((qualification, index) => (<span key={index} className="qualification blue bd-blue">{qualification}</span>))}
            </div></>}
          {Object.keys(availableLinkObject).length > 0 && <h3 className="qualification-title"><strong>Social Links</strong></h3>}
          <div className="qualifications">
            {Object.keys(availableLinkObject).map((linkName, index) => (<span key={index} className="qualification social-link blue bd-blue">{socialLinkIcons[linkName]}  {availableLinkObject[linkName]}</span>))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile;