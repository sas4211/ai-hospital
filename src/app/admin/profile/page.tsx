'use client';

import { motion } from 'framer-motion';
import { UserCircle, MapPin, Phone, Mail, Clock, Globe, ShieldCheck } from 'lucide-react';

export default function ClinicProfile() {
  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Clinic <span className="radiant-text">Profile</span></h1>
        <p style={{ color: '#94a3b8' }}>Manage your practice&apos;s public information and settings.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ textAlign: 'center' }}>
            <div style={{ 
              width: '120px', height: '120px', borderRadius: '50%', background: 'var(--radiant-gradient)', 
              margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '4px solid rgba(255,255,255,0.1)'
            }}>
              <UserCircle size={64} color="white" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Doctor AI Global</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Decentralized Medical Network</p>
            <button className="btn-outline" style={{ width: '100%' }}>Change Logo</button>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <ShieldCheck className="radiant-text" size={20} /> Verification
            </h3>
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
               <div style={{ color: '#10b981', fontWeight: 700, fontSize: '0.8rem' }}>VERIFIED CLINIC</div>
               <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>License #AI-992-HOS</div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card">
          <h3 style={{ marginBottom: '2rem' }}>Practice Details</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Clinic Name</label>
                <input type="text" className="btn-outline" defaultValue="Doctor AI Global" style={{ width: '100%', textAlign: 'left', borderRadius: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="email" className="btn-outline" defaultValue="contact@doctorai.global" style={{ width: '100%', paddingLeft: '2.5rem', textAlign: 'left', borderRadius: '12px' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="text" className="btn-outline" defaultValue="+1 (555) 000-AI01" style={{ width: '100%', paddingLeft: '2.5rem', textAlign: 'left', borderRadius: '12px' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Location</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="text" className="btn-outline" defaultValue="Silicon Valley, CA" style={{ width: '100%', paddingLeft: '2.5rem', textAlign: 'left', borderRadius: '12px' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Website</label>
                <div style={{ position: 'relative' }}>
                  <Globe size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="text" className="btn-outline" defaultValue="www.doctorai.global" style={{ width: '100%', paddingLeft: '2.5rem', textAlign: 'left', borderRadius: '12px' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Operating Hours</label>
                <div style={{ position: 'relative' }}>
                  <Clock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="text" className="btn-outline" defaultValue="Mon-Fri, 9AM - 6PM" style={{ width: '100%', paddingLeft: '2.5rem', textAlign: 'left', borderRadius: '12px' }} />
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
             <button className="btn-outline">Cancel</button>
             <button className="btn-radiant">Update Profile</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
