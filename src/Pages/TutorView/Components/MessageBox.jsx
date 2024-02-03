import React, { useState } from 'react';
import { SendOutlined } from '@mui/icons-material';
import Textarea from '../../../Components/TextArea';
import { Button } from '@mui/material';
import { createAxiosInstance } from '../../../api';
import SweetAlert from 'sweetalert2'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const MessageBox = (props) => {
  const { tutor } = props
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const {userId} = useSelector(state => state.main)

  const sendMessage = (e) => {
    e.stopPropagation()
    if (message.trim().length === 0) {
      SweetAlert.fire({
        icon: 'error',
        imageHeight: '100px',
        title: 'Oops...',
        text: 'Your message is empty, please input your message.',
        confirmButtonColor: '#0099FF',
      });
      return
    }
    if(!userId) {
      SweetAlert.fire({
        // position: 'top-end',
        icon: 'info',
        imageHeight: '100px',
        title: 'Confirm',
        html: "You should login as a Parent/student to send a message. Could you sign up as a Parent/student now?",
        // text: ' I will respond to you as soon as I can.   ---Meera Vasudeva---',
        width: 600,
        confirmButtonColor: '#0099FF',
        cancelButtonColor: 'rgb(255 0 0 / 76%)',
        showCancelButton: true,
        confirmButtonText: 'Login',
        customClass: {
          icon: 'no-before-icon',
        },
      }).then((result) => {
        if(result.isConfirmed){
          navigate('/signup?guest')
        }
      });
      return
    }
    createAxiosInstance().post(`/api/messages`, {userId: tutor.user._id, content: message}).then((response) => {
      setMessage('')
      const capitalize = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
      };
      const userName = `${capitalize(tutor.user.firstName)} ${capitalize(tutor.user.lastName)}`;
      SweetAlert.fire({
        // position: 'top-end',
        imageUrl: '/assets/success-icon.png',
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
        imageUrl: '/assets/error-icon.png',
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
