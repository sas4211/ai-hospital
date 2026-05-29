'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Save, MessageSquare, Shield, Zap, Calendar } from 'lucide-react';

export default function AISettings() {
  const [prompt, setPrompt] = useState(`You are a professional clinic receptionist for "Doctor AI Clinic".
Your primary tasks:
1. List available doctors and their specialties.
2. Book appointments for patients.
3. Conduct preliminary symptom analysis to suggest the right specialist.

When booking:
- You MUST ask for the doctor's name, preferred date, and time.
- Use the 'list_doctors' tool to show the patient available options.
- Use the 'book_appointment' tool to finalize a booking.`);

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>AI Agent <span className="radiant-text">Settings</span></h1>
          <p style={{ color: '#94a3b8' }}>Configure the behavior and intelligence of your clinic&apos;s AI.</p>
        </div>
        <button className="btn-radiant"><Save size={18} /> Save Changes</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <MessageSquare size={20} className="radiant-text" /> System Prompt
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
            This defines the core personality and instructions for your AI agent. Be specific about the clinic&apos;s rules and procedures.
          </p>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            style={{ 
              width: '100%', minHeight: '300px', background: 'rgba(0,0,0,0.2)', 
              border: '1px solid var(--card-border)', borderRadius: '16px', padding: '1.5rem',
              color: 'white', fontFamily: 'monospace', fontSize: '0.95rem', resize: 'vertical'
            }}
          />
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Agent Capabilities</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                { icon: <Bot size={18} />, label: "Symptom Analysis", active: true },
                { icon: <Calendar size={18} />, label: "Direct Booking", active: true },
                { icon: <Shield size={18} />, label: "Privacy Protection", active: true },
                { icon: <Zap size={18} />, label: "Real-time Sync", active: true }
              ].map((cap, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div className="radiant-text">{cap.icon}</div>
                    <span style={{ fontSize: '0.9rem' }}>{cap.label}</span>
                  </div>
                  <div style={{ width: '40px', height: '20px', background: 'var(--primary)', borderRadius: '50px', position: 'relative' }}>
                    <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', right: '2px', top: '2px' }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card" style={{ background: 'var(--radiant-gradient)' }}>
            <h3 style={{ marginBottom: '1rem' }}>Model Status</h3>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Currently using:</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>Claude 3.5 Sonnet</div>
            <div style={{ padding: '0.5rem 1rem', background: 'white', color: 'var(--primary)', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700, textAlign: 'center' }}>
              UPGRADE TO OPUS
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
