import React, { useState } from "react";
import {IconButton } from "@mui/material";
import { Delete } from "@mui/icons-material";
import axios from "axios";
import { API_URL } from "../../../../api";
import { useDispatch } from "react-redux";
import { deleteMessages } from "../../../../store/setProfile";
import SweetAlert from 'sweetalert2'

const Message = (props) => {
  const { message } = props
  const [readMoreMessage, setReadMoreMessage] = useState(false)
  const cutMessage = message.content.slice(0, 40)
  const handleReadMore = (e, value) => {
    e.stopPropagation()
    console.log('true');
    setReadMoreMessage(value)
  }
  const dispatch = useDispatch()
  const deleteMessage = e => {
    e.stopPropagation();
    axios.delete(`${API_URL}/api/messages/${message._id}`).then(res => {
      dispatch(deleteMessages(res.data.ids))
    }).catch(err => {
      console.log(err);
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: err.response?.data?.message || 'Message delete failed.',
        confirmButtonColor: '#0099FF',
      });
    })
  }
  return (
    <div className="message">
      <IconButton aria-label="delete" className="delete-button" onClick={deleteMessage}>
        <Delete />
      </IconButton>
      {message.content.length <= 40 ?
        <pre style={{ margin: 0, color: '#5A5A5A' }} >{message.content}</pre> : !readMoreMessage ? <p style={{ margin: '0', color: '#5A5A5A' }}>{cutMessage}... <span className="read-more a blue" onClick={(e) => handleReadMore(e, true)}>Read more</span></p> : <pre style={{ margin: 0, color: '#5A5A5A' }} >{message.content}<br /><span className="read-more a blue" onClick={(e) => handleReadMore(e, false)}>Read less</span></pre>}
    </div>
  )
}

export default Message;