'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Search, UserPlus, Filter, MoreVertical } from 'lucide-react';

interface Patient {
  id: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  role: string | null;
  created_at: string | null;
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchPatients() {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'patient')
        .order('created_at', { ascending: false });
      
      setPatients(data || []);
      setLoading(false);
    }
    fetchPatients();
  }, [supabase]);

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Patient <span className="radiant-text">Database</span></h1>
          <p style={{ color: '#94a3b8' }}>Manage and view all registered patients.</p>
        </div>
        <button className="btn-radiant"><UserPlus size={18} /> Add Patient</button>
      </header>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--card-border)', display: 'flex', gap: '1rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input 
              type="text" 
              className="btn-outline" 
              placeholder="Search by name, ID, or phone..." 
              style={{ width: '100%', paddingLeft: '3rem', textAlign: 'left', borderRadius: '12px' }}
            />
          </div>
          <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Filter size={18} /> Filter</button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.85rem' }}>
              <th style={{ padding: '1.2rem' }}>Patient Name</th>
              <th style={{ padding: '1.2rem' }}>ID</th>
              <th style={{ padding: '1.2rem' }}>Joined Date</th>
              <th style={{ padding: '1.2rem' }}>Status</th>
              <th style={{ padding: '1.2rem' }}></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
               <tr><td colSpan={5} style={{ textAlign: 'center', padding: '3rem' }}>Loading patients...</td></tr>
            ) : patients.length === 0 ? (
               <tr><td colSpan={5} style={{ textAlign: 'center', padding: '3rem' }}>No patients found.</td></tr>
            ) : patients.map((patient) => (
              <tr key={patient.id} style={{ borderTop: '1px solid var(--card-border)' }}>
                <td style={{ padding: '1.2rem' }}>
                  <div style={{ fontWeight: 600 }}>{patient.first_name} {patient.last_name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{patient.phone || 'No phone'}</div>
                </td>
                <td style={{ padding: '1.2rem', fontSize: '0.8rem', fontFamily: 'monospace' }}>{patient.id.slice(0, 8)}...</td>
                <td style={{ padding: '1.2rem' }}>{new Date(patient.created_at || '').toLocaleDateString()}</td>
                <td style={{ padding: '1.2rem' }}>
                  <span style={{ padding: '4px 12px', borderRadius: '50px', fontSize: '0.7rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>ACTIVE</span>
                </td>
                <td style={{ padding: '1.2rem', textAlign: 'right' }}>
                  <button className="btn-outline" style={{ border: 'none', padding: '0.5rem' }}><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
