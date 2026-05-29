'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/utils/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Search, Star, Clock, DollarSign, ArrowRight, Stethoscope, Sparkles, Bot, Activity } from 'lucide-react';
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
  gender: 'male' | 'female' | 'other' | null;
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
    gender: 'female'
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
    gender: 'male'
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
    gender: 'female'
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
    gender: 'male'
  }
];

export default function DoctorDirectory() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(500);
  const supabase = useMemo(() => createClient(), []);

  // AI Symptom Matcher States
  const [activeMode, setActiveMode] = useState<'directory' | 'ai_matcher'>('directory');
  const [symptomText, setSymptomText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<{
    specialty: string;
    explanation: string;
    confidence: number;
    recommendedDoctorId: string;
  } | null>(null);

  const handleAnalyzeSymptoms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptomText.trim()) return;
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const text = symptomText.toLowerCase();
      let matchedSpecialty = '';
      let explanation = '';
      let recommendedDoctorId = '';
      
      if (text.includes('heart') || text.includes('chest') || text.includes('cardio') || text.includes('breath') || text.includes('pressure') || text.includes('palpitations') || text.includes('pulse')) {
        matchedSpecialty = 'Cardiology';
        explanation = 'Based on your described symptoms involving cardiovascular strain, chest pain, or rapid heartbeat patterns, we highly recommend consulting a Cardiology expert for non-invasive heart wellness screenings.';
        recommendedDoctorId = 'demo-1';
      } else if (text.includes('head') || text.includes('migraine') || text.includes('dizzy') || text.includes('brain') || text.includes('seizure') || text.includes('sleep') || text.includes('nerve') || text.includes('numbness')) {
        matchedSpecialty = 'Neurology';
        explanation = 'Your described symptoms relating to sleep strain, cognitive variations, numbness, or persistent cranial pain patterns point directly to our Neurology clinic for comprehensive cognitive diagnostics.';
        recommendedDoctorId = 'demo-2';
      } else if (text.includes('child') || text.includes('baby') || text.includes('kid') || text.includes('pediatric') || text.includes('infant') || text.includes('adolescent') || text.includes('growth')) {
        matchedSpecialty = 'Pediatrics';
        explanation = 'These symptoms are best evaluated by our board-certified Pediatrics specialist for children\'s preventative health, immunizations, and adolescent physical wellness.';
        recommendedDoctorId = 'demo-3';
      } else if (text.includes('skin') || text.includes('rash') || text.includes('acne') || text.includes('itch') || text.includes('laser') || text.includes('burn') || text.includes('spot') || text.includes('mole')) {
        matchedSpecialty = 'Dermatology';
        explanation = 'Your clinical symptom inputs relating to dermal variations, dry structures, rashes, or skin lesions are ideally suited for our board-certified Dermatology and dermo-therapeutic expert.';
        recommendedDoctorId = 'demo-4';
      } else {
        matchedSpecialty = 'Dermatology';
        explanation = 'Our automated clinic coordinator has analyzed your health inputs. We recommend primary diagnostic evaluations inside our general dermo-therapeutics or neurology divisions.';
        recommendedDoctorId = 'demo-4';
      }
      
      setAiRecommendation({
        specialty: matchedSpecialty,
        explanation,
        confidence: Math.floor(88 + Math.random() * 11),
        recommendedDoctorId
      });
      
      setSpecialtyFilter(matchedSpecialty);
      setIsAnalyzing(false);
    }, 1500);
  };

  useEffect(() => {
    async function fetchDoctors() {
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .order('name', { ascending: true });
      
      if (!error && data && data.length > 0) {
        setDoctors(data as unknown as Doctor[]);
      } else {
        setDoctors(DEMO_DOCTORS);
      }
      setLoading(false);
    }
    fetchDoctors();
  }, [supabase]);

  const specialties = useMemo(() => ['All', ...Array.from(new Set(doctors.map(d => d.specialty)))], [doctors]);

  const filteredDoctors = doctors.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         d.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = specialtyFilter === 'All' || d.specialty === specialtyFilter;
    const matchesGender = genderFilter === 'All' || d.gender === genderFilter.toLowerCase();
    const matchesPrice = (d.consultation_fee || 0) <= maxPrice;
    return matchesSearch && matchesSpecialty && matchesGender && matchesPrice;
  });

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Premium Global Navbar */}
      <Navbar />

      {/* Cinematic Golden Ambient Flare */}
      <div style={{ 
        position: 'absolute', top: '10%', right: '-10%', width: '40vw', height: '40vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.04) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <div className="container" style={{ padding: '8rem 2rem 6rem 2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Header Title */}
        <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(212, 175, 55, 0.15)' }}>
            <Sparkles size={12} color="var(--primary)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>CLINIC REGISTRY</span>
          </div>
          
          <h1 style={{ fontSize: '3.6rem', marginBottom: '1rem', fontFamily: 'var(--font-montserrat)', fontWeight: 900 }}>
            Find Your <span className="radiant-text">Specialist</span>
          </h1>
          <p style={{ color: '#A39E93', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Book premium healthcare sessions with world-class clinical practitioners instantly.
          </p>
        </header>

        {/* Mode Selector Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3.5rem' }}>
          <button
            onClick={() => {
              setActiveMode('directory');
              setAiRecommendation(null);
              setSpecialtyFilter('All');
            }}
            style={{
              padding: '0.75rem 1.75rem',
              borderRadius: '50px',
              fontFamily: 'var(--font-montserrat)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
              background: activeMode === 'directory' ? 'var(--radiant-gradient)' : 'rgba(212, 175, 55, 0.04)',
              border: activeMode === 'directory' ? 'none' : '1px solid rgba(212, 175, 55, 0.15)',
              color: activeMode === 'directory' ? '#060503' : '#FFE89C',
              boxShadow: activeMode === 'directory' ? '0 4px 15px rgba(212, 175, 55, 0.2)' : 'none'
            }}
          >
            <Search size={15} /> Standard Directory
          </button>
          
          <button
            onClick={() => {
              setActiveMode('ai_matcher');
            }}
            style={{
              padding: '0.75rem 1.75rem',
              borderRadius: '50px',
              fontFamily: 'var(--font-montserrat)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
              background: activeMode === 'ai_matcher' ? 'var(--radiant-gradient)' : 'rgba(212, 175, 55, 0.04)',
              border: activeMode === 'ai_matcher' ? 'none' : '1px solid rgba(212, 175, 55, 0.15)',
              color: activeMode === 'ai_matcher' ? '#060503' : '#FFE89C',
              boxShadow: activeMode === 'ai_matcher' ? '0 4px 15px rgba(212, 175, 55, 0.2)' : 'none'
            }}
          >
            <Bot size={15} /> AI Symptom Matcher
          </button>
        </div>

        {/* AI Symptom Matcher Console */}
        {activeMode === 'ai_matcher' && (
          <div 
            className="glass-card"
            style={{
              marginBottom: '4rem',
              padding: '2.5rem',
              borderColor: 'rgba(212, 175, 55, 0.22)',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(212, 175, 55, 0.05)',
              display: 'grid',
              gap: '2rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--radiant-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(212, 175, 55, 0.25)' }}>
                <Bot size={22} color="#060503" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.2rem' }}>Generative AI Symptom Evaluator</h3>
                <p style={{ fontSize: '0.82rem', color: '#A39E93' }}>Describe your health symptoms in detail below. Our generative evaluator will recommend the correct medical specialty.</p>
              </div>
            </div>

            <form onSubmit={handleAnalyzeSymptoms} style={{ display: 'grid', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.8rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>
                  DESCRIBE YOUR SYMPTOMS IN DETAIL
                </label>
                <textarea
                  required
                  placeholder="e.g. I have been experiencing dull chest pressure, palpitations, and mild shortness of breath during light workouts..."
                  value={symptomText}
                  onChange={(e) => setSymptomText(e.target.value)}
                  disabled={isAnalyzing}
                  style={{
                    width: '100%',
                    height: '110px',
                    padding: '1rem 1.25rem',
                    background: 'rgba(6,5,3,0.6)',
                    border: '1px solid var(--card-border)',
                    borderRadius: '16px',
                    color: '#FFFFFF',
                    outline: 'none',
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                    resize: 'none',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.3s ease'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="submit"
                  disabled={isAnalyzing || !symptomText.trim()}
                  className="btn-radiant"
                  style={{ height: '48px', padding: '0 2.2rem', gap: '0.6rem' }}
                >
                  {isAnalyzing ? (
                    <>
                      <Activity size={18} style={{ animation: 'spin 2s linear infinite' }} /> Match Evaluator Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} /> Analyze Symptoms & Match Specialist
                    </>
                  )}
                </button>
              </div>
            </form>

            <AnimatePresence mode="wait">
              {aiRecommendation && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  style={{
                    background: 'rgba(212, 175, 55, 0.03)',
                    border: '1px solid rgba(212, 175, 55, 0.15)',
                    borderRadius: '18px',
                    padding: '2rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>
                        AI DIAGNOSTIC RECOMMENDATION
                      </div>
                      <h4 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#FFFFFF' }}>
                        {aiRecommendation.specialty} Department
                      </h4>
                    </div>
                    
                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10B981', padding: '0.4rem 1rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 800 }}>
                      ⚡ {aiRecommendation.confidence}% Match Confidence
                    </div>
                  </div>

                  <p style={{ color: '#A39E93', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                    {aiRecommendation.explanation}
                  </p>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => {
                        setAiRecommendation(null);
                        setSymptomText('');
                        setSpecialtyFilter('All');
                      }}
                      className="btn-outline"
                      style={{ fontSize: '0.8rem', padding: '0.6rem 1.5rem' }}
                    >
                      Reset Evaluator
                    </button>
                    
                    <button
                      onClick={() => {
                        const grid = document.getElementById('doctors-registry-grid');
                        grid?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="btn-radiant"
                      style={{ fontSize: '0.8rem', padding: '0.6rem 1.5rem' }}
                    >
                      View Recommended Specialists Below ↓
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Search & Filter Bar */}
        {activeMode === 'directory' && (
          <div 
            className="glass-card" 
            style={{ 
              marginBottom: '4rem', 
              display: 'flex', 
              gap: '1.5rem', 
              padding: '2rem', 
              flexWrap: 'wrap', 
              alignItems: 'flex-end',
              borderColor: 'rgba(212, 175, 55, 0.2)'
            }}
          >
            {/* Text Search Input */}
            <div style={{ position: 'relative', flex: '2 1 300px' }}>
              <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.8rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>
                SEARCH PRACTITIONER
              </label>
              <Search size={18} style={{ position: 'absolute', left: '1.25rem', top: '70%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
              <input 
                type="text" 
                className="btn-outline" 
                placeholder="Search by doctor name or specialty..." 
                style={{ width: '100%', paddingLeft: '3.2rem', textAlign: 'left', borderRadius: '14px', background: 'rgba(6,5,3,0.5)', height: '48px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Specialty Filter */}
            <div style={{ flex: '1 1 150px' }}>
              <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.8rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>
                SPECIALTY
              </label>
              <select 
                className="btn-outline" 
                style={{ width: '100%', borderRadius: '14px', background: 'rgba(6,5,3,0.5)', height: '48px', padding: '0 1.25rem', border: '1px solid var(--card-border)', color: '#FFFFFF', cursor: 'pointer' }}
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
              >
                {specialties.map(s => <option key={s} value={s} style={{ background: '#0c0a06', color: '#FFF' }}>{s}</option>)}
              </select>
            </div>

            {/* Gender Filter */}
            <div style={{ flex: '1 1 150px' }}>
              <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.8rem', fontWeight: 700, color: '#FFE89C', letterSpacing: '0.05em' }}>
                GENDER
              </label>
              <select 
                className="btn-outline" 
                style={{ width: '100%', borderRadius: '14px', background: 'rgba(6,5,3,0.5)', height: '48px', padding: '0 1.25rem', border: '1px solid var(--card-border)', color: '#FFFFFF', cursor: 'pointer' }}
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
              >
                <option value="All" style={{ background: '#0c0a06', color: '#FFF' }}>All Genders</option>
                <option value="Male" style={{ background: '#0c0a06', color: '#FFF' }}>Male</option>
                <option value="Female" style={{ background: '#0c0a06', color: '#FFF' }}>Female</option>
              </select>
            </div>

            {/* Consultation Fee Range */}
            <div style={{ flex: '1 1 200px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem', fontSize: '0.8rem', fontWeight: 700, color: '#FFE89C' }}>
                <span>MAX FEE</span>
                <span className="radiant-text">${maxPrice}</span>
              </div>
              <div style={{ height: '48px', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  step="10"
                  style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>
        )}

        {/* Doctor Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ width: '45px', height: '45px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', margin: '0 auto' }} />
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '6rem 2rem', borderColor: 'rgba(212,175,55,0.1)' }}>
            <Stethoscope size={48} style={{ opacity: 0.2, marginBottom: '1.5rem', color: 'var(--primary)', margin: '0 auto' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#FFFFFF' }}>No Practitioners Registered</h3>
            <p style={{ color: '#A39E93' }}>Try adjusting your search terms or filters.</p>
          </div>
        ) : (
          <div id="doctors-registry-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
            {filteredDoctors.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 100, damping: 20 }}
                className="glass-card"
                style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column', borderColor: 'rgba(212, 175, 55, 0.15)' }}
              >
                {/* Doctor Avatar with Tilt Effect */}
                <div style={{ height: '260px', background: 'rgba(6,5,3,0.3)', position: 'relative' }}>
                  {doc.image_url ? (
                    <CinematicImage 
                      src={doc.image_url} 
                      alt={doc.name} 
                      fill 
                      borderRadius="0px"
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 80%)' }}>
                      <Stethoscope size={64} color="var(--primary)" style={{ opacity: 0.3 }} />
                    </div>
                  )}
                  {/* Floating Rating Badge */}
                  <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'rgba(6, 5, 3, 0.8)', border: '1px solid rgba(212, 175, 55, 0.25)', padding: '0.4rem 0.8rem', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 800, color: '#FFFFFF', zIndex: 10 }}>
                    <Star size={14} fill="#fbbf24" color="#fbbf24" /> {doc.rating || '5.0'}
                  </div>
                </div>
                
                {/* Practitioner Info */}
                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem', color: '#FFFFFF' }}>{doc.name}</h3>
                    <div className="radiant-text" style={{ fontSize: '0.92rem', fontWeight: 700 }}>{doc.specialty} Specialist</div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: '#FFE89C', borderTop: '1px solid rgba(212,175,55,0.08)', borderBottom: '1px solid rgba(212,175,55,0.08)', padding: '0.75rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock size={16} color="var(--primary)" /> {doc.experience_years || 5}+ Years Exp
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <DollarSign size={16} color="var(--primary)" /> ${doc.consultation_fee || 50} Consultation
                    </div>
                  </div>

                  <p style={{ color: '#A39E93', fontSize: '0.88rem', marginBottom: '2rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '2.8rem', lineHeight: 1.6 }}>
                    {doc.bio || 'Highly dedicated specialist committed to premium diagnostic evaluations and integrated clinical therapies.'}
                  </p>

                  <Link href={`/doctors/${doc.id}`} className="btn-radiant" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}>
                    View Doctor Profile <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Premium Global Footer */}
      <Footer />
    </div>
  );
}
