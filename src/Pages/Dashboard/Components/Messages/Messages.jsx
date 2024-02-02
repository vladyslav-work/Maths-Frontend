import React, { useEffect } from "react";
import './Messages.css'
import { useDispatch, useSelector } from "react-redux";
import Message from "./Message";
import { readMessages } from "../../../../store/setProfile";


const Messages = (props) => {
  const dispatch = useDispatch()
  const { messages } = useSelector(state => state.profile)
  useEffect(() => {
    dispatch(readMessages())
  }, [dispatch])
  return (
    <div className="messages bd-grey">
      <h3>Messages</h3>
      {messages.length > 0 ? messages.map((message, index) => <Message key={index} message={message}></Message>) : <div className="message"><p style={{fontStyle:"italic", textAlign:'center'}}>No Message</p></div>}
    </div>
  )
}

export default Messages;