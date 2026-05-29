'use client';

import { useEffect, useState, use, useMemo } from 'react';
import { Json } from '@/types/supabase';
import { createClient } from '@/utils/supabase/client';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Save, FileText, Pill } from 'lucide-react';

interface Medication {
  name: string;
  dosage: string;
  duration: string;
}

interface Appointment {
  id: string;
  doctor_id: string;
  patient_id: string;
  profiles: { first_name: string; last_name: string } | null;
}

export default function CreatePrescription({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [advice, setAdvice] = useState('');
  const [medications, setMedications] = useState<Medication[]>([{ name: '', dosage: '', duration: '' }]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchAppointment() {
      const { data, error } = await supabase
        .from('appointments')
        .select('*, profiles(first_name, last_name)')
        .eq('id', id)
        .single();
      
      if (!error && data) {
        setAppointment(data as unknown as Appointment);
      }
      setLoading(false);
    }
    fetchAppointment();
  }, [id, supabase]);

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', duration: '' }]);
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    const newMeds = [...medications];
    newMeds[index][field] = value;
    setMedications(newMeds);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointment) return;

    setSaving(true);
    const { error } = await supabase.from('prescriptions').insert({
      appointment_id: appointment.id,
      doctor_id: appointment.doctor_id,
      patient_id: appointment.patient_id,
      symptoms,
      diagnosis,
      advice,
      medications: medications.filter(m => m.name) as unknown as Json
    });

    if (!error) {
      router.push('/admin/appointments');
    } else {
      alert('Error saving prescription: ' + error.message);
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Loading appointment details...</div>;
  if (!appointment) return <div style={{ padding: '5rem', textAlign: 'center' }}>Appointment not found.</div>;

  return (
    <div className="container" style={{ maxWidth: '800px', padding: '4rem 2rem' }}>
      <button onClick={() => router.back()} className="btn-outline" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: '3rem' }}>
        <header style={{ marginBottom: '3rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ background: 'var(--radiant-gradient)', padding: '0.75rem', borderRadius: '14px' }}>
              <FileText size={24} />
            </div>
            <h1 style={{ fontSize: '2rem' }}>Digital <span className="radiant-text">Prescription</span></h1>
          </div>
          <p style={{ color: '#94a3b8' }}>Patient: <span style={{ color: 'white', fontWeight: 600 }}>{appointment.profiles?.first_name} {appointment.profiles?.last_name}</span></p>
        </header>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Symptoms</label>
              <textarea 
                className="btn-outline" 
                style={{ width: '100%', minHeight: '100px', textAlign: 'left', borderRadius: '16px', padding: '1rem', background: 'rgba(0,0,0,0.2)' }}
                placeholder="List observed symptoms..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Diagnosis</label>
              <textarea 
                className="btn-outline" 
                style={{ width: '100%', minHeight: '100px', textAlign: 'left', borderRadius: '16px', padding: '1rem', background: 'rgba(0,0,0,0.2)' }}
                placeholder="Final diagnosis..."
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Pill size={18} className="radiant-text" /> Medications
              </label>
              <button type="button" onClick={addMedication} className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                <Plus size={14} /> Add
              </button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {medications.map((med, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 40px', gap: '1rem', alignItems: 'center' }}>
                  <input 
                    type="text" 
                    placeholder="Medicine Name" 
                    className="btn-outline" 
                    style={{ textAlign: 'left', borderRadius: '12px', fontSize: '0.85rem' }}
                    value={med.name}
                    onChange={(e) => updateMedication(i, 'name', e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="Dosage" 
                    className="btn-outline" 
                    style={{ textAlign: 'left', borderRadius: '12px', fontSize: '0.85rem' }}
                    value={med.dosage}
                    onChange={(e) => updateMedication(i, 'dosage', e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="Duration" 
                    className="btn-outline" 
                    style={{ textAlign: 'left', borderRadius: '12px', fontSize: '0.85rem' }}
                    value={med.duration}
                    onChange={(e) => updateMedication(i, 'duration', e.target.value)}
                  />
                  {medications.length > 1 && (
                    <button type="button" onClick={() => removeMedication(i)} style={{ color: '#f43f5e', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Advice / Instructions</label>
            <textarea 
              className="btn-outline" 
              style={{ width: '100%', minHeight: '120px', textAlign: 'left', borderRadius: '16px', padding: '1rem', background: 'rgba(0,0,0,0.2)' }}
              placeholder="Further instructions for the patient..."
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-radiant" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', padding: '1.25rem' }} disabled={saving}>
            {saving ? 'Saving...' : <><Save size={20} /> Issue Prescription</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
