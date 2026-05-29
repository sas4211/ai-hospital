'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, Video, MoreVertical, CheckCheck, Smile, Paperclip, CheckCircle2, Sparkles, X } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  status: 'sent' | 'delivered' | 'read';
}

interface WhatsAppSimulatorProps {
  inline?: boolean;
  onClose?: () => void;
}

const generateMessageId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;

const getFormattedTime = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export default function WhatsAppSimulator({ inline = false, onClose }: WhatsAppSimulatorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: '🏥 *Welcome to Doctor AI Clinic Reception!* \n\nI am your live automated health coordinator. How can I assist you today?\n\n1. 🔍 *Find a specialist* by describing symptoms:\n<a href="/doctors" style="display: inline-flex; align-items: center; gap: 4px; margin: 6px 0 12px 0; color: #060503; font-weight: 700; text-decoration: none; background: linear-gradient(135deg, #D4AF37, #E6C665); padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; box-shadow: 0 2px 5px rgba(0,0,0,0.2)">🔍 Search Directory</a>\n\n2. 📅 *Book an appointment* directly:\n<a href="/doctors" style="display: inline-flex; align-items: center; gap: 4px; margin: 6px 0 12px 0; color: #060503; font-weight: 700; text-decoration: none; background: linear-gradient(135deg, #D4AF37, #E6C665); padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; box-shadow: 0 2px 5px rgba(0,0,0,0.2)">📅 Book Appointment</a>\n\n3. 💬 *Ask health queries* about our practitioners:\n<a href="/chat" style="display: inline-flex; align-items: center; gap: 4px; margin: 6px 0 6px 0; color: #060503; font-weight: 700; text-decoration: none; background: linear-gradient(135deg, #D4AF37, #E6C665); padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; box-shadow: 0 2px 5px rgba(0,0,0,0.2)">💬 AI Chat Assistant</a>',
      time: '09:00 AM',
      status: 'read',
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [systemNotification, setSystemNotification] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessageText = inputValue.trim();
    const userMsg: Message = {
      id: generateMessageId('msg'),
      sender: 'user',
      text: userMessageText,
      time: getFormattedTime(),
      status: 'sent',
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate standard WhatsApp status ticks
    setTimeout(() => {
      setMessages(prev =>
        prev.map(m => (m.id === userMsg.id ? { ...m, status: 'delivered' } : m))
      );
    }, 600);

    setTimeout(() => {
      setMessages(prev =>
        prev.map(m => (m.id === userMsg.id ? { ...m, status: 'read' } : m))
      );
    }, 1200);

    try {
      // Send chat message to local Gemini API endpoint!
      const apiMessages = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        content: m.text,
      }));
      apiMessages.push({ role: 'user', content: userMessageText });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await response.json();
      
      if (data.error) throw new Error(data.error);

      // Check if AI response indicates booking or profile actions to trigger simulated notifications
      const botResponseText = data.content;
      
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [
          ...prev,
          {
            id: generateMessageId('bot'),
            sender: 'bot',
            text: botResponseText,
            time: getFormattedTime(),
            status: 'read',
          }
        ]);

        // Smart simulated notifications to showcase the SaaS integrations
        if (botResponseText.toLowerCase().includes('confirm') || botResponseText.toLowerCase().includes('book')) {
          triggerSystemNotification('Appointment synced successfully with Clinic Database & Calendar! 🗓️');
        } else if (botResponseText.toLowerCase().includes('specialist') || botResponseText.toLowerCase().includes('doctor')) {
          triggerSystemNotification('AI matching completed. Profile details synced to dashboard! 🩺');
        }
      }, 1500);

    } catch (err) {
      console.error('WhatsApp Simulator error:', err);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [
          ...prev,
          {
            id: generateMessageId('bot-err'),
            sender: 'bot',
            text: "⚠️ Sorry, I'm having trouble syncing with the main clinic server right now. Please try again in a few moments, or check if the local environment variables are initialized.",
            time: getFormattedTime(),
            status: 'read',
          }
        ]);
      }, 1000);
    }
  };

  const triggerSystemNotification = (msg: string) => {
    setSystemNotification(msg);
    setTimeout(() => {
      setSystemNotification(null);
    }, 5000);
  };

  // Convert markdown-style characters in messages (like *bold*) to HTML
  const formatWhatsAppText = (text: string) => {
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

  return (
    <div 
      style={{ 
        width: '100%', 
        maxWidth: inline ? '420px' : '380px', 
        height: '600px', 
        borderRadius: '40px',
        border: '6px solid #D4AF37', // Premium gold smartphone bezel
        boxShadow: inline 
          ? '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 50px rgba(212, 175, 55, 0.15)' 
          : '0 20px 50px -10px rgba(0, 0, 0, 0.95), 0 0 40px rgba(212, 175, 55, 0.1)',
        background: '#060503',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Phone Notch/Speaker */}
      <div 
        style={{ 
          width: '120px', 
          height: '20px', 
          background: '#060503', 
          position: 'absolute', 
          top: 0, 
          left: '50%', 
          transform: 'translateX(-50%)', 
          borderBottomLeftRadius: '16px',
          borderBottomRightRadius: '16px',
          zIndex: 100,
          border: '1px solid rgba(212, 175, 55, 0.2)',
          borderTop: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <div style={{ width: '40px', height: '4px', background: '#333', borderRadius: '2px', marginRight: '6px' }} />
        <div style={{ width: '6px', height: '6px', background: '#111', borderRadius: '50%' }} />
      </div>

      {/* Header (WhatsApp look but premium gold themed) */}
      <header 
        style={{ 
          background: 'linear-gradient(to right, #12100C, #1C1811)', 
          borderBottom: '1px solid rgba(212, 175, 55, 0.2)', 
          padding: '2rem 1rem 0.8rem 1rem', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Gold Glowing Avatar */}
          <div 
            style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '50%', 
              background: 'var(--radiant-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 10px rgba(212, 175, 55, 0.3)',
              position: 'relative'
            }}
          >
            <Sparkles size={16} color="#060503" />
            {/* Green Online Indicator Dot */}
            <span 
              style={{ 
                position: 'absolute', 
                bottom: '0px', 
                right: '0px', 
                width: '10px', 
                height: '10px', 
                borderRadius: '50%', 
                background: '#10B981', 
                border: '2px solid #0c0a06' 
              }} 
            />
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              Doctor AI Receptionist <CheckCircle2 size={12} fill="#D4AF37" color="#060503" />
            </h4>
            <span style={{ fontSize: '0.65rem', color: '#10B981', fontWeight: 600 }}>● Online WhatsApp Bot</span>
          </div>
        </div>

        {/* Action icons */}
        <div style={{ display: 'flex', gap: '0.8rem', color: '#FFE89C', alignItems: 'center' }}>
          <Phone size={16} style={{ cursor: 'pointer' }} />
          <Video size={16} style={{ cursor: 'pointer' }} />
          {onClose ? (
            <X size={18} style={{ cursor: 'pointer', marginLeft: '0.3rem' }} onClick={onClose} />
          ) : (
            <MoreVertical size={16} style={{ cursor: 'pointer' }} />
          )}
        </div>
      </header>

      {/* Chat Body (Deep obsidian backdrop with gold line pattern overlay) */}
      <div 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          padding: '1.25rem 1rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem',
          scrollbarWidth: 'none',
          backgroundImage: 'radial-gradient(circle at center, rgba(18, 16, 12, 0.4) 0%, rgba(6, 5, 3, 0.95) 100%)',
          position: 'relative',
        }}
      >
        {/* Sync alert notifications */}
        <AnimatePresence>
          {systemNotification && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              style={{
                position: 'sticky',
                top: 0,
                background: 'rgba(212, 175, 55, 0.95)',
                color: '#060503',
                padding: '0.6rem 1rem',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 700,
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                zIndex: 50,
                border: '1px solid #FFE89C'
              }}
            >
              <CheckCircle2 size={16} color="#060503" />
              <span>{systemNotification}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* WhatsApp End-to-end Encrypted Shield Info Box */}
        <div 
          style={{ 
            background: 'rgba(212, 175, 55, 0.05)', 
            border: '1px solid rgba(212, 175, 55, 0.1)', 
            padding: '0.5rem 0.8rem', 
            borderRadius: '10px', 
            fontSize: '0.68rem', 
            color: '#A39E93', 
            textAlign: 'center',
            maxWidth: '90%',
            margin: '0 auto 0.5rem auto',
            lineHeight: 1.4
          }}
        >
          🔒 Messages and calls are end-to-end encrypted on the Doctor AI network. No third parties can access.
        </div>

        {/* Message Loop */}
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              style={{
                display: 'flex',
                justifyContent: isUser ? 'flex-end' : 'flex-start',
                width: '100%',
              }}
            >
              <div
                style={{
                  maxWidth: '82%',
                  padding: '0.65rem 0.9rem',
                  borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: isUser 
                    ? 'linear-gradient(135deg, #2D2619, #1F190F)' // Dark gold tint for user
                    : 'linear-gradient(135deg, #1C1A16, #14120E)', // Dark charcoal for bot
                  border: isUser 
                    ? '1px solid rgba(212, 175, 55, 0.25)' 
                    : '1px solid rgba(212, 175, 55, 0.12)',
                  color: isUser ? '#FFE89C' : '#F5F4F0',
                  boxShadow: '0 3px 10px rgba(0, 0, 0, 0.3)',
                  fontSize: '0.82rem',
                  lineHeight: 1.5,
                  position: 'relative',
                }}
              >
                {formatWhatsAppText(m.text)}
                
                {/* Time & Tick details */}
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.2rem', 
                    justifyContent: 'flex-end', 
                    fontSize: '0.58rem', 
                    color: '#706B5E', 
                    marginTop: '0.3rem',
                    textAlign: 'right'
                  }}
                >
                  <span>{m.time}</span>
                  {isUser && (
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      {m.status === 'sent' && <CheckCheck size={10} color="#706B5E" />}
                      {m.status === 'delivered' && <CheckCheck size={10} color="#706B5E" />}
                      {m.status === 'read' && <CheckCheck size={10} color="var(--primary)" />}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Bot is typing feedback */}
        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
            <div
              style={{
                maxWidth: '60px',
                padding: '0.6rem 0.9rem',
                borderRadius: '16px 16px 16px 4px',
                background: 'rgba(18, 16, 12, 0.8)',
                border: '1px solid rgba(212, 175, 55, 0.1)',
                color: '#FFE89C',
                display: 'flex',
                gap: '0.2rem',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {[0, 1, 2].map((dot) => (
                <motion.div
                  key={dot}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: dot * 0.15,
                  }}
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Footer / Input Row */}
      <form 
        onSubmit={handleSend}
        style={{ 
          background: 'linear-gradient(to right, #0C0A06, #12100C)', 
          borderTop: '1px solid rgba(212, 175, 55, 0.15)', 
          padding: '0.75rem', 
          display: 'flex', 
          gap: '0.5rem', 
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div 
          style={{ 
            flex: 1, 
            background: 'rgba(6, 5, 3, 0.8)', 
            borderRadius: '24px', 
            border: '1px solid rgba(212, 175, 55, 0.15)', 
            display: 'flex', 
            alignItems: 'center', 
            padding: '0 0.8rem',
            gap: '0.5rem',
            height: '40px'
          }}
        >
          <Smile size={18} color="#FFE89C" style={{ cursor: 'pointer' }} />
          <input 
            type="text" 
            placeholder="Type a WhatsApp message..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isTyping}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              outline: 'none', 
              color: '#FFFFFF', 
              fontSize: '0.82rem',
              flex: 1,
            }}
          />
          <Paperclip size={16} color="#FFE89C" style={{ cursor: 'pointer' }} />
        </div>

        {/* Send Action Button */}
        <button 
          type="submit" 
          disabled={!inputValue.trim() || isTyping}
          style={{ 
            background: inputValue.trim() ? 'var(--radiant-gradient)' : 'rgba(212, 175, 55, 0.1)', 
            color: inputValue.trim() ? '#060503' : '#706B5E',
            border: 'none', 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: inputValue.trim() ? 'pointer' : 'default',
            transition: 'all 0.3s ease',
            boxShadow: inputValue.trim() ? '0 0 10px rgba(212, 175, 55, 0.3)' : 'none'
          }}
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
