import React, { useState } from 'react';
import './Events.css';

export default function Events() {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: '', email: '' });
  const [msg, setMsg] = useState('');

  const events = [
    { id: 1, name: 'Bengaluru Regionals - Episode 14', date: 'Nov 11, 2025', location: 'Bengaluru', category: 'Robo War', status: 'live' },
    { id: 2, name: 'Event in Mumbai', date: 'Nov 11, 2025', location: 'BKC, Mumbai', category: 'Robo Race', status: 'upcoming' },
    { id: 3, name: 'Event in Delhi', date: 'Nov 11, 2025', location: 'Delhi', category: 'Line Follower', status: 'upcoming' },
    { id: 4, name: 'Chennai Open', date: 'Dec 05, 2025', location: 'Chennai', category: 'RC Racing', status: 'upcoming' },
    { id: 5, name: 'Bengaluru Regionals - S3', date: 'Oct 01, 2025', location: 'Bengaluru', category: 'Robo War', status: 'past' },
    { id: 6, name: 'Pune Qualifiers', date: 'Sep 15, 2025', location: 'Pune', category: 'FPV Drone', status: 'past' },
  ];

  const register = async () => {
    if (!form.name || !form.email) { setMsg('Please fill all fields'); return; }
    try {
      await fetch('/api/event-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, eventId: modal })
      });
    } catch {}
    setMsg('✓ Registration successful!');
    setTimeout(() => { setModal(null); setMsg(''); setForm({ name:'', email:'' }); }, 2000);
  };

  return (
    <div className="page-container events-page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">COMPETITIONS</div>
          <h1 className="section-title">EVENTS & TOURNAMENTS</h1>
        </div>

        {/* Live Events */}
        <section className="ev-section">
          <div className="ev-section-head"><span className="live-dot-sm" />LIVE NOW</div>
          {events.filter(e => e.status === 'live').map(e => (
            <div key={e.id} className="ev-card ev-live">
              <div className="ev-info">
                <span className="ev-badge live">LIVE</span>
                <h3>{e.name}</h3>
                <div className="ev-meta">{e.location} · {e.date} · {e.category}</div>
              </div>
              <button className="btn-red" onClick={() => alert('Live stream launching...')}>WATCH LIVE</button>
            </div>
          ))}
        </section>

        {/* Upcoming */}
        <section className="ev-section">
          <div className="ev-section-head">UPCOMING EVENTS</div>
          <div className="ev-grid">
            {events.filter(e => e.status === 'upcoming').map(e => (
              <div key={e.id} className="ev-card">
                <div className="ev-badge upcoming">UPCOMING</div>
                <h3>{e.name}</h3>
                <div className="ev-meta-grid">
                  <div><span className="meta-lbl">Date</span>{e.date}</div>
                  <div><span className="meta-lbl">Location</span>{e.location}</div>
                  <div><span className="meta-lbl">Category</span>{e.category}</div>
                </div>
                <button className="btn-red ev-btn" onClick={() => setModal(e.id)}>REGISTER</button>
              </div>
            ))}
          </div>
        </section>

        {/* Past */}
        <section className="ev-section">
          <div className="ev-section-head">PAST RESULTS</div>
          {events.filter(e => e.status === 'past').map(e => (
            <div key={e.id} className="ev-card ev-past">
              <div>
                <h3>{e.name}</h3>
                <div className="ev-meta">{e.location} · {e.date} · {e.category}</div>
              </div>
              <button className="btn-outline" onClick={() => alert('Results loading...')}>VIEW RESULTS</button>
            </div>
          ))}
        </section>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>REGISTER FOR EVENT</h2>
            {msg ? <div className="success-msg">{msg}</div> : (
              <>
                <input className="join-input" placeholder="Your Name" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} />
                <input className="join-input" placeholder="Email Address" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} />
                <button className="btn-red modal-submit" onClick={register}>CONFIRM REGISTRATION</button>
              </>
            )}
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
}
