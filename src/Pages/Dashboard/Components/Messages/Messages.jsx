import React from "react";
import './Messages.css'
import { useSelector } from "react-redux";
import Message from "./Message";


const Messages = (props) => {
  const { messages } = useSelector(state => state.profile)
  return (
    <div className="messages bd-grey">
      <h3>Messages</h3>
      {messages.length > 0 ? messages.map((message, index) => <Message key={index} message={message}></Message>) : <div className="message"><p style={{fontStyle:"italic", textAlign:'center'}}>No Message</p></div>}
    </div>
  )
}

export default Messages;