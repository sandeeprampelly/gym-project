import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          IronFit<span>Elite</span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#Hero">Home</a>
          <a href="#BodyBuilding">Build Body</a>
          <a href="#Advisor">Coach Steps</a>
          <a href="#Programs">Programs</a>
          <a href="#Trainers">Trainers</a>
          <a href="#Contact">Contact</a>
        </nav>

        <p className="footer-copy">Built by Sandeep • IronFit Elite Gym</p>
      </div>
    </footer>
  );
};

export default Footer;
