import React, { useState } from 'react';
import './SignUp.css';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ReCAPTCHA from 'react-google-recaptcha';

import { styled } from '@mui/material/styles';
import axios from 'axios';
import { API_URL } from '../../api';
import { Link, useNavigate } from 'react-router-dom';
import SweetAlert from 'sweetalert2';
import { useEffect } from 'react';

import CssTextField from '../../Components/CssTextField';

const recaptchaRef = React.createRef();

const SignUp = () => {
    const navigate = useNavigate();

    const [joinTeam, setJoinTeam] = React.useState({});

    const [user, setUser] = React.useState({
        firstName: '',
        lastName: '',
        password: '',
        email: ''
    });

    const createUser = async (user) => {
        if (user.firstName.trim().length <= 0) {
            return SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'First Name is Required',
                confirmButtonColor: '#0099FF',
            });
        }
        if (user.lastName.trim().length <= 0) {
            return SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'Last Name is Required',
                confirmButtonColor: '#0099FF',
            });
        }
        if (user.password.trim() === '') {
            return SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'Password is Required',
                confirmButtonColor: '#0099FF',
            });
        }
        if (user.password.trim().length < 6) {
            return SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'Password length have to be longer than 6',
                confirmButtonColor: '#0099FF',
            });
        }
        if (user.email.trim() === '') {
            return SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'Email is Required',
                confirmButtonColor: '#0099FF',
            });
        }
        if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(user?.email.trim())) {
            await axios
                .post(API_URL + '/api/join-team', user)
                .then((res) => {
                    // alert('Your message has been sent');
                    SweetAlert.fire({
                        // position: 'top-end',
                        imageUrl: 'https://pixlok.com/wp-content/uploads/2021/12/Green-Tick-Icon-SVG-03vd.png',
                        imageHeight: '100px',
                        title: 'Thank you for your message.',
                        html: 'I will respond to you as soon as I can.' + '<br/>' + '---Meera Vasudeva---',
                        // text: ' I will respond to you as soon as I can. "<br/>" ---Meera Vasudeva---',
                        width: 600,
                        confirmButtonColor: '#0099FF',
                        customClass: {
                            icon: 'no-before-icon',
                        },
                    });
                    navigate('/');
                })
                // .catch((err) => alert('Your message could not be sent'));
                .catch((err) => {
                    console.log(err.response.data.message);
                    SweetAlert.fire({
                        imageUrl:
                            'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                        imageHeight: '100px',
                        title: 'Oops...',
                        // text: 'Your message could not be sent!',
                        text: err?.response?.data?.message || 'Your message could not be sent!',
                        confirmButtonColor: '#0099FF',
                    });
                });
        } else {
            SweetAlert.fire({
                imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Flat_cross_icon.svg/512px-Flat_cross_icon.svg.png',
                imageHeight: '100px',
                title: 'Oops...',
                text: 'You are writing invalid email address!',
                confirmButtonColor: '#0099FF',
            });
            return false;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        recaptchaRef.current.execute();
        createUser(user);
    };

    useEffect(() => {
        // get join team page detail
        axios
            .get(`${API_URL}/api/join-team-title`)
            .then((res) => {
                console.log('team-title', res);
                setJoinTeam(res?.data);
            })
            .catch((error) => console.log(error));
    }, []);
    return (
        <div className='sign-up-container'>
            <div className="child-profile">
                <div className="child-profile-container">
                    <h1>Join our Team</h1>
                    <Box
                        component="form"
                        className="box"
                        onSubmit={handleSubmit}
                        sx={{
                            '& .MuiTextField-root': { m: 1, maxWidth: '100%' },
                            '& .captcha': { m: 1, mt: 2 },
                            '& .heading': { m: 1, textAlign: 'center' },
                        }}
                        noValidate
                        autoComplete="off"
                    >
                        <div className="form">
                            {/* <div style={{ flexWrap: 'wrap', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <p
                                    className="heading"
                                    style={{ maxWidth: '700px', marginBottom: '12px', fontSize: '17px', fontFamily: 'Open Sans' }}
                                >
                                    {joinTeam?.description}
                                </p>
                            </div> */}
                            <hr />
                            <div style={{ width: '100%' }} className='name-box'>
                                <CssTextField
                                    required
                                    id="custom-css-outlined-input"
                                    className='name'
                                    label="first name"
                                    type="text"
                                    value={user?.fullName}
                                    onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                                />
                                <CssTextField
                                    required
                                    id="custom-css-outlined-input"
                                    label="last name"
                                    className='name'
                                    type="text"
                                    value={user?.fullName}
                                    onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                                />
                            </div>
                            <div style={{ width: '100%' }} className='name-box'>
                                <CssTextField
                                    required
                                    id="custom-css-outlined-input"
                                    label="email"
                                    type="text"
                                    style={{flex:1}}
                                    value={user?.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            </div>
                            <div style={{ width: '100%' }} className='name-box'>
                                <CssTextField
                                    id="custom-css-outlined-input"
                                    label="password"
                                    type='password'
                                    style={{flex:1}}
                                    className="text-field"
                                    value={user?.description}
                                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                                />
                            </div>
                            {/* <div style={{ width: '100%' }} className='name-box'>
                                <ReCAPTCHA
                                    ref={recaptchaRef}
                                    size="invisible"
                                    sitekey="6LcCtQolAAAAAHVYh5FmIVHzuyFPZ_PSrPxhS35F"
                                    onChange={() => {}}
                                />
                            </div> */}
                            <span style={{ width: '100%', padding: '0.5rem' }} className='name-box'>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    size="large"
                                    style={{flex:1}}
                                    sx={{ backgroundColor: '#0099FF', ':hover': { bgcolor: '#0099FFD4' } }}
                                >
                                    Submit
                                </Button>
                            </span>
                            <p style={{ width: '100%', padding: '0.5rem', textAlign:'center', margin:'0' }}>
                                Already have an account?  <Link to='/signin'> Sign in </Link>
                            </p>
                        </div>
                    </Box>
                </div>
            </div></div>

    );
};

export default SignUp;
