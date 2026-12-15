import React from 'react';
import { programData } from '../Data/Data';
import './styles/programes.css';

const Programs = () => {
  return (
    <section className="programs reveal" id="Programs">
      <div className="section-header">
        <span className="section-kicker">TRAINING TRACKS</span>
        <h2 className="section-title">Our Training Programs</h2>
        <p className="section-subtitle">
          Structured gym tracks built to match your goal, schedule, and recovery needs.
        </p>
      </div>

      <div className="programs-grid">
        {programData.map((program) => (
          <article className="program-card" key={program.id}>
            <div className="program-media">
              <img src={program.img} alt={program.title} />
              <span className="program-tag">{program.tag}</span>
            </div>
            <div className="program-body">
              <small className="program-schedule">{program.schedule}</small>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Programs;
