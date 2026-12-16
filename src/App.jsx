import React, { useEffect, useState } from 'react';
import './App.css';

import { fetchCurrentUser, getStoredToken, setStoredToken } from './api';
import BodyBuilding from './components/BodyBuilding';
import Contact from './components/Contact';
import FitnessAdvisor from './components/FitnessAdvisor';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MembershipSignup from './components/MembershipSignup';
import Navbar from './components/Navbar';
import Program from './components/Programs';
import Trainers from './components/Trainers';

const App = () => {
  const [authModalTab, setAuthModalTab] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;

    fetchCurrentUser(token)
      .then((res) => {
        if (res?.user) setUser(res.user);
      })
      .catch(() => {
        setStoredToken(null);
      });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const revealElements = document.querySelectorAll('.reveal');
      const windowHeight = window.innerHeight;

      revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [user]);

  const handleLogout = () => {
    setStoredToken(null);
    setUser(null);
  };

  const scrollToAdvisor = () => {
    const el = document.getElementById('Advisor');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        onOpenAuth={(tab) => setAuthModalTab(tab)}
        onLogout={handleLogout}
      />
      <main>
        <Hero
          user={user}
          onJoinClick={() => setAuthModalTab('register')}
          onAdvisorClick={scrollToAdvisor}
        />
        <BodyBuilding onStartAdvisor={scrollToAdvisor} />
        <FitnessAdvisor
          key={user?.id || 'guest'}
          user={user}
          onUserUpdated={setUser}
          onOpenAuth={(tab) => setAuthModalTab(tab)}
        />
        <Program />
        <Trainers />
        <Contact />
      </main>
      <Footer />
      {authModalTab && (
        <MembershipSignup
          key={authModalTab}
          initialTab={authModalTab}
          onClose={() => setAuthModalTab(null)}
          onAuthSuccess={(loggedInUser) => setUser(loggedInUser)}
        />
      )}
    </div>
  );
};

export default App;
