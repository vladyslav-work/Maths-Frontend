import React from "react";
import { ComputerOutlined, EmailOutlined, Facebook, Instagram, LinkedIn, LocationOnOutlined, PersonOutlined, PhoneOutlined, Twitter, Web, WhatsApp } from "@mui/icons-material";
import { Button } from "@mui/material";
import './MyProfile.css'
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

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
  const { firstName, lastName, avatar, location, about, range, qualifications, title, online, faceToFace, gender, socialLinks, email, phone, level } = useSelector(state => state.userProfile)
  const levels = Object.keys(level).filter(key => level[key])
  const qualificationArray = Object.keys(qualifications).filter(key => qualifications[key] > 0)
  const costText = value => `\u00A3${value}`;
  console.log(qualifications);
  const userAvatar = gender === 1 ? femaleAvatar : maleAvatar
  return (
    <div className="my-profile">
      <div className="avatar">
        <div className="image"><img src={avatar ?? userAvatar} alt="" /></div>
        <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={() => navigate('/profile')} className="bg-blue">Edit</Button></div>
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
                <span className="info-item"><LocationOnOutlined /> {location}</span>
                {email && <span className="info-item grey"><EmailOutlined /> {email}</span>}
                {phone && <span className="info-item grey"><PhoneOutlined /> {phone}</span>}
              </div>
            </div>
          </div>
          <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={() => navigate('/profile')} className="bg-blue">Edit</Button></div>
        </div>
        <hr />
        <div className="tutor-body">
          <div className="right-side">
            <div className="price">
              <span className="blue">{costText(range[0])} ~ {range[1]}</span> hr
            </div>
            <div className="available">
              {online && (<span className="info-item grey"><ComputerOutlined /> Online</span>)}
              {faceToFace && (<span className="info-item grey"><PersonOutlined /> Face To Face</span>)}
            </div>
          </div>
          <div className="about">
            <pre style={{ marginTop: '0.5rem', color: 'darkgrey' }}>{about}</pre>
          </div>
          <pre style={{margin: '0.5rem 0', textWrap: 'pretty'}}>Tutoring : <strong>{levels.map((v) => `${v}, `)}</strong></pre>
          {qualificationArray.length > 0 && <h3 className="qualification-title"><strong>Qualifications</strong></h3>}
          <div className="qualifications">
            {qualificationArray.map((qualification, index) => (<span key={index} className="qualification blue bd-blue">{qualification}</span>))}
          </div>
          {Object.keys(socialLinks).length > 0 && <h3 className="qualification-title"><strong>Social Links</strong></h3>}
          <div className="qualifications">
            {Object.keys(socialLinks).map((linkName, index) => (<span key={index} className="qualification social-link blue bd-blue">{socialLinkIcons[linkName]}  {socialLinks[linkName]}</span>))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default MyProfile;