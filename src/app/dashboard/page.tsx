'use client';

import { useEffect, useState, useMemo } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { createClient } from '@/utils/supabase/client';
import { syncUser } from '@/actions/user';
import { Json } from '@/types/supabase';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, Clock, FileText, CreditCard, Download, Sparkles, Activity, FileSpreadsheet } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Appointment {
  id: string;
  appointment_date: string;
  status: string;
  doctors: {
    name: string;
    specialty: string;
  };
}

interface Prescription {
  id: string;
  created_at: string;
  diagnosis: string | null;
  doctors: { name: string; specialty: string } | null;
  medications: Json;
}

interface Invoice {
  id: string;
  amount: number;
  status: string;
  created_at: string;
  doctors: { name: string } | null;
}

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [mounted, setMounted] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activeTab, setActiveTab] = useState<'appointments' | 'prescriptions' | 'billing'>('appointments');
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => {
      if (active) setMounted(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    async function initDashboard() {
      if (!mounted || !isLoaded || !user) return;

      try {
        await syncUser();
        const [aptRes, preRes, invRes] = await Promise.all([
          supabase.from('appointments').select('*, doctors(name, specialty)').eq('patient_id', user.id).order('appointment_date', { ascending: true }),
          supabase.from('prescriptions').select('*, doctors(name, specialty)').eq('patient_id', user.id).order('created_at', { ascending: false }),
          supabase.from('invoices').select('*, doctors(name)').eq('patient_id', user.id).order('created_at', { ascending: false })
        ]);

        if (aptRes.data) setAppointments(aptRes.data as unknown as Appointment[]);
        if (preRes.data) setPrescriptions(preRes.data as unknown as Prescription[]);
        if (invRes.data) setInvoices(invRes.data as unknown as Invoice[]);
      } catch (err) {
        console.error('Dashboard Init Error:', err);
      } finally {
        setLoading(false);
      }
    }

    initDashboard();
  }, [mounted, isLoaded, user, supabase]);

  if (!mounted || !isLoaded || loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          style={{ width: '45px', height: '45px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }}
        />
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Premium Global Navbar */}
      <Navbar />

      {/* Cinematic Golden Ambient Flare */}
      <div style={{ 
        position: 'absolute', top: '10%', left: '-10%', width: '40vw', height: '40vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.03) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <div className="container" style={{ padding: '8rem 2rem 6rem 2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Dashboard Welcome Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.3rem 0.8rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '50px', marginBottom: '0.8rem', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
              <Activity size={12} color="var(--primary)" />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>PATIENT PORTAL</span>
            </div>
            <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900, color: '#FFFFFF' }}>
              Welcome back, <span className="radiant-text">{user?.firstName || 'Patient'}</span>
            </h1>
            <p style={{ color: '#A39E93', fontSize: '0.95rem', marginTop: '0.2rem' }}>Review appointments, records, and prescriptions.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <UserButton />
          </motion.div>
        </header>

        {/* Dashboard Main Grid Layout */}
        <main className="dashboard-main">
          
          {/* Left Area: Main tab console */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Elegant Tabs switcher */}
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(212,175,55,0.1)' }}>
              {[
                { id: 'appointments', label: 'Appointments', icon: <Calendar size={15} /> },
                { id: 'prescriptions', label: 'Prescriptions', icon: <FileText size={15} /> },
                { id: 'billing', label: 'Billing Invoices', icon: <CreditCard size={15} /> }
              ].map((tab) => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'appointments' | 'prescriptions' | 'billing')}
                  className="btn-outline"
                  style={{ 
                    flex: '1 0 auto', border: 'none', borderRadius: '12px',
                    background: activeTab === tab.id ? 'var(--radiant-gradient)' : 'transparent',
                    color: activeTab === tab.id ? '#060503' : '#A39E93',
                    padding: '0.75rem 1.25rem', fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center',
                    boxShadow: activeTab === tab.id ? '0 4px 15px rgba(212,175,55,0.2)' : 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Glass Card Display */}
            <div className="glass-card" style={{ minHeight: '400px', borderColor: 'rgba(212,175,55,0.15)', padding: '2.5rem' }}>
              <AnimatePresence mode="wait">
                
                {/* APPOINTMENTS TAB */}
                {activeTab === 'appointments' && (
                  <motion.div key="apt" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Sparkles size={16} color="var(--primary)" /> Scheduled Appointments
                      </h3>
                      <Link href="/doctors" className="btn-radiant" style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem', borderRadius: '10px' }}>
                        <Plus size={14} /> New Booking
                      </Link>
                    </div>
                    {appointments.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '5rem 0', color: '#A39E93' }}>
                        <Clock size={48} style={{ marginBottom: '1.5rem', opacity: 0.15, color: 'var(--primary)', margin: '0 auto' }} />
                        <p style={{ fontSize: '0.95rem' }}>No active appointments scheduled.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gap: '1.25rem' }}>
                        {appointments.map((apt) => (
                          <div key={apt.id} className="glass-card" style={{ background: 'rgba(6, 5, 3, 0.4)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: 'rgba(212,175,55,0.08)', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.95rem' }}>{apt.doctors?.name || 'Unknown Doctor'}</div>
                              <div style={{ fontSize: '0.8rem', color: '#FFE89C', fontWeight: 600, marginTop: '0.1rem' }}>{apt.doctors?.specialty}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.9rem' }}>{new Date(apt.appointment_date).toLocaleDateString()}</div>
                              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: apt.status === 'confirmed' ? '#10b981' : '#f59e0b', marginTop: '0.2rem', letterSpacing: '0.05em' }}>{apt.status.toUpperCase()}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* PRESCRIPTIONS TAB */}
                {activeTab === 'prescriptions' && (
                  <motion.div key="pre" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#FFFFFF', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Sparkles size={16} color="var(--primary)" /> Issued Prescriptions
                    </h3>
                    {prescriptions.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '5rem 0', color: '#A39E93' }}>
                        <FileText size={48} style={{ marginBottom: '1.5rem', opacity: 0.15, color: 'var(--primary)', margin: '0 auto' }} />
                        <p style={{ fontSize: '0.95rem' }}>No medical prescriptions issued yet.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gap: '1.25rem' }}>
                        {prescriptions.map((pre) => (
                          <div key={pre.id} className="glass-card" style={{ background: 'rgba(6, 5, 3, 0.4)', padding: '1.5rem', borderColor: 'rgba(212,175,55,0.08)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                              <div>
                                <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.95rem' }}>Diagnosis: {pre.diagnosis || 'General Consultation'}</div>
                                <div style={{ fontSize: '0.8rem', color: '#FFE89C', fontWeight: 600 }}>Doctor: {pre.doctors?.name}</div>
                              </div>
                              <button className="btn-outline" style={{ border: 'none', color: 'var(--primary)', padding: '0.5rem' }}><Download size={18} /></button>
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#706B5E', fontWeight: 600 }}>Issued on {new Date(pre.created_at).toLocaleDateString()}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* BILLING TAB */}
                {activeTab === 'billing' && (
                  <motion.div key="bill" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#FFFFFF', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Sparkles size={16} color="var(--primary)" /> Billing & Invoices
                    </h3>
                    {invoices.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '5rem 0', color: '#A39E93' }}>
                        <CreditCard size={48} style={{ marginBottom: '1.5rem', opacity: 0.15, color: 'var(--primary)', margin: '0 auto' }} />
                        <p style={{ fontSize: '0.95rem' }}>No billing invoices outstanding.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gap: '1.25rem' }}>
                        {invoices.map((inv) => (
                          <div key={inv.id} className="glass-card" style={{ background: 'rgba(6, 5, 3, 0.4)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: 'rgba(212,175,55,0.08)', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                              <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>${inv.amount.toFixed(2)}</div>
                              <div style={{ fontSize: '0.8rem', color: '#A39E93', marginTop: '0.1rem' }}>Consultation Fee - {inv.doctors?.name}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: inv.status === 'paid' ? '#10b981' : '#f43f5e', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>{inv.status.toUpperCase()}</div>
                              {inv.status !== 'paid' && <button className="btn-radiant" style={{ padding: '0.4rem 1rem', fontSize: '0.72rem', borderRadius: '8px' }}>Pay Balance</button>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Area: Assistant Widget & Metrics cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* AI Callout widget with premium gradient */}
            <motion.div 
              className="glass-card" 
              style={{ 
                background: 'linear-gradient(135deg, #1C1811 0%, #12100C 100%)', 
                border: '1.5px solid var(--primary)',
                color: 'white', 
                padding: '2rem',
                boxShadow: '0 10px 30px rgba(212,175,55,0.15)'
              }}
            >
              <h3 style={{ marginBottom: '0.75rem', fontSize: '1.2rem', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={16} color="var(--primary)" /> Clinic Assistant
              </h3>
              <p style={{ fontSize: '0.88rem', marginBottom: '1.5rem', color: '#A39E93', lineHeight: 1.6 }}>
                Need help understanding a diagnosis or want to request a prescription refill?
              </p>
              <Link href="/chat" className="btn-radiant" style={{ width: '100%', justifyContent: 'center' }}>
                Chat with AI Assistant
              </Link>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div className="glass-card" style={{ padding: '2rem', borderColor: 'rgba(212,175,55,0.12)' }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: '#FFFFFF', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <FileSpreadsheet size={15} color="var(--primary)" /> Health Stats
              </h3>
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: '#A39E93' }}>Active Bookings</span>
                  <span style={{ fontWeight: 700, color: '#FFFFFF' }}>{appointments.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '0.75rem' }}>
                  <span style={{ color: '#A39E93' }}>Prescriptions Issued</span>
                  <span style={{ fontWeight: 700, color: '#FFFFFF' }}>{prescriptions.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span style={{ color: '#A39E93' }}>Unpaid Balances</span>
                  <span style={{ fontWeight: 700, color: invoices.filter(i => i.status !== 'paid').length > 0 ? '#f43f5e' : '#10b981' }}>
                    {invoices.filter(i => i.status !== 'paid').length}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

      </div>

      {/* Global Premium Footer */}
      <Footer />

      <style jsx global>{`
        .dashboard-main {
          display: grid;
          grid-template-columns: 3fr 1.1fr;
          gap: 2.5rem;
        }

        @media (max-width: 950px) {
          .dashboard-main {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
