import React, { useState } from "react";
import {IconButton } from "@mui/material";
import { Delete } from "@mui/icons-material";


const Message = (props) => {
  const { message } = props
  const [readMoreMessage, setReadMoreMessage] = useState(false)
  const cutMessage = message.slice(0, 40)
  const handleReadMore = (e, value) => {
    e.stopPropagation()
    console.log('true');
    setReadMoreMessage(value)
  }
  return (
    <div className="message">
      <IconButton aria-label="delete" className="delete-button">
        <Delete />
      </IconButton>
      {message.length <= 40 ?
        <pre style={{ margin: 0, color: '#5A5A5A' }} >{message}</pre> : !readMoreMessage ? <p style={{ margin: '0', color: '#5A5A5A' }}>{cutMessage}... <span className="read-more a blue" onClick={(e) => handleReadMore(e, true)}>Read more</span></p> : <pre style={{ margin: 0, color: '#5A5A5A' }} >{message}<br /><span className="read-more a blue" onClick={(e) => handleReadMore(e, false)}>Read less</span></pre>}
      
    </div>
  )
}

export default Message;