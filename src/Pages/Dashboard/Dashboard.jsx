import React from "react";
import './Dashboard.css'
import { MessageOutlined, RemoveRedEyeOutlined } from "@mui/icons-material";
import SimpleBox from "./Components/SimpleBox";
import MyProfile from "./Components/MyProfile/MyProfile";

const DashBoard = () => {
  const boxParameters = [
    {
      name:'Unread Messages',
      count: 3,
      icon: <MessageOutlined fontSize="large"/>,
      description: ' '
    },
    {
      name:'Profile View',
      count: 3,
      icon: <RemoveRedEyeOutlined fontSize="large"/>,
      description: 'All Time'
    },
    {
      name:'Profile View',
      count: 3,
      icon: <RemoveRedEyeOutlined fontSize="large"/>,
      description: 'This Week'
    },
    {
      name:'Profile View',
      count: 0,
      icon: <RemoveRedEyeOutlined fontSize="large"/>,
      description:'This Month'
    },
  ]
  return (<div className="dashboard-container">
    <div className="simple-box-container">
      <div><SimpleBox  box={boxParameters[0]}/><SimpleBox  box={boxParameters[1]}/></div>
      <div><SimpleBox box={boxParameters[2]}/><SimpleBox  box={boxParameters[3]}/></div>
    </div>
    <MyProfile />
  </div>)
}

export default DashBoard