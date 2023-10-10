import React from 'react';
import './contact.css';
import ContactForm from './Form/ContactForm';

const Contact = () => {
    return (
        <div className="contact">
            <div className="page-heading">
                <h1> Contact Us</h1>
            </div>
            <div className="contact-container">
                <ContactForm />
            </div>
        </div>
    );
};

export default Contact;
