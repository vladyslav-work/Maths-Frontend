import React, { useState } from 'react';
import { SendOutlined } from '@mui/icons-material';
import Textarea from '../../../Components/TextArea';
import { Button } from '@mui/material';
import { API_URL } from '../../../api';
import axios from 'axios';
import SweetAlert from 'sweetalert2'

const MessageBox = (props) => {
  const { tutor } = props
  const [message, setMessage] = useState('')

  const sendMessage = (e) => {
    e.stopPropagation()
    console.log('111');
    if (message.trim().length === 0) {
      console.log('222');
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Your message is empty, please input your message.',
        confirmButtonColor: '#0099FF',
      });
      return
    }
    axios.post(`${API_URL}/api/messages`, {userId: tutor.user._id, content: message}).then((response) => {
      setMessage('')
      const capitalize = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
      };
      const userName = `${capitalize(tutor.user.firstName)} ${capitalize(tutor.user.lastName)}`;
      SweetAlert.fire({
        // position: 'top-end',
        imageUrl: 'https://pixlok.com/wp-content/uploads/2021/12/Green-Tick-Icon-SVG-03vd.png',
        imageHeight: '100px',
        title: 'Success',
        html: `Your message is sent successfully to ${userName}.`,
        // text: ' I will respond to you as soon as I can.   ---Meera Vasudeva---',
        width: 600,
        confirmButtonColor: '#0099FF',
        customClass: {
          icon: 'no-before-icon',
        },
      });
    }).catch(err => {
      console.log(err);
      SweetAlert.fire({
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
        imageHeight: '100px',
        title: 'Oops...',
        text: err?.response?.message || 'Message send failed, please try again.',
        confirmButtonColor: '#0099FF',
      });
    })
  }

  return (
    <div className="box message bd-grey">
      <h3 style={{ margin: '0 0 0.5rem 0rem' }}>Message</h3>
      <Textarea minRows={5} style={{ width: '100%', resize: "vertical" }} placeholder='your message...' onChange={(e) => setMessage(e.target.value)} value={message} className='grey' />
      <div className="message-button-box">
        <Button
          type="button"
          variant="contained"
          className='bg-blue'
          onClick={sendMessage}
        >
          <SendOutlined style={{ marginRight: '0.75rem' }}/> Send
        </Button>
      </div>
    </div>
  );
};

export default MessageBox;
