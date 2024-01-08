import React, { useEffect } from "react";
import './Dashboard.css'
import MyProfile from "./Components/MyProfile/MyProfile";
import Messages from "./Components/Messages/Messages";
import { useDispatch } from "react-redux";
import { getMyMessages, readMessages } from "../../store/setProfile";

const DashBoard = () => {
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getMyMessages())
    dispatch(readMessages())
  },[dispatch])

  return (
    <div className="dashboard-container">
      <MyProfile />
      <Messages />
    </div>
  )
}

export default DashBoard