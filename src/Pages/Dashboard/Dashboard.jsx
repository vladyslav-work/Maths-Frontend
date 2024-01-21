import React, { useEffect } from "react";
import './Dashboard.css'
import MyProfile from "./Components/MyProfile/MyProfile";
import Messages from "./Components/Messages/Messages";
import { useDispatch, useSelector } from "react-redux";
import { getMyMessages, readMessages } from "../../store/setProfile";

const DashBoard = () => {
  const dispatch = useDispatch()
  const { _id: profileId, status } = useSelector(state => state.profile.user)

  useEffect(()=>{
    dispatch(getMyMessages())
    dispatch(readMessages())
  },[dispatch])

  return (
    <div className="dashboard-container">
      <MyProfile />
      {profileId && status > 0 && <Messages />}
    </div>
  )
}

export default DashBoard