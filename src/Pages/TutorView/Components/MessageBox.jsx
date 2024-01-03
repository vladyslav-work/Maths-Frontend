import React, { useState } from 'react';
import {  SendOutlined } from '@mui/icons-material';
import Textarea from '../../../Components/TextArea';
import { Button } from '@mui/material';

const MessageBox = () => {
  const [message, setMessage] = useState('')

  return (
    <div className="box message">
          <h3 style={{ margin: '0 0 0.5rem 0rem' }}>Message</h3>
          <Textarea minRows={5} style={{ width: '100%' }} placeholder='your message...' onChange={(e) => setMessage(e.target.value)} value={message} className='grey'/>
          <div className="message-button-box">
            <Button
              type="button"
              variant="contained"
              className='bg-blue'
            >
              <SendOutlined style={{ marginRight: '0.75rem' }} /> Send
            </Button>
          </div>
        </div>

  );
};

export default MessageBox;
