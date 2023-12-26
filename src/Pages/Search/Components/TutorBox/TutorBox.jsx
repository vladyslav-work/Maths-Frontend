import React from "react";
import { ComputerOutlined, LocationOnOutlined, PersonOutlined } from "@mui/icons-material";
import { Button } from "@mui/material";
import './TutorBox.css'
import { useNavigate } from "react-router-dom";

const TutorBox = (props) => {
  const maleAvatar = '/assets/image/user/male.png'
  const femaleAvatar = '/assets/image/user/female.png'
  const navigate = useNavigate()
  const { tutor } = props;
  const { firstName, lastName, avatar, location, about, range, qualifications, title, online, inPerson, gender } = tutor
  const costText = value => `\u00A3${value}`;
  console.log(qualifications);
  const userAvatar = gender === 1 ? femaleAvatar : maleAvatar
  return (
    <div className="tutor-box" onClick={() => navigate('/tutor/1')}>
      <div className="avatar">
        <img src={avatar ?? userAvatar} alt="" />
      </div>
      <div className="description">
        <div className="tutor-header">
          <div className="text">
            <div className="main-text">
              <div className="names blue">
                <span className="name">{firstName}</span>
                <span className="name">{lastName[0]}.</span>
              </div>
              <div className="title blue">{title}</div>
            </div>
            <div className="info">
              <div className="info-item"><LocationOnOutlined /> {location}</div>
              <div className="available">
                {online && (<span className="info-item"><ComputerOutlined /> Online</span>)}
                {inPerson && (<span className="info-item"><PersonOutlined /> Face To Face</span>)}
              </div>
            </div>
          </div>
          <div className="button"><Button variant="contained" style={{textWrap:'nowrap'}} onClick={() => navigate('/tutor/1')} className="bg-blue">View Profile</Button></div>
        </div>
        <hr />
        <div className="about">
          <h3 style={{ margin: '0' }}><strong>About Tutor</strong></h3>
          <p style={{ marginTop: '0.5rem', color:'darkgrey' }}>{about}</p>
        </div>
        <div className="price"><h3 style={{display:'inline-block', margin:0}}><strong>Price</strong></h3> : <span style={{color:"darkgray"}}>{costText(range[0])} ~ {costText(range[1])}</span> </div>
        <h3 className="qualification-title"><strong>Information</strong></h3>
        <div className="qualifications">
          {Object.keys(qualifications).filter(qualification => qualifications[qualification]).map(qualification => (<span key={qualification} className="qualification blue bd-blue">{qualifications[qualification]}</span>))}
        </div>
      </div>
    </div>
  )
}

export default TutorBox;