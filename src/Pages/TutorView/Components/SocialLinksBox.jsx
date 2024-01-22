import React from 'react';
import { Instagram, LinkedIn, Web, Facebook } from '@mui/icons-material';
import { ReactComponent as Twitter } from '../../../assets/images/twitter.svg';

const SocialLinksBox = (props) => {
  const { socialLinks } = props.tutor
  const count = socialLinks ? Object.keys(socialLinks).filter(key => socialLinks[key]).length : 0

  return (
    <div className="box links bd-grey">
      <h3 style={{ margin: '0 0 0.5rem 0rem' }}>Social Links</h3>
      {count > 0 ? (<>{socialLinks?.facebook && <a href="/" target='_blank' rel='noreferrer' className='social-link'> <Facebook style={{ marginRight: '0.75rem' }} /> Facebook</a>}
        {socialLinks?.instagram && <a href="/" target='_blank' rel='noreferrer' className='social-link'> <Instagram style={{ marginRight: '0.75rem', color: '#7700ff' }} /> Instagram</a>}
        {socialLinks?.twitter && <a href="/" target='_blank' rel='noreferrer' className='social-link'> <Twitter style={{ marginRight: '0.75rem', color: '#000000' }} /> Twitter</a>}
        {socialLinks?.linkedin && <a href="/" target='_blank' rel='noreferrer' className='social-link'> <LinkedIn style={{ marginRight: '0.75rem', color: '#0d4c94' }} /> Linkedin</a>}
        {socialLinks?.website && <a href="/" target='_blank' rel='noreferrer' className='social-link'> <Web style={{ marginRight: '0.75rem', color: '#10ac02' }} /> Website</a>}</>) : <p style={{textAlign:'center', color:'darkgray'}}><i>No Link</i></p>}

    </div>

  );
};

export default SocialLinksBox;
