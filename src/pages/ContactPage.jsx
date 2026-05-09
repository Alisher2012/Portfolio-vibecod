import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { content } from '../data/content';
import '../components/GlassCard.css';
import '../components/Contact/Contact.css';
import '../styles/Pages.css';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [message, setMessage] = useState('');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setMessage('Please complete all fields.');
      return;
    }
    setMessage('Message sent successfully.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <motion.div className="page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <header className="container page-header">
        <h1 className="page-header__title">Contact</h1>
        <p className="page-header__subtitle">Full-screen contact area with map and social integration.</p>
      </header>

      <section className="container section contact-page">
        <article className="glass-card featured-card">
          <h2 className="section-title">Get in Touch</h2>
          <form className="contact__form" onSubmit={onSubmit}>
            <label className="contact__field">
              <input name="name" value={form.name} onChange={onChange} placeholder=" " />
              <span>Name</span>
            </label>
            <label className="contact__field">
              <input name="email" type="email" value={form.email} onChange={onChange} placeholder=" " />
              <span>Email</span>
            </label>
            <label className="contact__field">
              <textarea name="message" rows="6" value={form.message} onChange={onChange} placeholder=" " />
              <span>Message</span>
            </label>
            <button className="magnetic-btn contact__submit" type="submit">
              Send Message
            </button>
            <AnimatePresence>
              {message && (
                <motion.div
                  key={message}
                  className="contact__status contact__status--success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                >
                  {message}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </article>

        <article className="glass-card featured-card map-card">
          <h2 className="section-title">Info</h2>
          <p className="section-subtitle">{content.contact.email}</p>
          <p className="section-subtitle">{content.contact.location}</p>
          <div className="contact__socials">
            {content.contact.socials.map((item) => (
              <a key={item.label} href={item.url} className="contact__social-link">
                {item.label}
              </a>
            ))}
          </div>
          <iframe
            title="Map"
            src="https://www.google.com/maps?q=Tashkent&output=embed"
            style={{ width: '100%', height: '260px', border: '0', borderRadius: '16px', marginTop: '1rem' }}
            loading="lazy"
          />
        </article>
      </section>
    </motion.div>
  );
};

export default ContactPage;
