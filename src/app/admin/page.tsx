'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/utils/supabase/client';
import { motion } from 'framer-motion';
import { Users, Calendar, Stethoscope, TrendingUp } from 'lucide-react';

interface AppointmentWithDetails {
  profiles: { first_name: string; last_name: string } | null;
  doctors: { name: string } | null;
  appointment_date: string;
  status: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    appointments: 0,
    doctors: 0
  });
  const [recentAppointments, setRecentAppointments] = useState<AppointmentWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchStats() {
      const [patientsRes, appointmentsRes, doctorsRes, recentRes] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('appointments').select('*', { count: 'exact', head: true }),
        supabase.from('doctors').select('*', { count: 'exact', head: true }),
        supabase.from('appointments').select('*, profiles(first_name, last_name), doctors(name)').order('created_at', { ascending: false }).limit(5)
      ]);

      setStats({
        patients: patientsRes.count || 0,
        appointments: appointmentsRes.count || 0,
        doctors: doctorsRes.count || 0
      });
      setRecentAppointments((recentRes.data as unknown as AppointmentWithDetails[]) || []);
      setLoading(false);
    }

    fetchStats();
  }, [supabase]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 }
    })
  };

  if (loading) return <div>Loading Admin Dashboard...</div>;

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Clinic <span className="radiant-text">Overview</span></h1>
        <p style={{ color: '#94a3b8' }}>Real-time statistics and management for Doctor AI.</p>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        {[
          { label: 'Total Patients', value: stats.patients, icon: <Users />, color: 'var(--primary)' },
          { label: 'Total Appointments', value: stats.appointments, icon: <Calendar />, color: 'var(--secondary)' },
          { label: 'Active Doctors', value: stats.doctors, icon: <Stethoscope />, color: 'var(--accent)' },
          { label: 'Bot Interactions', value: '1,284', icon: <TrendingUp />, color: '#10b981' }
        ].map((s, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="glass-card"
            style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
          >
            <div style={{ 
              width: '60px', height: '60px', borderRadius: '16px', 
              background: `rgba(${s.color === 'var(--primary)' ? '99, 102, 241' : s.color === 'var(--secondary)' ? '168, 85, 247' : '244, 63, 94'}, 0.1)`,
              color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{s.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{s.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card"
        >
          <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <TrendingUp size={20} className="radiant-text" /> Recent Appointments
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.85rem' }}>
                <th style={{ padding: '1rem' }}>Patient</th>
                <th style={{ padding: '1rem' }}>Doctor</th>
                <th style={{ padding: '1rem' }}>Date</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((apt, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--card-border)' }}>
                  <td style={{ padding: '1.2rem' }}>{apt.profiles?.first_name} {apt.profiles?.last_name}</td>
                  <td style={{ padding: '1.2rem' }}>{apt.doctors?.name}</td>
                  <td style={{ padding: '1.2rem' }}>{new Date(apt.appointment_date).toLocaleDateString()}</td>
                  <td style={{ padding: '1.2rem' }}>
                    <span style={{ 
                      padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem',
                      background: apt.status === 'confirmed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      color: apt.status === 'confirmed' ? '#10b981' : '#f59e0b'
                    }}>
                      {apt.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card"
        >
          <h3 style={{ marginBottom: '1.5rem' }}>Bot Performance</h3>
          <div style={{ padding: '2rem', textAlign: 'center', border: '2px dashed var(--card-border)', borderRadius: '20px' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>98%</div>
            <div style={{ color: '#94a3b8' }}>AI Accuracy</div>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Response Speed</span>
              <span className="radiant-text">0.8s</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '92%' }}
                style={{ height: '100%', background: 'var(--radiant-gradient)', borderRadius: '10px' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
