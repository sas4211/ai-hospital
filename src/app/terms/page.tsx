'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';

export default function TermsOfService() {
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
          <Shield className="radiant-text" size={32} />
          <h1 style={{ fontSize: '2.5rem' }}>Terms of <span className="radiant-text">Service</span></h1>
        </div>

        <div style={{ color: '#94a3b8', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '1.5rem' }}>Last updated: May 6, 2026</p>
          
          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>1. Agreement to Terms</h3>
          <p style={{ marginBottom: '1.5rem' }}>By accessing or using Doctor AI Clinic, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>2. AI Medical Disclaimer</h3>
          <p style={{ marginBottom: '1.5rem' }}>Our AI assistant provides information based on preliminary analysis. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>3. User Accounts</h3>
          <p style={{ marginBottom: '1.5rem' }}>When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.</p>

          <h3 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>4. Appointment Cancellation</h3>
          <p style={{ marginBottom: '1.5rem' }}>Cancellations must be made at least 24 hours before the scheduled appointment. Failure to do so may result in a cancellation fee.</p>
        </div>
      </motion.div>
    </div>
  );
}
