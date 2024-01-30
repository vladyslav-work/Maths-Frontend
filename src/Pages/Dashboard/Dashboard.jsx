import React, { useEffect, useState } from "react";
import './Dashboard.css'
import MyProfile from "./Components/MyProfile/MyProfile";
import Messages from "./Components/Messages/Messages";
import { useDispatch, useSelector } from "react-redux";
import { getMyMessages, readMessages } from "../../store/setProfile";
import { Link, useLocation, useParams } from "react-router-dom";
import Main from "./Components/Main/Main";

const DashBoard = () => {
  const dispatch = useDispatch()
  const { _id: profileId, status } = useSelector(state => state.profile.user)
  const location = useLocation()

  const [tab, setTab] = useState('dashboard')

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabName = params.get("tab");
    console.log(tabName);
    if (tabName && tabName !== "") {
      setTab(tabName);
    } else {
      setTab("dashboard");
    }
  }, [location]);

  useEffect(() => {
    dispatch(getMyMessages())
    dispatch(readMessages())
  }, [dispatch])

  return (
    <div className="dashboard-container">
      <div className="dashboard-menu">
        <Link className={"tab" + (tab === 'dashboard' ? ' active' : '')} to="/dashboard">Dashboard</Link>
        <Link className={"tab" + (tab === 'setting' ? ' active' : '')} to="/dashboard?tab=setting">Account Setting</Link>
        <Link className={"tab" + (tab === 'profile' ? ' active' : '')} to="/dashboard?tab=profile">Tutor Profile</Link>
        <Link className={"tab" + (tab === 'message' ? ' active' : '')} to="/dashboard?tab=message">Messages</Link>
      </div>
      <div className="dashboard-content">
        {tab === 'dashboard' && <Main />}
        {tab === 'profile' && <MyProfile />}
        {tab === 'message' && <Messages />}
      </div>

    </div>
  )
}

export default DashBoard