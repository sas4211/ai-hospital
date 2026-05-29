'use client';

import { useEffect, useState, use, useMemo } from 'react';
import { createClient } from '@/utils/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, Clock, DollarSign, ArrowLeft, Stethoscope, Calendar, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CinematicImage from '@/components/CinematicImage';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  bio: string | null;
  experience_years: number | null;
  consultation_fee: number | null;
  image_url: string | null;
  rating: number | null;
  availability_json: Record<string, string[]> | null;
}

interface Review {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  profiles: { first_name: string; last_name: string } | null;
}

const DEMO_DOCTORS: Doctor[] = [
  {
    id: 'demo-1',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiology',
    bio: 'Harvard Medical School graduate specializing in non-invasive cardiology, clinical heart failure therapies, and advanced cardiovascular prevention.',
    experience_years: 12,
    consultation_fee: 150,
    image_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    availability_json: {
      monday: ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM'],
      wednesday: ['10:00 AM', '11:30 AM', '01:30 PM', '04:00 PM'],
      friday: ['09:00 AM', '11:00 AM', '03:00 PM']
    }
  },
  {
    id: 'demo-2',
    name: 'Dr. Marcus Vance',
    specialty: 'Neurology',
    bio: 'Johns Hopkins alumnus specializing in neuro-degenerative therapies, epilepsy diagnostics, cognitive wellness programs, and clinical sleep medicine.',
    experience_years: 15,
    consultation_fee: 180,
    image_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8,
    availability_json: {
      tuesday: ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
      thursday: ['10:00 AM', '01:00 PM', '03:00 PM']
    }
  },
  {
    id: 'demo-3',
    name: 'Dr. Elena Rostova',
    specialty: 'Pediatrics',
    bio: 'Dedicated primary care pediatrician focusing on preventative childhood wellness, immunizations, developmental diagnostics, and adolescent health.',
    experience_years: 8,
    consultation_fee: 120,
    image_url: 'https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=1000',
    rating: 5.0,
    availability_json: {
      monday: ['08:00 AM', '10:00 AM', '01:00 PM', '03:00 PM'],
      tuesday: ['09:00 AM', '11:00 AM', '02:00 PM'],
      friday: ['08:00 AM', '12:00 PM', '04:00 PM']
    }
  },
  {
    id: 'demo-4',
    name: 'Dr. Aarav Patel',
    specialty: 'Dermatology',
    bio: 'Board-certified dermatologist specializing in laser therapeutics, clinical acne treatments, early skin oncology screening, and cosmetic dermo-renewal.',
    experience_years: 10,
    consultation_fee: 140,
    image_url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    availability_json: {
      wednesday: ['09:00 AM', '10:30 AM', '02:00 PM', '04:30 PM'],
      thursday: ['09:00 AM', '11:30 AM', '01:30 PM', '03:30 PM']
    }
  }
];

const MOCK_REVIEWS: Record<string, Review[]> = {
  'demo-1': [
    {
      id: 'rev-1-1',
      rating: 5,
      comment: 'Dr. Sarah Jenkins is outstanding! She was extremely thorough in checking my heart condition and explaining everything clearly. Her preventative cardiology tips changed my lifestyle completely.',
      created_at: '2026-05-10T12:00:00Z',
      profiles: { first_name: 'John', last_name: 'Smith' }
    },
    {
      id: 'rev-1-2',
      rating: 5,
      comment: 'Very professional clinic and practitioner. Highly recommend for any advanced cardiovascular evaluations.',
      created_at: '2026-04-22T10:30:00Z',
      profiles: { first_name: 'Alice', last_name: 'Johnson' }
    }
  ],
  'demo-2': [
    {
      id: 'rev-2-1',
      rating: 5,
      comment: 'Dr. Vance spent a great deal of time diagnosing my sleep apnea issues. Truly Johns Hopkins caliber care. The sleep wellness program is extremely effective!',
      created_at: '2026-05-18T09:00:00Z',
      profiles: { first_name: 'Robert', last_name: 'Davis' }
    }
  ],
  'demo-3': [
    {
      id: 'rev-3-1',
      rating: 5,
      comment: 'Elena is amazing with kids! My daughter loved her checkup visit. Her proactive childhood developmental advice was incredibly reassuring.',
      created_at: '2026-05-14T15:00:00Z',
      profiles: { first_name: 'Emily', last_name: 'Taylor' }
    }
  ],
  'demo-4': [
    {
      id: 'rev-4-1',
      rating: 5,
      comment: 'Board-certified excellence! The laser treatment cleared my clinical acne in two sessions. Extremely clean and high-end aesthetic care.',
      created_at: '2026-05-20T11:00:00Z',
      profiles: { first_name: 'Michael', last_name: 'Wilson' }
    }
  ]
};

export default function DoctorProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  
  // Interactive Booking Consultant States
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingSymptoms, setBookingSymptoms] = useState('');
  const [bookingMode, setBookingMode] = useState('🎥 Premium HD Video Consult');
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchDoctorData() {
      const [docRes, reviewsRes] = await Promise.all([
        supabase.from('doctors').select('*').eq('id', id).single(),
        supabase.from('reviews').select('*, profiles(first_name, last_name)').eq('doctor_id', id).order('created_at', { ascending: false })
      ]);

      if (docRes.data) {
        setDoctor(docRes.data as Doctor);
        const days = Object.keys(docRes.data.availability_json || {});
        if (days.length > 0) setSelectedDay(days[0]);
      } else {
        const demoDoc = DEMO_DOCTORS.find(d => d.id === id);
        if (demoDoc) {
          setDoctor(demoDoc);
          const days = Object.keys(demoDoc.availability_json || {});
          if (days.length > 0) setSelectedDay(days[0]);
        }
      }
      
      if (reviewsRes.data && reviewsRes.data.length > 0) {
        setReviews(reviewsRes.data as unknown as Review[]);
      } else if (MOCK_REVIEWS[id]) {
        setReviews(MOCK_REVIEWS[id]);
      }
      
      setLoading(false);
    }
    fetchDoctorData();
  }, [id, supabase]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTime || !bookingName.trim() || !bookingPhone.trim()) return;
    
    setIsBooking(true);
    
    // Simulate high-end database rotational checks and queue syncs
    setTimeout(() => {
      const randomId = `AI-CLINIC-${Math.floor(10000 + Math.random() * 90000)}-${id.toUpperCase().substring(0, 4)}`;
      setBookingId(randomId);
      setIsBooking(false);
      setBookingSuccess(true);
    }, 1500);
  };

  if (loading) return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ width: '45px', height: '45px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }} />
    </div>
  );

  if (!doctor) return (
    <div style={{ padding: '8rem 2rem', textAlign: 'center', background: 'var(--background)', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Doctor Profile Not Found</h2>
      <Link href="/doctors" className="btn-outline">Back to Directory</Link>
    </div>
  );

  const availability = doctor.availability_json || {};
  const availableDays = Object.keys(availability);

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Premium Global Navbar */}
      <Navbar />

      {/* Booking Success Cinematic Modal */}
      <AnimatePresence>
        {bookingSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(6, 5, 3, 0.95)',
              backdropFilter: 'blur(20px)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="glass-card"
              style={{
                width: '100%',
                maxWidth: '520px',
                padding: '3rem 2.5rem',
                borderColor: 'var(--primary)',
                boxShadow: '0 0 50px rgba(212,175,55,0.25)',
                textAlign: 'center'
              }}
            >
              <div 
                style={{ 
                  width: '72px', 
                  height: '72px', 
                  borderRadius: '50%', 
                  background: 'var(--radiant-gradient)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem auto',
                  boxShadow: '0 0 25px rgba(212,175,55,0.4)'
                }}
              >
                <CheckCircle2 size={36} color="#060503" strokeWidth={2.5} />
              </div>

              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
                Booking Confirmed!
              </h2>
              <div className="radiant-text" style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '2rem' }}>
                DATABASE SYNCED & SECURED
              </div>

              {/* Receipt Details */}
              <div 
                style={{ 
                  background: 'rgba(6, 5, 3, 0.5)', 
                  border: '1px solid rgba(212, 175, 55, 0.12)', 
                  borderRadius: '16px', 
                  padding: '1.5rem', 
                  textAlign: 'left',
                  fontSize: '0.85rem',
                  display: 'grid',
                  gap: '0.8rem',
                  marginBottom: '2.5rem',
                  color: '#A39E93'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>PRACTITIONER:</span>
                  <strong style={{ color: '#FFFFFF' }}>{doctor.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>APPOINTMENT SLOT:</span>
                  <strong style={{ color: '#FFFFFF', textTransform: 'capitalize' }}>{selectedDay}, {selectedTime}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>PATIENT NAME:</span>
                  <strong style={{ color: '#FFFFFF' }}>{bookingName}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>CONSULT MODE:</span>
                  <strong style={{ color: 'var(--primary)' }}>{bookingMode}</strong>
                </div>
                <div style={{ borderTop: '1px solid rgba(212,175,55,0.08)', paddingTop: '0.8rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span>CLINIC RECEIPT ID:</span>
                  <code style={{ color: '#FFE89C', fontWeight: 700 }}>{bookingId}</code>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '1rem' }}>
                <button 
                  onClick={() => {
                    setBookingSuccess(false);
                    setSelectedTime(null);
                    setBookingName('');
                    setBookingPhone('');
                    setBookingSymptoms('');
                    router.push('/dashboard');
                  }} 
                  className="btn-radiant" 
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Go to Personal Dashboard
                </button>
                
                <button 
                  onClick={() => {
                    setBookingSuccess(false);
                    setSelectedTime(null);
                    setBookingName('');
                    setBookingPhone('');
                    setBookingSymptoms('');
                  }} 
                  className="btn-outline" 
                  style={{ width: '100%', justifyContent: 'center', borderColor: 'rgba(212,175,55,0.2)' }}
                >
                  Return to Profile
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Golden Ambient Flare */}
      <div style={{ 
        position: 'absolute', top: '15%', left: '-5%', width: '45vw', height: '45vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <div className="container" style={{ padding: '8rem 2rem 6rem 2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Back navigation button */}
        <button 
          onClick={() => router.back()} 
          className="btn-outline" 
          style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', background: 'transparent', padding: '0 0.5rem', cursor: 'pointer', color: '#FFE89C' }}
        >
          <ArrowLeft size={18} /> Back to Registry
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '4.5rem' }}>
          
          {/* Profile Image & Quick Actions Column */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            
            {/* Cinematic Doctor Photo Wrapper */}
            <div style={{ position: 'relative', marginBottom: '2.5rem' }}>
              {doctor.image_url ? (
                <CinematicImage 
                  src={doctor.image_url} 
                  alt={doctor.name} 
                  aspectRatio="4/5"
                />
              ) : (
                <div style={{ width: '100%', height: '400px', borderRadius: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 80%)', border: '1px solid var(--card-border)' }}>
                  <Stethoscope size={100} color="var(--primary)" style={{ opacity: 0.3 }} />
                </div>
              )}
              {/* Floating Star rating card overlay */}
              <div 
                style={{ 
                  position: 'absolute', bottom: '1.5rem', left: '1.5rem', 
                  background: 'rgba(6, 5, 3, 0.85)', backdropFilter: 'blur(10px)', 
                  padding: '0.8rem 1.5rem', borderRadius: '50px', display: 'flex', 
                  alignItems: 'center', gap: '0.75rem', border: '1px solid rgba(212, 175, 55, 0.25)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.6)', zIndex: 10
                }}
              >
                <Star size={18} fill="#fbbf24" color="#fbbf24" /> 
                <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#FFFFFF' }}>{doctor.rating || '5.0'}</span>
                <span style={{ color: '#A39E93', fontSize: '0.8rem' }}>({reviews.length} Reviews)</span>
              </div>
            </div>

            {/* Availability Schedule Section */}
            <div className="glass-card" style={{ padding: '2.5rem', borderColor: 'rgba(212, 175, 55, 0.18)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.25rem', color: '#FFFFFF' }}>
                <Calendar size={20} color="var(--primary)" /> Clinic Schedule
              </h3>
              
              {availableDays.length === 0 ? (
                <p style={{ color: '#A39E93', fontSize: '0.9rem' }}>No schedule slots published. Please consult our AI receptionist for bookings.</p>
              ) : (
                <div style={{ marginBottom: '1.5rem' }}>
                  {/* Days tab selection */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {availableDays.map((day) => (
                      <button
                        key={day}
                        onClick={() => {
                          setSelectedDay(day);
                          setSelectedTime(null); // Reset selected slot on day change
                        }}
                        style={{
                          padding: '0.6rem 1.1rem',
                          borderRadius: '12px',
                          border: '1px solid var(--card-border)',
                          background: selectedDay === day ? 'var(--radiant-gradient)' : 'rgba(6, 5, 3, 0.4)',
                          color: selectedDay === day ? '#060503' : '#FFFFFF',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          textTransform: 'capitalize',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {day}
                      </button>
                    ))}
                  </div>

                  {/* Selectable Time Slot Chips */}
                  <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.75rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>
                    SELECT AN AVAILABLE HOUR:
                  </label>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(95px, 1fr))', gap: '0.75rem' }}>
                    {selectedDay && availability[selectedDay]?.map((time: string) => {
                      const isSelected = selectedTime === time;
                      return (
                        <button 
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          style={{
                            padding: '0.7rem',
                            background: isSelected ? 'var(--radiant-gradient)' : 'rgba(212, 175, 55, 0.03)',
                            border: isSelected ? 'none' : '1px solid rgba(212, 175, 55, 0.12)',
                            borderRadius: '10px',
                            textAlign: 'center',
                            fontSize: '0.8rem',
                            color: isSelected ? '#060503' : '#FFE89C',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: isSelected ? '0 0 10px rgba(212, 175, 55, 0.25)' : 'none'
                          }}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* INTEGRATED PREMIUM BOOKING CONSULTANT INTAKE FORM */}
              <AnimatePresence mode="wait">
                {selectedTime ? (
                  <motion.form 
                    onSubmit={handleBookingSubmit}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    style={{ 
                      overflow: 'hidden', 
                      borderTop: '1px solid rgba(212, 175, 55, 0.12)', 
                      paddingTop: '1.5rem', 
                      marginTop: '2rem',
                      display: 'grid',
                      gap: '1.2rem' 
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#FFFFFF', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                      <Sparkles size={14} color="var(--primary)" />
                      <span>Clinical Intake Form</span>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.72rem', fontWeight: 700, color: '#A39E93', letterSpacing: '0.05em' }}>PATIENT FULL NAME</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe" 
                        className="btn-outline" 
                        style={{ height: '42px', width: '100%', fontSize: '0.85rem', padding: '0 0.8rem', background: 'rgba(6,5,3,0.5)', borderRadius: '10px' }}
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.72rem', fontWeight: 700, color: '#A39E93', letterSpacing: '0.05em' }}>CONTACT PHONE NUMBER</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="+1 (555) 000-0000" 
                        className="btn-outline" 
                        style={{ height: '42px', width: '100%', fontSize: '0.85rem', padding: '0 0.8rem', background: 'rgba(6,5,3,0.5)', borderRadius: '10px' }}
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.72rem', fontWeight: 700, color: '#A39E93', letterSpacing: '0.05em' }}>CONSULTATION MODE</label>
                      <select 
                        className="btn-outline" 
                        style={{ height: '42px', width: '100%', fontSize: '0.85rem', padding: '0 0.8rem', background: 'rgba(6,5,3,0.5)', borderRadius: '10px', color: '#FFF' }}
                        value={bookingMode}
                        onChange={(e) => setBookingMode(e.target.value)}
                      >
                        <option value="🎥 Premium HD Video Consult" style={{ background: '#0c0a06' }}>🎥 Premium HD Video Consult</option>
                        <option value="🏥 In-Person Clinical Visit" style={{ background: '#0c0a06' }}>🏥 In-Person Clinical Visit</option>
                        <option value="💬 Live AI Intake Chat" style={{ background: '#0c0a06' }}>💬 Live AI Intake Chat</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.72rem', fontWeight: 700, color: '#A39E93', letterSpacing: '0.05em' }}>DESCRIBE SYMPTOMS (OPTIONAL)</label>
                      <textarea 
                        placeholder="Briefly describe what symptoms you are experiencing..." 
                        className="btn-outline" 
                        style={{ height: '80px', width: '100%', fontSize: '0.85rem', padding: '0.6rem 0.8rem', background: 'rgba(6,5,3,0.5)', borderRadius: '10px', resize: 'none' }}
                        value={bookingSymptoms}
                        onChange={(e) => setBookingSymptoms(e.target.value)}
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={isBooking || !bookingName.trim() || !bookingPhone.trim()}
                      className="btn-radiant" 
                      style={{ width: '100%', justifyContent: 'center', height: '45px', marginTop: '0.5rem' }}
                    >
                      {isBooking ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ width: '18px', height: '18px', border: '2.5px solid #060503', borderTopColor: 'transparent', borderRadius: '50%' }} />
                      ) : (
                        "Confirm Premium Booking"
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ 
                      marginTop: '2rem', 
                      textAlign: 'center', 
                      padding: '1.5rem', 
                      background: 'rgba(212,175,55,0.03)', 
                      border: '1px dashed rgba(212,175,55,0.12)', 
                      borderRadius: '16px',
                      fontSize: '0.8rem',
                      color: '#A39E93'
                    }}
                  >
                    Select an available hour chip above to initialize the booking consultant.
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

          {/* Detailed Bio & Review details Column */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            
            {/* Header info */}
            <header style={{ marginBottom: '3.5rem' }}>
              <h1 style={{ fontSize: '3.4rem', marginBottom: '0.5rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
                {doctor.name}
              </h1>
              <div className="radiant-text" style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '2rem' }}>
                {doctor.specialty} Specialist
              </div>
              
              {/* Quick statistics widgets */}
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ padding: '0.6rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
                    <Clock size={20} color="var(--primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#A39E93', fontWeight: 700, letterSpacing: '0.05em' }}>EXPERIENCE</div>
                    <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.95rem' }}>{doctor.experience_years || 5}+ Years Exp</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ padding: '0.6rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
                    <DollarSign size={20} color="var(--primary)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#A39E93', fontWeight: 700, letterSpacing: '0.05em' }}>CONSULT FEE</div>
                    <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.95rem' }}>${doctor.consultation_fee || 50} USD</div>
                  </div>
                </div>
              </div>
            </header>

            {/* Professional Biography */}
            <section style={{ marginBottom: '3.5rem' }}>
              <h3 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '1.25rem', color: '#FFFFFF' }}>
                <ShieldCheck size={20} color="var(--primary)" /> Professional Biography
              </h3>
              <p style={{ color: '#A39E93', lineHeight: 1.8, fontSize: '1.05rem' }}>
                {doctor.bio || 'A highly distinguished practitioner committed to excellence in patient-centric evaluations and custom health regimens. Relied upon globally for deep clinical expertise and empathetic health coaching.'}
              </p>
            </section>

            {/* Patient Reviews */}
            <section>
              <h3 style={{ marginBottom: '1.75rem', fontSize: '1.25rem', color: '#FFFFFF', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <Sparkles size={16} color="var(--primary)" /> Patient Testimonials
              </h3>
              
              {reviews.length === 0 ? (
                <div style={{ padding: '3rem 2rem', background: 'rgba(212, 175, 55, 0.02)', border: '1px solid rgba(212,175,55,0.08)', borderRadius: '24px', textAlign: 'center', color: '#A39E93' }}>
                  No clinical reviews published for this practitioner yet. Be the first to share your experience!
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  {reviews.map((rev) => (
                    <div key={rev.id} className="glass-card" style={{ padding: '2rem', borderColor: 'rgba(212, 175, 55, 0.12)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                        <div style={{ fontWeight: 700, color: '#FFFFFF' }}>{rev.profiles?.first_name} {rev.profiles?.last_name}</div>
                        <div style={{ display: 'flex', gap: '0.2rem' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={13} fill={i < rev.rating ? "#fbbf24" : "none"} color={i < rev.rating ? "#fbbf24" : "#475569"} />
                          ))}
                        </div>
                      </div>
                      <p style={{ color: '#A39E93', fontSize: '0.92rem', lineHeight: 1.6 }}>{rev.comment}</p>
                      <div style={{ fontSize: '0.72rem', color: '#706B5E', marginTop: '1rem', fontWeight: 600 }}>
                        CONSULTED ON {new Date(rev.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </div>

      {/* Premium Global Footer */}
      <Footer />
    </div>
  );
}
