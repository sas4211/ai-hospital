'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock } from 'lucide-react';

export default function PrivacyPolicy() {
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
    <div className="container" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
      <Link href="/" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem', textDecoration: 'none' }}>
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{ padding: '3rem' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <Lock className="radiant-text" size={32} />
          <h1 style={{ fontSize: '2.5rem' }}>Privacy <span className="radiant-text">Policy</span></h1>
        </div>

        <div style={{ color: '#94a3b8', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>Last updated: May 6, 2026</p>
          
          <p style={{ marginBottom: '1.5rem' }}>At Doctor AI Clinic, we prioritize the privacy and security of our users. This policy explains how we collect, use, and protect your information.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>1. Data Collection</h3>
          <p style={{ marginBottom: '1.5rem' }}>We collect personal information such as your name, email, phone number, and medical history provided during booking or chat interactions. This data is used to provide tailored healthcare services.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>2. Data Security</h3>
          <p style={{ marginBottom: '1.5rem' }}>Your data is stored in encrypted databases powered by Supabase. We implement strict security protocols to prevent unauthorized access.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>3. Use of AI</h3>
          <p style={{ marginBottom: '1.5rem' }}>Our AI models process symptom descriptions to assist in routing you to the correct specialist. This processing is done securely, and your personal identifiers are protected.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>4. Third-Party Services</h3>
          <p style={{ marginBottom: '1.5rem' }}>We use Clerk for authentication and Supabase for our database. These providers maintain their own privacy standards in compliance with global regulations.</p>
        </div>
      </motion.div>
    </div>
  );
}
