'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactUs() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => {
      if (active) setMounted(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!mounted) return null;

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Premium Global Navbar */}
      <Navbar />

      {/* Cinematic Golden Ambient Flare */}
      <div style={{ 
        position: 'absolute', top: '20%', right: '-15%', width: '50vw', height: '50vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <div className="container" style={{ padding: '8rem 2rem 6rem 2rem', maxWidth: '1100px', position: 'relative', zIndex: 10 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4.5rem', alignItems: 'center' }}>
          
          {/* Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
              <Sparkles size={12} color="var(--primary)" />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>GET IN TOUCH</span>
            </div>

            <h1 style={{ fontSize: '3.6rem', marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
              Get in <span className="radiant-text">Touch</span>
            </h1>
            
            <p style={{ color: '#A39E93', marginBottom: '3.5rem', fontSize: '1.1rem', lineHeight: 1.7 }}>
              Have questions regarding AI hospital systems, pricing waitlists, or custom clinic sandbox deployments? Connect with our global support team 24/7.
            </p>

            {/* List of details with glowing gold badges */}
            <div style={{ display: 'grid', gap: '2.25rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <div style={{ width: '54px', height: '54px', background: 'var(--radiant-gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(212, 175, 55, 0.35)', flexShrink: 0 }}>
                  <Mail size={22} color="#060503" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#FFE89C', fontWeight: 700, letterSpacing: '0.05em' }}>EMAIL DISPATCH</div>
                  <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.05rem', marginTop: '0.1rem' }}>care@doctorai.clinic</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <div style={{ width: '54px', height: '54px', background: 'var(--radiant-gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(212, 175, 55, 0.35)', flexShrink: 0 }}>
                  <Phone size={22} color="#060503" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#FFE89C', fontWeight: 700, letterSpacing: '0.05em' }}>PHONE CALL</div>
                  <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.05rem', marginTop: '0.1rem' }}>+1 (555) 000-0000</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                <div style={{ width: '54px', height: '54px', background: 'var(--radiant-gradient)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(212, 175, 55, 0.35)', flexShrink: 0 }}>
                  <MapPin size={22} color="#060503" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#FFE89C', fontWeight: 700, letterSpacing: '0.05em' }}>HEADQUARTERS</div>
                  <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.05rem', marginTop: '0.1rem' }}>123 Future Health St, Silicon Valley, CA</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column inside Premium Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card"
            style={{ padding: '3.5rem 2.5rem', borderColor: 'rgba(212, 175, 55, 0.2)' }}
          >
            <form style={{ display: 'grid', gap: '1.75rem' }} onSubmit={(e) => { e.preventDefault(); alert("Message dispatched! Our support specialists will get back to you shortly."); }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.82rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>FULL NAME</label>
                <input type="text" className="btn-outline" style={{ width: '100%', borderRadius: '12px', background: 'rgba(6,5,3,0.5)', height: '48px' }} placeholder="John Doe" required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.82rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
                <input type="email" className="btn-outline" style={{ width: '100%', borderRadius: '12px', background: 'rgba(6,5,3,0.5)', height: '48px' }} placeholder="john@example.com" required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.82rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>MESSAGE DETAILS</label>
                <textarea className="btn-outline" style={{ width: '100%', borderRadius: '12px', background: 'rgba(6,5,3,0.5)', height: '140px', padding: '1rem', resize: 'none' }} placeholder="How can we assist you today?" required></textarea>
              </div>
              <button className="btn-radiant" style={{ width: '100%', justifyContent: 'center', height: '48px' }}>
                Send Dispatch Message <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Premium Global Footer */}
      <Footer />
    </div>
  );
}
