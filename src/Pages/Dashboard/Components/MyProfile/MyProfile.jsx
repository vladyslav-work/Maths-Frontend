import React from "react";
import {
  ComputerOutlined,
  EmailOutlined,
  Facebook,
  Instagram,
  LinkedIn,
  PersonOutlined,
  PhoneOutlined,
  Web,
} from "@mui/icons-material";
import { Button } from "@mui/material";
import "./MyProfile.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { API_URL } from "../../../../api";
import { ReactComponent as Twitter } from "../../../../assets/images/twitter.svg";

const MyProfile = (props) => {
  const maleAvatar = "/assets/image/user/male.png";
  const femaleAvatar = "/assets/image/user/female.png";
  const defaultUserAvatar = "/assets/image/user/User-avatar.svg.png";

  const socialLinkIcons = {
    facebook: <Facebook />,
    website: <Web style={{ color: "#10ac02" }} />,
    linkedin: <LinkedIn style={{ color: "#0d4c94" }} />,
    instagram: <Instagram style={{ color: "#7700ff" }} />,
    x: <Twitter style={{ width: "24px", padding: "1px" }} />,
  };
  const navigate = useNavigate();
  const {
    avatar,
    /*address,*/ about,
    price,
    qualifications,
    title,
    online,
    faceToFace,
    gender,
    links,
    email,
    phone,
    level,
    _id,
    status,
  } = useSelector((state) => state.profile.user);
  const { firstName, lastName /* billedAt, createdAt */ } = useSelector(
    (state) => state.main
  );
  const qualificationArray = Object.keys(qualifications).filter(
    (key) => qualifications[key] > 0 && key !== "Student"
  );
  const availableLinkObject = {};
  Object.keys(links)
    .filter((key) => links[key])
    .forEach((key) => (availableLinkObject[key] = links[key]));
  const costText = (value) => `\u00A3${value}`;
  const defaultAvatar =
    gender === 1 ? femaleAvatar : gender === 0 ? maleAvatar : defaultUserAvatar;
  const userAvatar = avatar ? `${API_URL}${avatar}` : defaultAvatar;

  // let mark = ''

  // if (billedAt) {
  //   // Convert the billedAt value into a Date object (assuming billedAt is in a valid date format)
  //   const billedAtDate = new Date(billedAt);
  //   const oneYearAgo = new Date();
  //   oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  //   // Check if billedAt is before one year ago
  //   const isExpired = billedAtDate < oneYearAgo;
  //   mark = isExpired ? 'Expired' : 'Paid';
  // } else {
  //   // Convert the createdAt value into a Date object (assuming createdAt is in a valid date format)
  //   const createdAtDate = new Date(createdAt);
  //   const threeMonthsAgo = new Date();
  //   threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  //   // Check if createdAt is before three months ago
  //   const isExpired = createdAtDate < threeMonthsAgo;
  //   mark = isExpired ? 'Expired' : 'Trial';
  // }

  return (
    <div className="my-profile bd-grey">
      {/* <div className="billed" style={{backgroundColor: mark !== 'Expired' ? '#0262C2' : '#e2ad00'}}>{mark}</div> */}
      <div className="avatar">
        {_id && status > 0 && (
          <div
            className="image"
            style={{ backgroundImage: `url(${userAvatar})` }}
          ></div>
        )}
        <div className="button">
          <Button
            variant="contained"
            style={{ textWrap: "nowrap" }}
            onClick={() => navigate("/profile")}
            className="bg-blue"
          >
            {_id ? "Edit profile" : "Create profile"}
          </Button>
        </div>
      </div>
      <div className="description">
        <div className="tutor-header">
          <div className="text">
            {_id && status === 1 ? (
              <>
                <div className="main-text">
                  <div className="names">
                    <span className="name">{firstName}</span>
                    <span className="name">{lastName}</span>
                  </div>
                  <div className="title blue">{title}</div>
                </div>
                <div className="info">
                  <div className="info-items">
                    {/* {address && <span className="info-item"><LocationOnOutlined /> {address}</span>} */}
                    {email && (
                      <span className="info-item grey">
                        <EmailOutlined /> {email}
                      </span>
                    )}
                    {phone && (
                      <span className="info-item grey">
                        <PhoneOutlined /> {phone}
                      </span>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="main-text" style={{ padding: "1rem" }}>
                <div className="names">
                  <span className="alert">
                    {!_id
                      ? "You haven't created a profile yet."
                      : status === -1
                      ? "You have a profile as draft, but not submitted."
                      : status === 0
                      ? "Please wait for approvement of admin."
                      : "Your profile is deactivated."}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="button">
            <Button
              variant="contained"
              style={{ textWrap: "nowrap" }}
              onClick={() => navigate("/profile")}
              className="bg-blue"
            >
              {_id ? "Edit profile" : "Create profile"}
            </Button>
          </div>
        </div>
        {_id && status > 0 && (
          <>
            <hr />
            <div className="tutor-body">
              <div className="right-side">
                <div className="price">
                  <span className="blue">
                    {costText(price[0])} ~ {price[1]}
                  </span>
                  hr
                </div>
                <div className="available">
                  {online && (
                    <span className="info-item grey">
                      <ComputerOutlined /> Online
                    </span>
                  )}
                  {faceToFace && (
                    <span className="info-item grey">
                      <PersonOutlined /> Face To Face
                    </span>
                  )}
                </div>
              </div>
              <div className="about">
                <pre style={{ marginTop: "0.5rem", color: "darkgrey" }}>
                  {about}
                </pre>
              </div>
              {level && (
                <pre style={{ margin: "0.5rem 0", textWrap: "pretty" }}>
                  <strong>Tutoring</strong> :
                  {Object.keys(level)
                    .filter((levelKey) => level[levelKey])
                    .map((levelKey, index, array) => {
                      return (
                        <strong key={index}>
                          {levelKey}
                          {index < array.length - 1 && ", "}
                        </strong>
                      );
                    })}
                </pre>
              )}
              {qualificationArray.length > 0 && (
                <>
                  <h3 className="qualification-title">
                    <strong>Qualifications</strong>
                  </h3>
                  <div className="qualifications">
                    {qualificationArray.map((qualification, index) => (
                      <span key={index} className="qualification blue bd-blue">
                        {qualification}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {Object.keys(availableLinkObject).length > 0 && (
                <h3 className="qualification-title">
                  <strong>Social Links</strong>
                </h3>
              )}
              <div className="qualifications">
                {Object.keys(availableLinkObject).map((linkName, index) => (
                  <span
                    key={index}
                    className="qualification social-link blue bd-blue"
                  >
                    {socialLinkIcons[linkName]}
                    <span>{availableLinkObject[linkName]}</span>
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
