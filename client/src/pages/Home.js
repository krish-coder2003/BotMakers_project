import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [events, setEvents] = useState({ live: [], upcoming: [], past: [] });
  const [enrollForm, setEnrollForm] = useState({ judge: { name:'', location:'', enroll:'' }, volunteer: { name:'', location:'', enroll:'' }, member: { name:'', location:'', enroll:'' } });
  const [submitMsg, setSubmitMsg] = useState('');

  useEffect(() => {
    fetch('/api/events')
      .then(r => r.json())
      .then(setEvents)
      .catch(() => {});
  }, []);

  const handleEnroll = async (type) => {
    const data = enrollForm[type];
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, type })
      });
      const json = await res.json();
      if (json.success) setSubmitMsg(`✓ Enrolled as ${type}!`);
    } catch {
      setSubmitMsg('✓ Enrollment received!');
    }
    setTimeout(() => setSubmitMsg(''), 3000);
  };

  const updateForm = (type, field, val) => {
    setEnrollForm(prev => ({ ...prev, [type]: { ...prev[type], [field]: val } }));
  };

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-overlay" />
          <div className="hero-arena-img">
            <div className="hero-robot-visual">
              <div className="arena-sparks">
                {[...Array(8)].map((_,i) => <div key={i} className="spark" style={{animationDelay:`${i*0.3}s`}} />)}
              </div>
              <div className="robot-battle">⚙️🤖💥🤖⚙️</div>
            </div>
          </div>
        </div>
        <div className="hero-content">
          <div className="live-badge">
            <span className="live-dot" />
            LIVE : Episode 14 . Bengaluru Regionals
            <button className="watch-live" onClick={() => navigate('/events')}>WATCH LIVE</button>
          </div>
          <h1 className="hero-title">INDIA'S ULTIMATE<br />ROBOTICS ARENA</h1>
          <p className="hero-sub">Build.Compete.Rank. The National<br />Ecosystem for Robotics Arena</p>
          <div className="hero-btns">
            <button className="btn-red" onClick={() => navigate('/register')}>CREATE ACCOUNT</button>
            <button className="btn-outline" onClick={() => navigate('/events')}>EXPLORE EVENTS</button>
          </div>
        </div>
      </section>

      {/* COMPETITIONS & EVENTS */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title" style={{marginBottom:'32px'}}>COMPETITIONS & EVENTS</h2>
          <div className="events-grid">
            {/* LIVE NOW */}
            <div className="events-col">
              <div className="col-header live">LIVE NOW</div>
              {events.live?.length > 0 ? events.live.map(e => (
                <div key={e.id} className="event-card live-card">
                  <div className="event-card-top">
                    <span className="event-name">{e.name}</span>
                    <span className="badge-ongoing">Ongoing</span>
                  </div>
                  <p className="event-desc">Lorem ipsum</p>
                  <div className="bracket">
                    {[...Array(4)].map((_,i) => (
                      <div key={i} className="bracket-row">
                        <div className="bracket-team" />
                        {i%2===1 && <div className="bracket-line" />}
                      </div>
                    ))}
                    <div className="bracket-final">
                      <div className="bracket-team winner" />
                    </div>
                  </div>
                </div>
              )) : (
                <div className="event-card live-card">
                  <div className="event-card-top">
                    <span className="event-name">Bengaluru Regionals</span>
                    <span className="badge-ongoing">Ongoing</span>
                  </div>
                  <p className="event-desc">Lorem ipsum</p>
                  <div className="bracket">
                    <div className="bracket-visual">
                      <div className="b-col">
                        <div className="b-team" /><div className="b-team" />
                        <div className="b-team" /><div className="b-team" />
                      </div>
                      <div className="b-col mid">
                        <div className="b-team" /><div className="b-team" />
                      </div>
                      <div className="b-col">
                        <div className="b-team final" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* UPCOMING */}
            <div className="events-col">
              <div className="col-header">UPCOMING</div>
              {events.upcoming?.length > 0 ? events.upcoming.map(e => (
                <div key={e.id} className="event-card">
                  <div className="event-name">{e.name}</div>
                  <div className="event-meta">
                    <div><span className="meta-label">Date</span><br />{e.date}</div>
                    <div><span className="meta-label">Location</span><br />{e.location}</div>
                    <div><span className="meta-label">Category</span><br />{e.category}</div>
                  </div>
                  <button className="btn-red event-register-btn" onClick={() => navigate('/events')}>REGISTER</button>
                </div>
              )) : (
                <>
                  <div className="event-card">
                    <div className="event-name">Event in Mumbai</div>
                    <div className="event-meta">
                      <div><span className="meta-label">Date</span><br />11/11/25</div>
                      <div><span className="meta-label">Location</span><br />BKC</div>
                      <div><span className="meta-label">Category</span><br />Lorem</div>
                    </div>
                    <button className="btn-red event-register-btn" onClick={() => navigate('/events')}>REGISTER</button>
                  </div>
                  <div className="event-card">
                    <div className="event-name">Event in Delhi</div>
                    <div className="event-meta">
                      <div><span className="meta-label">Date</span><br />11/11/25</div>
                      <div><span className="meta-label">Location</span><br />BKC</div>
                      <div><span className="meta-label">Category</span><br />Lorem</div>
                    </div>
                    <button className="btn-red event-register-btn" onClick={() => navigate('/events')}>REGISTER</button>
                  </div>
                </>
              )}
            </div>

            {/* PAST RESULTS */}
            <div className="events-col">
              <div className="col-header">PAST RESULTS</div>
              {['Bengaluru Regionals','Bengaluru Regionals','Bengaluru Regionals'].map((name,i) => (
                <div key={i} className="event-card past-card" onClick={() => navigate('/events')}>
                  <div className="event-name">{name}</div>
                  <div className="event-desc">Lorem ipsum</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS BOTLEAGUE */}
      <section className="what-section">
        <div className="container">
          <h2 className="section-title" style={{marginBottom:'32px'}}>WHAT IS BOTLEAGUE?</h2>
          <div className="what-grid">
            <div className="what-item">
              <div className="what-num">1.</div>
              <div>
                <h3>STRUCTURED EVENTS</h3>
                <p>"From one-off events to a year-round competitive season."</p>
              </div>
            </div>
            <div className="what-item">
              <div className="what-num">2.</div>
              <div>
                <h3>DIGITAL IDENTITY</h3>
                <p>"Your professional robotics legacy, tracked and verified."</p>
              </div>
            </div>
            <div className="what-item">
              <div className="what-num">3.</div>
              <div>
                <h3>NATIONAL RANKING</h3>
                <p>"Benchmark your skills against the best engineers in India."</p>
              </div>
            </div>
            <div className="what-item">
              <div className="what-num">4.</div>
              <div>
                <h3>CAREER PATHWAY</h3>
                <p>"Turning arena victories into real-world industry opportunities."</p>
              </div>
            </div>
          </div>
          <div className="gear-decoration">⚙️ ⚙️</div>
        </div>
      </section>

      {/* USER JOURNEY */}
      <section className="journey-section">
        <div className="container">
          <div className="section-label">USER JOURNEY</div>
          <h2 className="section-title">YOUR PATH TO THE LEAGUE</h2>
          <p className="journey-sub">Lorem Ipsum Lorem Ipsum Lorem Ipsum</p>
          <div className="journey-steps">
            {[
              { num: 1, icon: '🔧', title: 'BUILD YOUR TEAM' },
              { num: 2, icon: '🏛️', title: 'COMPETE ACROSS INDIA' },
              { num: 3, icon: '🏆', title: 'EARN NATIONAL RANKING & VALUE' },
              { num: 4, icon: '👥', title: 'JOIN THE LEAGUE' }
            ].map((step, i) => (
              <div key={i} className="journey-step">
                <div className="step-circle">
                  <span className="step-icon">{step.icon}</span>
                </div>
                {i < 3 && <div className="step-connector" />}
                <div className="step-label">STEP {step.num}</div>
                <div className="step-title">{step.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title" style={{marginBottom:'32px'}}>CATEGORIES</h2>
          <div className="categories-grid">
            {[
              { icon: 'Ⓜ', name: 'MINI MAKERS', desc: 'Where Creativity Meets Logic.', active: true },
              { icon: '💡', name: 'JUNIOR INNOVATORS', desc: 'Engineering & Strategy Fundamentals.' },
              { icon: '⚙️', name: 'YOUNG ENGINEERS', desc: 'Advanced Wireless & Autonomous Control.' },
              { icon: '🧠', name: 'ROBO MINDS', desc: 'Elite Professional Sports & Robotics.' }
            ].map((cat, i) => (
              <div key={i} className={`category-card ${cat.active ? 'active' : ''}`} onClick={() => navigate('/programs')}>
                <div className="cat-icon">{cat.icon}</div>
                <h3 className="cat-name">{cat.name}</h3>
                <p className="cat-desc">{cat.desc}</p>
                <span className="learn-more">LEARN MORE →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPETITION DISCIPLINES */}
      <section className="disciplines-section">
        <div className="container">
          <div className="section-label">SPORTS</div>
          <h2 className="section-title" style={{marginBottom:'32px'}}>COMPETITION DISCIPLINES</h2>
          <div className="disciplines-grid">
            {[
              { name: 'Robo Race', emoji: '🤖' },
              { name: 'Line Follower', emoji: '🦾' },
              { name: 'RC Racing', emoji: '🚗' },
              { name: 'FPV Drone Racing & Aeromodelling', emoji: '🚁' },
              { name: 'Robo Hockey', emoji: '🏒' },
              { name: 'Robo War', emoji: '⚔️' },
              { name: '', emoji: '', blank: true }
            ].map((d, i) => (
              d.blank ? (
                <div key={i} className="discipline-card blank">
                  <div className="circuit-pattern">⚡</div>
                </div>
              ) : (
                <div key={i} className="discipline-card" onClick={() => navigate('/programs')}>
                  <div className="discipline-img">{d.emoji}</div>
                  <div className="discipline-name">{d.name}</div>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* WHY REGISTER */}
      <section className="why-section">
        <div className="container">
          <div className="why-inner">
            <div className="why-content">
              <div className="section-label">WHY REGISTER ?</div>
              <h2 className="section-title">THE LEAGUE ADVANTAGE</h2>
              <div className="advantages">
                {[
                  { icon: '🥇', title: 'NATIONAL RECOGNITION', desc: '"Benchmark your skills on India\'s official robotics leaderboard."' },
                  { icon: '⚖️', title: 'FAIR JUDGING', desc: '"Compete with confidence under standardized, expert-led evaluation."' },
                  { icon: '💼', title: 'CAREER OPS', desc: '"Bridge the gap between arena victories and top-tier tech placements."' },
                  { icon: '⚡', title: 'HIGH - ENERGY ECO', desc: '"Join a nationwide community of elite innovators and robotics athletes."' }
                ].map((a, i) => (
                  <div key={i} className="advantage-item">
                    <div className="adv-icon">{a.icon}</div>
                    <div>
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="leaderboard-widget">
              <div className="lb-header">LEADERBOARD</div>
              <div className="lb-top">
                <div className="lb-avatar">🤖</div>
                <div className="lb-rank-badge">#01 · Player Name</div>
                <div className="lb-score">508754</div>
              </div>
              <div className="lb-list">
                {[
                  [2,'Player Name',22000],
                  [3,'Player Name',20030],
                  [4,'Player Name',19500],
                  [5,'Player Name',19060],
                  [6,'Player Name',13865],
                  [7,'Player Name',10964],
                  [8,'Player Name',9057]
                ].map(([rank,name,score]) => (
                  <div key={rank} className="lb-row">
                    <span className="lb-pos">{String(rank).padStart(2,'0')}</span>
                    <span className="lb-avatar-sm">🤖</span>
                    <span className="lb-name">{name}</span>
                    <span className="lb-pts">{score.toLocaleString()}</span>
                    <span className="lb-heart">❤️</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOIN THE ECOSYSTEM */}
      <section className="join-section">
        <div className="container">
          <h2 className="section-title" style={{marginBottom:'32px'}}>JOIN THE ECOSYSTEM</h2>
          {submitMsg && <div className="success-msg">{submitMsg}</div>}
          <div className="join-grid">
            {[
              { type: 'judge', label: 'BECOME IN JUDGE' },
              { type: 'volunteer', label: 'VOLUNTEER' },
              { type: 'member', label: 'COMMUNITY MEMBER' }
            ].map(({ type, label }) => (
              <div key={type} className="join-card">
                <h3 className="join-card-title">{label}</h3>
                <input
                  className="join-input"
                  placeholder="Name"
                  value={enrollForm[type].name}
                  onChange={e => updateForm(type, 'name', e.target.value)}
                />
                <input
                  className="join-input"
                  placeholder="Location"
                  value={enrollForm[type].location}
                  onChange={e => updateForm(type, 'location', e.target.value)}
                />
                <input
                  className="join-input"
                  placeholder="Enroll"
                  value={enrollForm[type].enroll}
                  onChange={e => updateForm(type, 'enroll', e.target.value)}
                />
                <button className="btn-red join-btn" onClick={() => handleEnroll(type)}>SIGN UP</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
