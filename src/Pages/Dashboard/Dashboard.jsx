import React, { useEffect, useState } from "react";
import './Dashboard.css'
import MyProfile from "./Components/MyProfile/MyProfile";
import Messages from "./Components/Messages/Messages";
import { useDispatch, useSelector } from "react-redux";
import { getMyMessages, getMyProfile } from "../../store/setProfile";
import { Link, useLocation } from "react-router-dom";
import Main from "./Components/Main/Main";
import Setting from "./Components/Setting/Setting";

const DashBoard = () => {
  const dispatch = useDispatch()
  const location = useLocation()

  const [tab, setTab] = useState('dashboard')
  const { isGuest } = useSelector(state => state.main)

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabName = params.get("tab");
    console.log(tabName);
    if (tabName && tabName !== "") {
      setTab(tabName);
    } else {
      if (isGuest) {
        setTab("setting");
      } else {
        setTab("dashboard");
      }
    }
  }, [isGuest, location]);

  useEffect(() => {
    dispatch(getMyMessages())
    dispatch(getMyProfile())
  }, [dispatch])

  return (
    <div className="dashboard-container">
      <div className="dashboard-menu">
        {isGuest || <Link className={"tab" + (tab === 'dashboard' ? ' active' : '')} to="/dashboard">Dashboard</Link>}
        <Link className={"tab" + (tab === 'setting' ? ' active' : '')} to="/dashboard?tab=setting">Account Setting</Link>
        {isGuest || <Link className={"tab" + (tab === 'profile' ? ' active' : '')} to="/dashboard?tab=profile">Tutor Profile</Link>}
        {isGuest || <Link className={"tab" + (tab === 'message' ? ' active' : '')} to="/dashboard?tab=message">Messages</Link>}
      </div>
      <div className="dashboard-content">
        {isGuest || (tab === 'dashboard' && <Main />)}
        {tab === 'setting' && <Setting />}
        {isGuest || (tab === 'profile' && <MyProfile />)}
        {isGuest || (tab === 'message' && <Messages />)}
      </div>
    </div>
  )
}

export default DashBoard