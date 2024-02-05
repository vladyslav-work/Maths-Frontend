import React, { useState } from "react";
import { ComputerOutlined, LocationOnOutlined, PersonOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import './TutorBox.css'
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../../../../api";

const TutorBox = (props) => {
  const navigate = useNavigate()
  const locationUrl = useLocation()
  const { tutor } = props;
  const { _id, user, avatar, realDistance, about, price, qualifications, title, online, faceToFace, gender, level } = tutor
  const {firstName, lastName} = user || {}
  const costText = value => value !== undefined ? `\u00A3${value}` : '';
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const defaultAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar
  const [readMoreAbout, setReadMoreAbout] = useState(false)
  const cutAbout = about?.slice(0, 100)
  const handleReadMore = (e, value) => {
    e.stopPropagation()
    console.log('true');
    setReadMoreAbout(value)
  }
  const handleClick = () => {
    navigate(`/tutor/${_id}${locationUrl.search}`)
  }

  return (
    <div className="tutor-box bd-grey">
      <div className="avatar">
      <div className="image" style={{backgroundImage: `url(${userAvatar})`}}></div>
      </div>
      <div className="description">
        <div className="tutor-header">
          <div className="text">
            <div className="main-text">
              <div className="names">
                <span className="name">{firstName}</span>
                <span className="name">{lastName && lastName[0]}.</span>
              </div>
              <div className="title blue">{title}</div>
            </div>
            {realDistance !== undefined && <div className="info">
              <div className="info-item grey"><LocationOnOutlined /> {realDistance.toFixed(2)} miles</div>
            </div>}
          </div>
          <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={handleClick} className="bg-blue">View Profile</Button></div>
        </div>
        <hr />
        <div className="tutor-body">
          <div className="right-side">
            <div className="price">
              <span className="blue">{costText(price && price[0])} ~ {price&& price[1]}</span> hr
            </div>
            <div className="available">
              {online && <span className="info-item grey"><ComputerOutlined /> Online</span>}
              {faceToFace && <span className="info-item grey"><PersonOutlined /> Face To Face</span>}
            </div>
          </div>
          <div className="main-side">
            {about && about.length <= 100 && about.split('\n').length < 3?
              <pre style={{ margin: 0, color: '#5A5A5A' }} >{about}</pre> : !readMoreAbout ? <p style={{ margin: '0', color: '#5A5A5A' }}>{cutAbout}... <span className="read-more a blue" onClick={(e) => handleReadMore(e, true)}>Read more</span></p> : <pre style={{ margin: 0, color: '#5A5A5A' }} >{about}<br/><span className="read-more a blue" onClick={(e) => handleReadMore(e, false)}>Read less</span></pre>}
            {level && <pre style={{ margin: '0.5rem 0', textWrap: 'pretty' }}>Tutoring : {Object.keys(level).filter(levelKey => level[levelKey]).map((levelKey, index, array) => {
              return <strong key={index}>{levelKey}{index < array.length - 1 && ', '}</strong>
            })}</pre>}
            <div className="qualifications">
              {!!qualifications && Object.keys(qualifications).filter(qualification => qualifications[qualification] && qualification!=='Student').map(qualification => (<span key={qualification} className="qualification blue bd-blue">{qualification}</span>))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TutorBox;