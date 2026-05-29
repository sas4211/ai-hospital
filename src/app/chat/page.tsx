'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ChevronLeft, Bot, User as UserIcon, Loader2, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Message {
  role: string;
  content: string;
}

export default function Chat() {
  const { user, isLoaded } = useUser();
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: '🏥 *Welcome to Doctor AI Clinic Assistant!* \n\nI am your live automated health coordinator. How can I assist you today? You can ask about our medical specialists, consultation fees, or book an appointment directly.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    requestAnimationFrame(() => {
      if (active) setMounted(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Prevent hydration mismatch for router and user checks
  useEffect(() => {
    if (mounted && isLoaded && !user) {
      router.push('/sign-in');
    }
  }, [mounted, isLoaded, user, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading || !user) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: 'model', content: data.content }]);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setMessages(prev => [...prev, { role: 'model', content: `Sorry, I encountered an error: ${errorMessage}` }]);
    } finally {
      setLoading(false);
    }
  };

  const formatMessageText = (text: string) => {
    let formatted = text;
    // Bold *text*
    formatted = formatted.replace(/\*(.*?)\*/g, '<strong>$1</strong>');
    // Italic _text_
    formatted = formatted.replace(/_(.*?)_/g, '<em>$1</em>');
    // Bullet points \n- 
    formatted = formatted.replace(/\n- (.*?)/g, '<br/>• $1');
    // Normal line breaks
    formatted = formatted.replace(/\n/g, '<br/>');
    return <span dangerouslySetInnerHTML={{ __html: formatted }} />;
  };

  // Render optimization
  const renderedMessages = useMemo(() => messages.map((m, i) => (
    <motion.div 
      key={`msg-${i}`}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      style={{ 
        marginBottom: '1.5rem', 
        display: 'flex',
        flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
        gap: '1rem',
        alignItems: 'flex-end'
      }}
    >
      <div style={{ 
        width: '36px', height: '36px', borderRadius: '50%', 
        background: m.role === 'user' ? 'var(--accent)' : 'var(--primary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        boxShadow: m.role === 'user' ? 'none' : '0 0 10px rgba(212, 175, 55, 0.3)'
      }}>
        {m.role === 'user' ? <UserIcon size={18} color="#FFFFFF" /> : <Bot size={18} color="#060503" />}
      </div>
      <div style={{ 
        padding: '1.1rem 1.5rem', 
        borderRadius: m.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px', 
        background: m.role === 'user' 
          ? 'var(--radiant-gradient)' 
          : 'linear-gradient(135deg, #1C1A16, #14120E)',
        color: m.role === 'user' ? '#060503' : '#F5F4F0',
        fontWeight: m.role === 'user' ? 600 : 400,
        maxWidth: '72%',
        boxShadow: m.role === 'user' ? '0 10px 25px -5px rgba(212, 175, 55, 0.3)' : '0 5px 15px rgba(0,0,0,0.3)',
        border: m.role === 'user' ? 'none' : '1px solid rgba(212, 175, 55, 0.15)',
        fontSize: '0.92rem',
        lineHeight: 1.5
      }}>
        {formatMessageText(m.content)}
      </div>
    </motion.div>
  )), [messages]);

  if (!mounted || !isLoaded || !user) return null;

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', background: 'var(--background)', display: 'flex', flexDirection: 'column' }}>
      
      {/* Premium Global Navbar */}
      <Navbar />

      {/* Cinematic Golden Ambient Flare */}
      <div style={{ 
        position: 'absolute', top: '10%', right: '-15%', width: '40vw', height: '40vw', 
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.03) 0%, transparent 70%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: -1 
      }} />

      <div className="container" style={{ maxWidth: '950px', flex: 1, display: 'flex', flexDirection: 'column', padding: '8rem 2rem 4rem 2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Chat Console Header */}
        <header style={{ padding: '0 0 1.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(212,175,55,0.1)', marginBottom: '2.5rem' }}>
          <button 
            onClick={() => router.push('/dashboard')} 
            className="btn-outline" 
            style={{ padding: '0.55rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', borderRadius: '10px' }}
          >
            <ChevronLeft size={16} /> Dashboard
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--radiant-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(212, 175, 55, 0.3)' }}>
              <Bot size={22} color="#060503" />
            </div>
            <div>
              <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                AI Clinic Assistant <Sparkles size={12} color="var(--primary)" />
              </div>
              <div style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: 600 }}>● Online Agent</div>
            </div>
          </div>
          <div style={{ width: '80px' }} />
        </header>

        {/* Chat Box Glass Card Console */}
        <div 
          className="glass-card" 
          style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            overflow: 'hidden', 
            padding: 0, 
            borderColor: 'rgba(212,175,55,0.18)',
            height: '500px'
          }}
        >
          {/* Scrollable messages space */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '2rem 1.5rem', scrollbarWidth: 'none' }}>
            <AnimatePresence mode="popLayout">
              {renderedMessages}
            </AnimatePresence>
            
            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', color: '#FFE89C', fontSize: '0.85rem', fontWeight: 600, paddingLeft: '0.5rem' }}>
                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                <span>AI Agent is typing...</span>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Form Action input field */}
          <form 
            onSubmit={handleSend} 
            style={{ 
              padding: '1.25rem', 
              borderTop: '1px solid rgba(212,175,55,0.12)', 
              display: 'flex', 
              gap: '0.75rem',
              background: 'rgba(6, 5, 3, 0.4)'
            }}
          >
            <input 
              type="text" 
              className="btn-outline" 
              style={{ flex: 1, borderRadius: '14px', textAlign: 'left', padding: '0.8rem 1.25rem', background: 'rgba(6,5,3,0.6)' }}
              placeholder="Query clinical services or schedule slots..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button 
              type="submit" 
              className="btn-radiant" 
              style={{ padding: '0', width: '48px', height: '48px', justifyContent: 'center', borderRadius: '14px' }} 
              disabled={loading}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Premium Global Footer */}
      <Footer />

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
