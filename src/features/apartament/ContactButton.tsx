import React from 'react';
import { openContact } from './contact';

// Device-aware primary CTA: WhatsApp on desktop, phone call on mobile.
const ContactButton: React.FC = () => (
  <button type="button" className="btn btn--primary btn--lg unit-contact" onClick={openContact}>
    დაგვიკავშირდით
  </button>
);

export default ContactButton;
