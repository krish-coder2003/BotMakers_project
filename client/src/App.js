import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Events from './pages/Events';
import Programs from './pages/Programs';
import { Community, Ranks, Register, Login, SimpleInfo } from './pages/OtherPages';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/community" element={<Community />} />
        <Route path="/ranks" element={<Ranks />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/team" element={<SimpleInfo title="JOIN THE TEAM" label="CAREERS" content="We're looking for passionate individuals to help run events, develop technology, and grow India's robotics ecosystem. Check back soon for open roles." />} />
        <Route path="/sponsorships" element={<SimpleInfo title="SPONSORSHIPS" label="PARTNER WITH US" content="Partner with BotLeague to reach India's top engineering talent. Contact our partnerships team for custom packages." />} />
        <Route path="/help" element={<SimpleInfo title="HELP CENTER" label="SUPPORT" content="Have a question? Browse our FAQ or reach out to our support team. We're here to help you compete." />} />
        <Route path="/contact" element={<SimpleInfo title="CONTACT US" label="GET IN TOUCH" content="Reach us at contact@botleague.in | For event queries, sponsorships, or technical support." />} />
        <Route path="/legal" element={<SimpleInfo title="LEGAL" label="TERMS & PRIVACY" content="By using BotLeague, you agree to our Terms of Service and Privacy Policy. All competition rules are binding." />} />
        <Route path="/rulebooks" element={<SimpleInfo title="RULEBOOKS" label="COMPETITION RULES" content="Download the latest competition rulebooks for each discipline. Rules are updated each season." />} />
      </Routes>
      <Footer />
    </Router>
  );
}
