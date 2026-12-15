import React, { useState } from 'react';
import { submitContact } from '../api';
import './styles/contact.css';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus(null);

    try {
      await submitContact({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      });
      form.reset();
      setStatus({ type: 'success', message: 'Thanks! Your message has been sent.' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to send your message.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="Contact">
      <div className="contact-overlay">
        <h2>
          Contact <span>IronFit Elite</span>
        </h2>

        <p>Have questions or want to join? Let's get in touch!</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              maxLength={100}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              maxLength={254}
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            maxLength={2000}
            required
          />

          <button type="submit" className="contact-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          {status && (
            <p className={`form-status ${status.type}`} role="status">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
