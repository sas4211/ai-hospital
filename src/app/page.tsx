'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bot, Calendar, Shield, Users, CheckCircle2, Star, Play, Sparkles, HeartPulse, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CinematicImage from '@/components/CinematicImage';
import WhatsAppSimulator from '@/components/WhatsAppSimulator';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => {
      if (active) setMounted(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
    }
  };

  if (!mounted) return null;

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)' }}>
      
      {/* Global Glassmorphic Navbar */}
      <Navbar onSimulateClick={() => {
        // Find and click the floating widget to trigger it, or just scroll to playground!
        const playground = document.getElementById('whatsapp-playground');
        playground?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }} />

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed', inset: 0, background: 'rgba(6, 5, 3, 0.95)', 
              zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '2rem', backdropFilter: 'blur(15px)'
            }}
            onClick={() => setShowDemo(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              style={{ 
                width: '100%', maxWidth: '900px', aspectRatio: '16/9', 
                background: '#060503', borderRadius: '32px', overflow: 'hidden',
                position: 'relative', border: '1px solid var(--primary)',
                boxShadow: '0 0 50px rgba(212, 175, 55, 0.25)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowDemo(false)}
                style={{ 
                  position: 'absolute', top: '1.5rem', right: '1.5rem', 
                  background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.3)', 
                  color: 'var(--primary)', padding: '0.6rem', borderRadius: '50%', cursor: 'pointer', zIndex: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
              <video 
                width="100%" 
                height="100%" 
                controls 
                autoPlay 
                muted 
                playsInline
                loop 
                style={{ minHeight: '480px', borderRadius: '24px', objectFit: 'cover' }}
              >
                <source src="/doctor-working-on-laptop-office.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Golden Background Ambient Lighting Flares */}
      <div style={{ 
        position: 'absolute', top: '-10%', right: '-5%', width: '50vw', height: '50vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />
      <div style={{ 
        position: 'absolute', top: '30%', left: '-10%', width: '40vw', height: '40vw', 
        background: 'radial-gradient(circle, rgba(170, 124, 17, 0.04) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <main style={{ position: 'relative', zIndex: 10, paddingTop: '5rem' }}>
        
        {/* Hero Section */}
        <section className="container" style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', 
          minHeight: '85vh', alignItems: 'center', padding: '6rem 0' 
        }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem 1.2rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '50px', marginBottom: '2rem', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
              <Star size={14} fill="var(--primary)" color="var(--primary)" />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>WORLD-CLASS CLINIC AI SAAS</span>
            </div>
            
            <h1 style={{ fontSize: '4.2rem', lineHeight: 1.1, marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
              The Future of <br />
              <span className="radiant-text">Healthcare</span> is Live.
            </h1>
            
            <p style={{ fontSize: '1.15rem', color: '#A39E93', marginBottom: '2.5rem', maxWidth: '520px', lineHeight: 1.7 }}>
              Redefining operations with hyper-intelligent AI receptionists and immediate WhatsApp booking sync. Elevate your medical practice today.
            </p>
            
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <Link href="/sign-up" className="btn-radiant" style={{ padding: '1rem 2.5rem' }}>
                Join the Network <ArrowRight size={18} />
              </Link>
              <button 
                className="btn-outline" 
                style={{ padding: '1rem 2.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                onClick={() => setShowDemo(true)}
              >
                <Play size={16} fill="currentColor" /> Watch Video
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            {/* Cinematic Enhanced Image */}
            <CinematicImage 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070" 
              alt="Professional clinical practitioner utilizing AI Hospital dashboards" 
              aspectRatio="4/3"
            />
            
            {/* Float Badge 1 */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="glass-card" 
              style={{ 
                position: 'absolute', top: '12%', left: '-8%', padding: '0.8rem 1.2rem', borderRadius: '18px',
                borderColor: 'rgba(212, 175, 55, 0.25)', background: 'rgba(10, 9, 6, 0.85)',
                display: 'flex', gap: '0.75rem', alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'
              }}
            >
              <div style={{ background: 'var(--radiant-gradient)', padding: '0.5rem', borderRadius: '10px', display: 'flex' }}>
                <Calendar size={16} color="#060503" />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: '#A39E93' }}>AI Match Rating</div>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#FFFFFF' }}>99.8% Accuracy</div>
              </div>
            </motion.div>

            {/* Float Badge 2 */}
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 2, ease: 'easeInOut' }}
              className="glass-card" 
              style={{ 
                position: 'absolute', bottom: '15%', right: '-5%', padding: '0.8rem 1.2rem', borderRadius: '18px',
                borderColor: 'rgba(212, 175, 55, 0.25)', background: 'rgba(10, 9, 6, 0.85)',
                display: 'flex', gap: '0.75rem', alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'
              }}
            >
              <div style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid var(--primary)', padding: '0.5rem', borderRadius: '10px', display: 'flex' }}>
                <HeartPulse size={16} color="var(--primary)" />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: '#A39E93' }}>Active Slots</div>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#FFFFFF' }}>Instant Sync</div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Feature Highlights Section */}
        <section style={{ padding: '8rem 0', position: 'relative' }}>
          <div 
            style={{ 
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '80vw', height: '35vw', background: 'radial-gradient(circle, rgba(212,175,55,0.02) 0%, transparent 70%)',
              pointerEvents: 'none', zIndex: -1
            }} 
          />

          <div className="container">
             <motion.div 
              initial="hidden"
              whileInView="visible"
              variants={containerVariants}
              viewport={{ once: true, margin: '-100px' }}
              style={{ textAlign: 'center', marginBottom: '6rem' }}
            >
              <h2 style={{ fontSize: '3rem', marginBottom: '1.25rem', fontFamily: 'var(--font-montserrat)' }}>
                World-Class <span className="radiant-text">SaaS Solutions</span>
              </h2>
              <p style={{ color: '#A39E93', maxWidth: '620px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
                Empowering hospital departments and private clinics with autonomous receptionist logic.
              </p>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
              {[
                { icon: <Bot size={24} color="#060503" />, title: "Gemini Symptom Diagnosis", desc: "Patient symptoms are automatically evaluated by advanced generative reasoning models before matching." },
                { icon: <Calendar size={24} color="#060503" />, title: "Unified Auto-Booking", desc: "Eliminate administrative lag. Instantly secure clinical slots directly inside our Postgres database." },
                { icon: <Shield size={24} color="#060503" />, title: "HIPAA Compliant Records", desc: "Supabase Row-Level Security (RLS) protects patient credentials, charts, and prescription data." },
                { icon: <Users size={24} color="#060503" />, title: "Practitioner Management", desc: "Manage doctors, shift rotations, and specialties from an advanced executive dashboard console." }
              ].map((f, i) => (
                <motion.div 
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="glass-card"
                  style={{ textAlign: 'center', padding: '3rem 2rem' }}
                >
                  <div style={{ 
                    width: '60px', height: '60px', background: 'var(--radiant-gradient)', 
                    borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 2rem auto', boxShadow: '0 5px 20px rgba(212, 175, 55, 0.2)'
                  }}>
                    {f.icon}
                  </div>
                  <h3 style={{ marginBottom: '1.2rem', fontSize: '1.25rem', color: '#FFFFFF' }}>{f.title}</h3>
                  <p style={{ color: '#A39E93', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WhatsApp Playground Interactive Section (THE CROWN JEWEL FEATURE) */}
        <section 
          id="whatsapp-playground"
          style={{ 
            padding: '8rem 0', 
            background: 'linear-gradient(to bottom, rgba(18, 16, 12, 0.4) 0%, rgba(6, 5, 3, 0) 100%)',
            borderTop: '1px solid rgba(212, 175, 55, 0.08)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.08)',
            position: 'relative'
          }}
        >
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '5rem', alignItems: 'center' }}>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
                <Sparkles size={12} color="var(--primary)" />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>INTERACTIVE PLAYGROUND</span>
              </div>
              
              <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)' }}>
                Experience Our <span className="radiant-text">WhatsApp Bot</span> Live
              </h2>
              
              <p style={{ color: '#A39E93', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                Test the autonomous clinic receptionist bot inside the smartphone simulator! Ask it to find a cardiologist, inquire about fee rates, or schedule a routine wellness checkup.
              </p>

              <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2.5rem' }}>
                {[
                  "🤖 Real-time conversational AI powered by Google Gemini",
                  "📅 Automatically parses slots and schedules inside Supabase DB",
                  "💬 Seamless integration with official WhatsApp Business Cloud API",
                  "✨ Zero code sandbox workspace — test immediately"
                ].map((point, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.95rem', color: '#FFE89C', fontWeight: 600 }}>
                    <CheckCircle2 size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link href="/sign-up" className="btn-radiant">
                  Deploy to Your Clinic <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>

            {/* Smart simulated phone console in the right column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: 'spring' }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <WhatsAppSimulator inline={true} />
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section style={{ padding: '8rem 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.25rem', fontFamily: 'var(--font-montserrat)' }}>
                How It <span className="radiant-text">Operates</span>
              </h2>
              <p style={{ color: '#A39E93', fontSize: '1.1rem' }}>Frictionless, modern medical care pipeline in four unified milestones.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
              {[
                { step: "01", title: "Patient Describes Symptoms", desc: "User types natural text queries describing health issues inside WhatsApp or patient chat assistant." },
                { step: "02", title: "Generative Diagnosis Match", desc: "Gemini interprets symptom details and suggests the optimal clinic specialty and practitioners." },
                { step: "03", title: "Secure Database Sync", desc: "Our scheduling parser books the slot, issuing secure invoice balances and database logs." },
                { step: "04", title: "Practitioner Preparation", desc: "The doctor reviews the structured summary generated by the AI before the patient enters the clinic." }
              ].map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="glass-card"
                  style={{ position: 'relative', overflow: 'hidden', padding: '3rem 2rem' }}
                >
                  <div style={{ 
                    fontSize: '4.5rem', fontWeight: 900, 
                    background: 'linear-gradient(to bottom, rgba(212,175,55,0.08) 0%, transparent 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    position: 'absolute', top: '10px', right: '20px', zIndex: 0,
                    userSelect: 'none'
                  }}>
                    {s.step}
                  </div>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.2rem', color: '#FFFFFF' }}>
                      <Sparkles size={16} color="var(--primary)" /> {s.title}
                    </h3>
                    <p style={{ color: '#A39E93', fontSize: '0.9rem', lineHeight: 1.6 }}>{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section style={{ padding: '8rem 0', background: 'rgba(18, 16, 12, 0.2)', borderTop: '1px solid rgba(212,175,55,0.06)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1.25rem', fontFamily: 'var(--font-montserrat)' }}>
                Premium <span className="radiant-text">Pricing Matrices</span>
              </h2>
              <p style={{ color: '#A39E93', fontSize: '1.1rem' }}>Harmonious plans designed for private practices and diagnostic networks.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', maxWidth: '950px', margin: '0 auto' }}>
              {/* Basic Plan */}
              <motion.div 
                whileHover={{ y: -5 }} 
                className="glass-card" 
                style={{ display: 'flex', flexDirection: 'column', padding: '3.5rem 2.5rem' }}
              >
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#FFFFFF' }}>Starter Practice</h3>
                  <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#FFFFFF' }}>
                    $49<span style={{ fontSize: '1rem', color: '#A39E93', fontWeight: 600 }}>/month</span>
                  </div>
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '1.2rem', marginBottom: '3rem', flex: 1 }}>
                  {["1 Custom AI Agent", "Up to 5 Practitioners", "100 Automated Appointments/mo", "Basic DB Sync & Analytics", "Priority Email Support"].map((li, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: '#A39E93' }}>
                      <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} /> <span>{li}</span>
                    </li>
                  ))}
                </ul>
                <button className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setShowDemo(true)}>
                  Watch Demo Video
                </button>
              </motion.div>

              {/* Pro Plan */}
              <motion.div 
                whileHover={{ y: -8 }} 
                className="glass-card" 
                style={{ 
                  display: 'flex', flexDirection: 'column', 
                  border: '2px solid var(--primary)', 
                  background: 'linear-gradient(rgba(18, 16, 12, 0.9), rgba(10, 9, 6, 0.95)), radial-gradient(circle at top right, rgba(212,175,55,0.15), transparent)',
                  padding: '3.5rem 2.5rem',
                  position: 'relative'
                }}
              >
                <div 
                  style={{ 
                    position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', 
                    background: 'var(--radiant-gradient)', padding: '6px 18px', borderRadius: '50px', 
                    fontSize: '0.72rem', fontWeight: 900, color: '#060503', letterSpacing: '0.08em' 
                  }}
                >
                  MOST POPULAR
                </div>
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#FFFFFF' }}>Clinic Enterprise</h3>
                  <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#FFFFFF' }}>
                    $149<span style={{ fontSize: '1rem', color: '#A39E93', fontWeight: 600 }}>/month</span>
                  </div>
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '1.2rem', marginBottom: '3rem', flex: 1 }}>
                  {[
                    "Unlimited Specialized AI Agents",
                    "Unlimited Doctors & Rotations",
                    "Unlimited Appointment DB Syncs",
                    "Real-time WhatsApp Integration API",
                    "Supabase Encrypted Cloud Database",
                    "24/7 Priority SLA Phone Support"
                  ].map((li, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: '#FFFFFF' }}>
                      <CheckCircle2 size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} /> <span>{li}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up" className="btn-radiant" style={{ width: '100%', justifyContent: 'center' }}>
                  Join Elite waitlist
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Global Call to Action */}
        <section className="container" style={{ padding: '8rem 0' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card" 
            style={{ 
              textAlign: 'center', padding: '6rem 2rem', 
              background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.08) 0%, transparent 80%)',
              borderColor: 'rgba(212,175,55,0.25)'
            }}
          >
            <h2 style={{ fontSize: '3.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
              Elevate Your <span className="radiant-text">Clinical Precision</span>
            </h2>
            <p style={{ color: '#A39E93', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: 1.6 }}>
              Join hundreds of medical networks automating scheduling and diagnostic match procedures globally.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/sign-up" className="btn-radiant" style={{ fontSize: '1.05rem', padding: '1rem 3rem' }}>
                Launch Clinic Sandbox Now <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Global Premium Footer */}
      <Footer />
    </div>
  );
}
