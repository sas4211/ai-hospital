'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/utils/supabase/client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, CheckCircle, XCircle, Clock, FileText, CreditCard } from 'lucide-react';

interface Appointment {
  id: string;
  doctor_id: string;
  patient_id: string;
  appointment_date: string;
  status: string;
  reason: string | null;
  profiles: { first_name: string; last_name: string } | null;
  doctors: { name: string; specialty: string; consultation_fee: number | null } | null;
}

export default function AppointmentsManager() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchAppointments() {
      const { data } = await supabase
        .from('appointments')
        .select('*, profiles(first_name, last_name), doctors(name, specialty, consultation_fee)')
        .order('appointment_date', { ascending: true });
      
      setAppointments((data as unknown as Appointment[]) || []);
      setLoading(false);
    }
    fetchAppointments();
  }, [supabase]);

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status: newStatus })
      .eq('id', id);
    
    if (!error) {
      setAppointments(prev => prev.map(apt => apt.id === id ? { ...apt, status: newStatus } : apt));
    }
  };

  const createInvoice = async (apt: Appointment) => {
    const { error } = await supabase.from('invoices').insert({
      appointment_id: apt.id,
      patient_id: apt.patient_id,
      doctor_id: apt.doctor_id,
      amount: apt.doctors?.consultation_fee || 50.00,
      status: 'unpaid'
    });

    if (!error) {
      alert('Invoice created successfully!');
    } else {
      alert('Error creating invoice: ' + error.message);
    }
  };

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Appointment <span className="radiant-text">Manager</span></h1>
          <p style={{ color: '#94a3b8' }}>Review and manage patient bookings.</p>
        </div>
        <button className="btn-outline"><Calendar size={18} /> Calendar View</button>
      </header>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem' }}>Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '5rem' }}>
             <Clock size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
             <p>No appointments found in the system.</p>
          </div>
        ) : appointments.map((apt) => (
          <motion.div 
            key={apt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem' }}
          >
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', minWidth: '80px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800 }} className="radiant-text">
                  {new Date(apt.appointment_date).toLocaleDateString(undefined, { day: '2-digit', month: 'short' })}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  {new Date(apt.appointment_date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div style={{ width: '2px', height: '40px', background: 'var(--card-border)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{apt.profiles?.first_name} {apt.profiles?.last_name}</div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>Reason: {apt.reason || 'General Consultation'}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Doctor</div>
                <div style={{ fontWeight: 600 }}>{apt.doctors?.name}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ 
                padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700,
                background: apt.status === 'confirmed' ? 'rgba(16, 185, 129, 0.1)' : apt.status === 'cancelled' ? 'rgba(244, 63, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                color: apt.status === 'confirmed' ? '#10b981' : apt.status === 'cancelled' ? '#f43f5e' : '#f59e0b'
              }}>
                {apt.status.toUpperCase()}
              </span>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {apt.status === 'pending' ? (
                  <>
                    <button onClick={() => handleStatusUpdate(apt.id, 'confirmed')} className="btn-outline" style={{ border: 'none', color: '#10b981', padding: '0.5rem' }} title="Confirm"><CheckCircle size={20} /></button>
                    <button onClick={() => handleStatusUpdate(apt.id, 'cancelled')} className="btn-outline" style={{ border: 'none', color: '#f43f5e', padding: '0.5rem' }} title="Cancel"><XCircle size={20} /></button>
                  </>
                ) : apt.status === 'confirmed' ? (
                  <>
                    <Link href={`/admin/appointments/${apt.id}/prescribe`} className="btn-outline" style={{ border: 'none', color: 'var(--primary)', padding: '0.5rem' }} title="Prescribe"><FileText size={20} /></Link>
                    <button onClick={() => createInvoice(apt)} className="btn-outline" style={{ border: 'none', color: 'var(--secondary)', padding: '0.5rem' }} title="Create Invoice"><CreditCard size={20} /></button>
                  </>
                ) : null}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

