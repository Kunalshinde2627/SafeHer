import { useState } from 'react';
import './SafetyResources.css';

const RESOURCES = [
  {
    category: 'Personal Safety Tips', icon: '🛡️',
    items: [
      { q: 'How to stay safe while walking alone?', a: 'Stay in well-lit areas, be aware of your surroundings, keep your phone charged, share your location with a trusted contact, and trust your instincts.' },
      { q: 'What to do if you feel you are being followed?', a: 'Enter a public place like a shop or restaurant, call someone, change direction multiple times, and if necessary call 100 (Police) immediately.' },
      { q: 'How to carry yourself confidently?', a: 'Walk with purpose, make eye contact, avoid looking at your phone while walking, and project confidence through your body language.' }
    ]
  },
  {
    category: 'Travel Safety', icon: '✈️',
    items: [
      { q: 'How to stay safe in public transport?', a: 'Sit near other passengers, keep your belongings close, note emergency exits, share your travel details with someone, and use official transport services.' },
      { q: 'Safety tips for solo travel?', a: 'Research your destination, keep copies of documents, register with your embassy, share itinerary with family, and keep emergency numbers saved.' }
    ]
  },
  {
    category: 'Online Safety', icon: '💻',
    items: [
      { q: 'How to protect yourself from online harassment?', a: 'Use strong privacy settings, do not share personal information publicly, block and report harassers, save evidence, and report to cybercrime helpline 1930.' },
      { q: 'How to stay safe on social media?', a: 'Review privacy settings regularly, be cautious about location sharing, avoid accepting requests from strangers, and use two-factor authentication.' }
    ]
  },
  {
    category: 'Workplace Safety', icon: '🏢',
    items: [
      { q: 'What to do if you face harassment at work?', a: 'Document incidents with dates and details, report to HR or the Internal Complaints Committee (ICC), seek support from trusted colleagues, and know your legal rights under POSH Act.' },
      { q: 'How to handle an unsafe work environment?', a: 'Report to your manager or HR, document everything, seek legal advice if needed, and contact the National Commission for Women if required.' }
    ]
  },
  {
    category: 'Emergency Preparedness', icon: '🆘',
    items: [
      { q: 'What numbers should I have saved?', a: 'Police: 100, Ambulance: 108, Women Helpline: 1091, Emergency: 112, Cyber Crime: 1930, Child Helpline: 1098, Fire: 101.' },
      { q: 'How to create a personal safety plan?', a: 'Identify safe places near your home and work, share your plan with trusted contacts, keep your phone charged, know your emergency contacts by heart, and practice using SafeHer SOS.' }
    ]
  },
  {
    category: 'Cyber Safety', icon: '🔐',
    items: [
      { q: 'How to report cybercrime?', a: 'Visit cybercrime.gov.in or call 1930. Document all evidence including screenshots, URLs, and timestamps before reporting.' },
      { q: 'How to protect your personal data?', a: 'Use strong unique passwords, enable two-factor authentication, avoid public Wi-Fi for sensitive activities, and regularly review app permissions.' }
    ]
  }
];

const ResourceSection = ({ section }) => {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="resource-section">
      <h3 className="resource-category">{section.icon} {section.category}</h3>
      {section.items.map((item, i) => (
        <div key={i} className={`resource-item ${openIndex === i ? 'open' : ''}`}>
          <button className="resource-question" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <span>{item.q}</span>
            <span className="resource-chevron">{openIndex === i ? '▲' : '▼'}</span>
          </button>
          {openIndex === i && <div className="resource-answer">{item.a}</div>}
        </div>
      ))}
    </div>
  );
};

const SafetyResources = () => (
  <div className="page-content">
    <div className="page-header">
      <h1>📚 Safety Resources</h1>
      <p>Educational resources to help you stay safe</p>
    </div>
    <div className="alert-banner alert-banner-danger" style={{ marginBottom: 24 }}>
      🆘 In an emergency, call <strong>112</strong> immediately. Do not wait.
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {RESOURCES.map((section, i) => <ResourceSection key={i} section={section} />)}
    </div>
    <div className="card" style={{ marginTop: 24, background: 'linear-gradient(135deg, #f5f3ff, #fdf2f8)', border: '1px solid #ddd6fe' }}>
      <h3 style={{ fontWeight: 700, marginBottom: 12 }}>📞 Important Helplines</h3>
      <div className="grid-3">
        {[
          { name: 'Police', number: '100' }, { name: 'Ambulance', number: '108' },
          { name: 'Women Helpline', number: '1091' }, { name: 'Emergency', number: '112' },
          { name: 'Cyber Crime', number: '1930' }, { name: 'Child Helpline', number: '1098' }
        ].map(h => (
          <a key={h.number} href={`tel:${h.number}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: 'white', borderRadius: 8, border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--text)', fontWeight: 600, transition: 'var(--transition)' }}>
            <span>{h.name}</span><span style={{ color: 'var(--primary)' }}>{h.number}</span>
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default SafetyResources;
