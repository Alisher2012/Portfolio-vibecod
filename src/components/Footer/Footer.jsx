import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Ziyodullaev Alisherxoja</p>
        <p>Built with React + Vite</p>
      </div>
    </footer>
  );
};

export default Footer;
