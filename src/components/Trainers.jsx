import React from 'react';
import { trainerData } from '../Data/Data';
import './styles/trainers.css';

const Trainers = () => {
  return (
    <section className="trainers reveal" id="Trainers">
      <div className="section-header">
        <span className="section-kicker">COACHING TEAM</span>
        <h2 className="section-title">Meet Our Trainers</h2>
        <p className="section-subtitle">
          Certified coaches ready to guide your lifting form, cardio conditioning, and nutrition.
        </p>
      </div>

      <div className="trainers-grid">
        {trainerData.map((trainer) => (
          <article className="trainer-card" key={trainer.id}>
            <img src={trainer.img} alt={trainer.name} />
            <div className="trainer-info">
              <span className="trainer-exp">{trainer.experience}</span>
              <h3>{trainer.name}</h3>
              <p>{trainer.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Trainers;
