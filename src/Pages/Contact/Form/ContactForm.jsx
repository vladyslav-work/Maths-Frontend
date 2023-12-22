import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import ReCAPTCHA from 'react-google-recaptcha';

import { styled } from '@mui/material/styles';
import './contactform.css';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../../api';
import axios from 'axios';

const recaptchaRef = React.createRef();
const CssTextField = styled(TextField)(({ theme }) => ({
    '& label.Mui-focused': {
        color: '#0099FF',
    },
    '& .MuiInput-underline:after': {
        borderBottomColor: '#0099FF',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            borderColor: '#0099FF',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#0099FF',
        },
    },

    minWidth: '95%',
    [theme.breakpoints.up('sm')]: {
        minWidth: '100%',
    },
    [theme.breakpoints.up('md')]: {
        minWidth: '44ch',
    },
    [theme.breakpoints.up('lg')]: {
        minWidth: '50ch',
    },
}));

export default function ContactForm() {
    const navigate = useNavigate();
    const [enquiry, setEnquiry] = React.useState([]);
    const [contact, setContact] = React.useState({ name: '', email: '', phone: '', aboutUs: '', enquiry: 'general', aboutEnquiry: '' });

    React.useEffect(() => {
        axios
            .get(`${API_URL}/api/enquiry/`)
            .then((res) => {
                setEnquiry(res.data);
            })
            .catch((error) => console.log(error));
    }, []);

    const createMessage = (contact) => {
        axios
            .post(`${API_URL}/api/messages`, contact)
            .then((res) => {
                alert('Your message has been sent');
                navigate('/');
            })
            .catch((err) => alert('Your message could not be sent'));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        recaptchaRef.current.execute();
        createMessage(contact);
    };

    return (
        <Box
            component="form"
            className="boxx"
            onSubmit={handleSubmit}
            sx={{
                '& .MuiTextField-root': {
                    m: 1,
                    maxWidth: '100%',
                    '@media screen and (min-width: 1050px)': {
                        bg: 'red',
                    },
                },
                '& .captcha': { m: 1, mt: 2 },
                '& .submitbtn': { m: 1, mt: 4 },
                '& .heading': { m: 1, textAlign: 'center' },
            }}
            noValidate
            autoComplete="off"
        >
            <div className="form">
                <h2 className="heading" style={{ marginBottom: '12px' }}>
                    We'd Like to Hear From You!
                </h2>
                <CssTextField
                    required
                    id="custom-css-outlined-input"
                    label="Your Full Name"
                    type="text"
                    value={contact?.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
                <CssTextField
                    required
                    id="custom-css-outlined-input"
                    label="Email "
                    type="text"
                    value={contact?.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                />
                <div>
                    <div>
                        <CssTextField
                            id="custom-css-outlined-input"
                            label="Your Phone (Optional) "
                            type="text"
                            value={contact?.phone}
                            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        />
                        <CssTextField
                            required
                            id="custom-css-outlined-input"
                            label="How did you hear about us?"
                            type="text"
                            value={contact?.aboutUs}
                            onChange={(e) => setContact({ ...contact, aboutUs: e.target.value })}
                        />
                    </div>
                    <div></div>
                    <div className="fullwidth"></div>

                    <CssTextField
                        id="custom-css-outlined-input"
                        select
                        label="Your enquiry is about"
                        value={contact?.enquiry}
                        onChange={(e) => setContact({ ...contact, enquiry: e.target.value })}
                    >
                        {enquiry?.map((option) => (
                            <MenuItem key={option._id} value={option?.enquiry}>
                                {option?.enquiry}
                            </MenuItem>
                        ))}
                    </CssTextField>
                </div>

                <CssTextField
                    id="custom-css-outlined-input"
                    required
                    label="Please write about your enquiry"
                    placeholder="Any additional information you would like to share with me? E.g.: what they enjoy/ find difficult in Math/ if GCSE which exam board? Or why you would like your child to have additional support?"
                    multiline
                    maxRows={12}
                    minRows={6}
                    className="text-field"
                    value={contact?.aboutEnquiry}
                    onChange={(e) => setContact({ ...contact, aboutEnquiry: e.target.value })}
                />

                <div className="captcha">
                    <ReCAPTCHA ref={recaptchaRef} size="invisible" sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" />
                </div>
                <div
                    className="submitbtn"
                    style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', marginTop: '10px' }}
                >
                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{ backgroundColor: '#0099FF', ':hover': { bgcolor: '#0099FFD4' } }}
                    >
                        {' '}
                        Submit{' '}
                    </Button>
                </div>
            </div>
        </Box>
    );
}
