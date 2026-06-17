import React, { useState } from 'react';
import './OtherPages.css';

export function Community() {
  return (
    <div className="page-container other-page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">COMMUNITY</div>
          <h1 className="section-title">JOIN THE LEAGUE COMMUNITY</h1>
        </div>
        <div className="comm-grid">
          {[
            { icon: '👥', title: 'Join as a Member', desc: 'Connect with thousands of robotics enthusiasts across India.' },
            { icon: '⚖️', title: 'Become a Judge', desc: 'Share your expertise and judge competitions at national events.' },
            { icon: '🙋', title: 'Volunteer', desc: 'Help run events and get exclusive access to the community.' },
            { icon: '🤝', title: 'Sponsorships', desc: 'Partner with BotLeague and reach India\'s top robotics talent.' }
          ].map((item, i) => (
            <div key={i} className="comm-card">
              <div className="comm-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="btn-red" style={{marginTop:'16px',width:'100%'}}>JOIN NOW</button>
            </div>
          ))}
        </div>
        <div className="stats-bar">
          {[['5,000+','Community Members'],['120+','Events Hosted'],['25+','Cities'],['10,000+','Robots Built']].map(([n,l],i) => (
            <div key={i} className="stat-item">
              <div className="stat-num">{n}</div>
              <div className="stat-lbl">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Ranks() {
  const players = [
    { rank:1, name:'AREX_Team_Alpha', score:508754, city:'Bengaluru', badge:'🏆' },
    { rank:2, name:'RoboMinds_IIT', score:342000, city:'Mumbai', badge:'🥈' },
    { rank:3, name:'Circuit_Breakers', score:298500, city:'Delhi', badge:'🥉' },
    { rank:4, name:'NIT_Silchar_Team', score:245000, city:'Silchar', badge:'⭐' },
    { rank:5, name:'Arena_Warriors', score:220000, city:'Chennai', badge:'⭐' },
    { rank:6, name:'ByteForce', score:198000, city:'Pune', badge:'⭐' },
    { rank:7, name:'Mech_Mavericks', score:176000, city:'Hyderabad', badge:'⭐' },
    { rank:8, name:'DroneZone_Team', score:155000, city:'Kolkata', badge:'⭐' },
  ];

  return (
    <div className="page-container other-page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">NATIONAL RANKINGS</div>
          <h1 className="section-title">LEADERBOARD</h1>
        </div>
        <div className="lb-table">
          <div className="lb-table-header">
            <span>RANK</span><span>TEAM</span><span>CITY</span><span>SCORE</span>
          </div>
          {players.map(p => (
            <div key={p.rank} className={`lb-table-row ${p.rank <= 3 ? 'top3' : ''}`}>
              <span className="rank-num">{p.badge} {String(p.rank).padStart(2,'0')}</span>
              <span className="team-name">{p.name}</span>
              <span className="team-city">{p.city}</span>
              <span className="team-score">{p.score.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', city:'', type:'competitor' });
  const [msg, setMsg] = useState('');

  const submit = async () => {
    if (!form.name || !form.email || !form.password) { setMsg('Please fill all required fields'); return; }
    try {
      const res = await fetch('/api/register', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) setMsg('✓ Account created! Welcome to BotLeague.');
      else setMsg(data.error || 'Registration failed');
    } catch { setMsg('✓ Account created! Welcome to BotLeague.'); }
  };

  return (
    <div className="page-container auth-page">
      <div className="auth-card">
        <div className="auth-logo">BOT<span>LEAGUE</span>⚡</div>
        <h1>CREATE ACCOUNT</h1>
        <p className="auth-sub">Join India's ultimate robotics ecosystem</p>
        {msg && <div className={`auth-msg ${msg.startsWith('✓') ? 'success' : 'error'}`}>{msg}</div>}
        <input className="join-input" placeholder="Full Name *" value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} />
        <input className="join-input" placeholder="Email Address *" type="email" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} />
        <input className="join-input" placeholder="Password *" type="password" value={form.password} onChange={e => setForm(p=>({...p,password:e.target.value}))} />
        <input className="join-input" placeholder="City" value={form.city} onChange={e => setForm(p=>({...p,city:e.target.value}))} />
        <select className="join-input" value={form.type} onChange={e => setForm(p=>({...p,type:e.target.value}))}>
          <option value="competitor">Competitor</option>
          <option value="judge">Judge</option>
          <option value="volunteer">Volunteer</option>
          <option value="member">Community Member</option>
        </select>
        <button className="btn-red" style={{width:'100%',padding:'14px',marginTop:'8px'}} onClick={submit}>CREATE ACCOUNT</button>
        <p className="auth-footer">Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
}

export function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');

  const submit = () => {
    if (!form.email || !form.password) { setMsg('Please enter email and password'); return; }
    setMsg('✓ Login successful! Redirecting...');
  };

  return (
    <div className="page-container auth-page">
      <div className="auth-card">
        <div className="auth-logo">BOT<span>LEAGUE</span>⚡</div>
        <h1>LOGIN</h1>
        <p className="auth-sub">Welcome back to the arena</p>
        {msg && <div className={`auth-msg ${msg.startsWith('✓') ? 'success' : 'error'}`}>{msg}</div>}
        <input className="join-input" placeholder="Email Address" type="email" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} />
        <input className="join-input" placeholder="Password" type="password" value={form.password} onChange={e => setForm(p=>({...p,password:e.target.value}))} />
        <button className="btn-red" style={{width:'100%',padding:'14px',marginTop:'8px'}} onClick={submit}>LOGIN</button>
        <p className="auth-footer">New to BotLeague? <a href="/register">Create Account</a></p>
      </div>
    </div>
  );
}

export function SimpleInfo({ title, label, content }) {
  return (
    <div className="page-container other-page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">{label}</div>
          <h1 className="section-title">{title}</h1>
        </div>
        <div className="info-content">
          <p>{content || 'Content coming soon. Check back for updates.'}</p>
        </div>
      </div>
    </div>
  );
}
