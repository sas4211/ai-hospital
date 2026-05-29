'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Activity, Mail, Phone, MapPin, ShieldAlert, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      style={{ 
        borderTop: '1px solid rgba(212, 175, 55, 0.12)', 
        padding: '5rem 0 3rem 0', 
        position: 'relative', 
        zIndex: 100,
        background: 'linear-gradient(to bottom, #060503 0%, #0c0a06 100%)',
      }}
    >
      {/* Background soft lighting */}
      <div 
        style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: '50%', 
          transform: 'translateX(-50%)', 
          width: '60vw', 
          height: '20vw', 
          background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.02) 0%, transparent 80%)',
          pointerEvents: 'none',
          zIndex: -1 
        }} 
      />

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3.5rem', marginBottom: '4rem' }}>
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div
                style={{
                  background: 'var(--radiant-gradient)',
                  padding: '6px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Activity size={18} color="#060503" strokeWidth={2.5} />
              </div>
              <span 
                className="radiant-text" 
                style={{ 
                  fontFamily: 'var(--font-montserrat)', 
                  fontWeight: 900, 
                  fontSize: '1.25rem',
                  letterSpacing: '-0.02em',
                }}
              >
                DOCTOR AI
              </span>
            </Link>
            <p style={{ color: '#A39E93', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Redefining clinic environments through state-of-the-art agentic AI diagnostics and frictionless real-time patient booking.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              {[
                { 
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, 
                  href: 'https://twitter.com' 
                },
                { 
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>, 
                  href: 'https://github.com' 
                },
                { 
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>, 
                  href: 'https://linkedin.com' 
                },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    y: -4, 
                    borderColor: 'var(--primary)',
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.25)' 
                  }}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: '1px solid rgba(212, 175, 55, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFE89C',
                    background: 'rgba(18, 16, 12, 0.6)',
                    cursor: 'pointer',
                    transition: 'color 0.3s, background-color 0.3s',
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Directory Column 1 */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)', letterSpacing: '0.05em' }}>
              CLINIC PLATFORM
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem', color: '#A39E93', fontSize: '0.9rem' }}>
              <li>
                <Link href="/doctors" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  AI Symptom Checker
                </Link>
              </li>
              <li>
                <Link href="/chat" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Smart Scheduling Agent
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Patient Health Portal
                </Link>
              </li>
              <li>
                <Link href="/admin" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Central Administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Directory Column 2 */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)', letterSpacing: '0.05em' }}>
              RESOURCES & DATA
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem', color: '#A39E93', fontSize: '0.9rem' }}>
              <li>
                <Link href="/privacy" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  HIPAA & Privacy Policies
                </Link>
              </li>
              <li>
                <Link href="/terms" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Terms of Operations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer-link-hover" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Integrations Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinic Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-montserrat)', letterSpacing: '0.05em' }}>
              GLOBAL HEADQUARTERS
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#A39E93', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                <MapPin size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>123 Future Health St, Silicon Valley, CA, USA</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Phone size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>+1 (555) 000-0000 (24/7 Priority)</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <Mail size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                <span>care@doctorai.clinic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copywrite Section */}
        <div 
          style={{ 
            textAlign: 'center', 
            color: '#706B5E', 
            borderTop: '1px solid rgba(212, 175, 55, 0.12)', 
            paddingTop: '2rem', 
            fontSize: '0.8rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <p>&copy; {new Date().getFullYear()} DOCTOR AI GLOBAL NETWORK. Engineered for absolute medical care precision.</p>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <ShieldAlert size={14} color="var(--primary)" /> Encrypted Connection
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Sparkles size={14} color="var(--primary)" /> Gemini AI Powered
            </span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .footer-link-hover {
          transition: color 0.3s ease, padding-left 0.3s ease;
          display: inline-block;
        }
        .footer-link-hover:hover {
          color: var(--secondary) !important;
          padding-left: 4px;
        }
      `}</style>
    </footer>
  );
}
