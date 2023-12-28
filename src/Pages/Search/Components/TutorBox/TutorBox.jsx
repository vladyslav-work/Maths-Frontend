import React, { useState } from "react";
import { ComputerOutlined, LocationOnOutlined, PersonOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import './TutorBox.css'
import { useNavigate } from "react-router-dom";

const TutorBox = (props) => {

  const tutoring = ['7+/11+', 'Primary', 'Secondary', 'GCSE', 'A-level', 'Degree/Adult'] 
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const navigate = useNavigate()
  const { tutor } = props;
  const { firstName, lastName, avatar, location, about, range, qualifications, title, online, faceToFace, gender, level } = tutor
  const costText = value => `\u00A3${value}`;
  const userAvatar = gender === 1 ? femaleAvatar : maleAvatar
  const [readMoreAbout, setReadMoreAbout] = useState(false)
  const cutAbout = about.slice(0, 100)
  const handleReadMore = (e) => {
    e.stopPropagation()
    console.log('true');
    setReadMoreAbout(true)
  }
  return (
    <div className="tutor-box">
      <div className="avatar">
        <img src={avatar ?? userAvatar} alt="" />
      </div>
      <div className="description">
        <div className="tutor-header">
          <div className="text">
            <div className="main-text">
              <div className="names">
                <span className="name">{firstName}</span>
                <span className="name">{lastName[0]}.</span>
              </div>
              <div className="title blue">{title}</div>
            </div>
            <div className="info">
              <div className="info-item grey"><LocationOnOutlined /> {location}</div>
            </div>
          </div>
          <div className="button"><Button variant="contained" style={{ textWrap: 'nowrap' }} onClick={() => navigate('/tutor/1')} className="bg-blue">View Profile</Button></div>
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
          <div className="main-side">
            {readMoreAbout || about.length <= 100 ? <pre style={{ margin: 0, color: '#5A5A5A' }} >{about}</pre> : <pre style={{ margin: '0', color: '#5A5A5A' }}>{cutAbout}... <span className="read-more a blue" onClick={handleReadMore}>Read more</span></pre>}
            <pre style={{margin: '0.5rem 0'}}>Tutoring : <strong>{tutoring[level]}</strong></pre>
            <div className="qualifications">
              {Object.keys(qualifications).filter(qualification => qualifications[qualification]).map(qualification => (<span key={qualification} className="qualification blue bd-blue">{qualifications[qualification]}</span>))}
            </div>
          </div>


        </div>
      </div>
    </div>
  )
}

export default TutorBox;