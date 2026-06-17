import React from 'react';
import './Programs.css';

const categories = [
  { icon: 'Ⓜ', name: 'MINI MAKERS', age: 'Ages 8-12', desc: 'Where Creativity Meets Logic. Introduction to robotics, basic circuits, and fun builds.', disciplines: ['Line Follower', 'Robo Race', 'Mini Maze'], active: true },
  { icon: '💡', name: 'JUNIOR INNOVATORS', age: 'Ages 12-15', desc: 'Engineering & Strategy Fundamentals. Intermediate builds with sensors and basic autonomy.', disciplines: ['Robo Race', 'RC Racing', 'Obstacle Course'] },
  { icon: '⚙️', name: 'YOUNG ENGINEERS', age: 'Ages 15-18', desc: 'Advanced Wireless & Autonomous Control. Complex systems with wireless comms.', disciplines: ['FPV Drone Racing', 'Autonomous Nav', 'Robo War'] },
  { icon: '🧠', name: 'ROBO MINDS', age: 'Ages 18+', desc: 'Elite Professional Sports & Robotics. Top-tier competition for serious engineers.', disciplines: ['Robo War', 'FPV Aeromodelling', 'National Championship'] }
];

const disciplines = [
  { emoji: '🤖', name: 'Robo Race', desc: 'Head-to-head robot racing on challenging tracks.' },
  { emoji: '🦾', name: 'Line Follower', desc: 'Autonomous bots follow a line as fast as possible.' },
  { emoji: '🚗', name: 'RC Racing', desc: 'Remote-controlled vehicle speed competition.' },
  { emoji: '🚁', name: 'FPV Drone Racing & Aeromodelling', desc: 'First-person view drone racing through obstacle courses.' },
  { emoji: '🏒', name: 'Robo Hockey', desc: 'Team-based robot hockey match.' },
  { emoji: '⚔️', name: 'Robo War', desc: 'Combat robots battle it out in the arena.' }
];

export default function Programs() {
  return (
    <div className="page-container programs-page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">PROGRAMS</div>
          <h1 className="section-title">CATEGORIES & DISCIPLINES</h1>
        </div>

        <section className="prog-section">
          <h2 className="section-title" style={{fontSize:'24px',marginBottom:'24px'}}>CATEGORIES</h2>
          <div className="cat-grid">
            {categories.map((c,i) => (
              <div key={i} className={`cat-detail-card ${c.active ? 'active' : ''}`}>
                <div className="cat-det-icon">{c.icon}</div>
                <div className="cat-det-age">{c.age}</div>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
                <div className="disc-list">
                  {c.disciplines.map((d,j) => <span key={j} className="disc-tag">{d}</span>)}
                </div>
                <button className="btn-red cat-btn">ENROLL NOW</button>
              </div>
            ))}
          </div>
        </section>

        <section className="prog-section">
          <div className="section-label">SPORTS</div>
          <h2 className="section-title" style={{fontSize:'24px',marginBottom:'24px'}}>COMPETITION DISCIPLINES</h2>
          <div className="disc-detail-grid">
            {disciplines.map((d,i) => (
              <div key={i} className="disc-detail-card">
                <div className="disc-det-emoji">{d.emoji}</div>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
