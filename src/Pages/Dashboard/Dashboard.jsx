import React from "react";
import './Dashboard.css'
import MyProfile from "./Components/MyProfile/MyProfile";
import Messages from "./Components/Messages/Messages";

const DashBoard = () => {
  return (
    <div className="dashboard-container">
      <MyProfile />
      <Messages />
    </div>
  )
}

export default DashBoard