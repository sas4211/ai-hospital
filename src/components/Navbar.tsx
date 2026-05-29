'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser, UserButton } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Menu, X, MessageSquare, Sparkles } from 'lucide-react';

interface NavbarProps {
  onSimulateClick?: () => void;
}

export default function Navbar({ onSimulateClick }: NavbarProps) {
  const { user, isLoaded } = useUser();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Find Specialist', href: '/doctors' },
    { label: 'Chat Assistant', href: '/chat' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Contact Us', href: '/contact' },
  ];

  // Mobile sidebar transitions
  const sidebarVariants = {
    closed: { x: '100%', transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
    opened: { x: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          background: scrolled 
            ? 'rgba(10, 9, 6, 0.85)' 
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.12)' : '1px solid transparent',
          padding: scrolled ? '1rem 0' : '1.5rem 0',
        }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <motion.div
              whileHover={{ rotate: 15, scale: 1.05 }}
              style={{
                background: 'var(--radiant-gradient)',
                padding: '8px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
              }}
            >
              <Activity size={22} color="#060503" strokeWidth={2.5} />
            </motion.div>
            <span 
              className="radiant-text" 
              style={{ 
                fontFamily: 'var(--font-montserrat)', 
                fontWeight: 900, 
                fontSize: '1.4rem',
                letterSpacing: '-0.03em',
              }}
            >
              DOCTOR AI
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <div style={{ display: 'none', gap: '2.5rem', alignItems: 'center' }} className="desktop-menu">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    position: 'relative',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-montserrat)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    color: isActive ? '#FFFFFF' : '#A39E93',
                    transition: 'color 0.3s ease',
                  }}
                  className="nav-link-hover"
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeDot"
                      style={{
                        position: 'absolute',
                        bottom: '-6px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        background: 'var(--primary)',
                        boxShadow: '0 0 8px var(--primary)',
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA & Auth Panel */}
          <div style={{ display: 'none', alignItems: 'center', gap: '1.25rem' }} className="desktop-menu">
            {onSimulateClick && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={onSimulateClick}
                className="btn-outline"
                style={{
                  padding: '0.55rem 1.25rem',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  borderColor: 'rgba(212, 175, 55, 0.4)',
                  color: '#FFFFFF',
                }}
              >
                <MessageSquare size={14} className="radiant-text" />
                <span>WhatsApp Bot</span>
              </motion.button>
            )}

            {isLoaded && user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Link href="/dashboard" className="btn-radiant" style={{ padding: '0.55rem 1.4rem', fontSize: '0.8rem' }}>
                  <span>Dashboard</span>
                </Link>
                <UserButton />
              </div>
            ) : (
              <Link href="/sign-in" className="btn-radiant" style={{ padding: '0.55rem 1.5rem', fontSize: '0.8rem' }}>
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: 'block',
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              padding: '0.5rem',
              zIndex: 1010,
            }}
            className="mobile-menu-btn"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(6, 5, 3, 0.8)',
                backdropFilter: 'blur(10px)',
                zIndex: 990,
              }}
            />

            {/* Sidebar drawer panel */}
            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="opened"
              exit="closed"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '300px',
                background: 'rgba(18, 16, 12, 0.95)',
                borderLeft: '1px solid rgba(212, 175, 55, 0.15)',
                boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
                padding: '6rem 2rem 2rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2.5rem',
                zIndex: 995,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', letterSpacing: '0.15em', fontWeight: 800 }}>
                  Navigation
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        style={{
                          textDecoration: 'none',
                          fontSize: '1.1rem',
                          fontFamily: 'var(--font-montserrat)',
                          fontWeight: 700,
                          color: isActive ? '#D4AF37' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.8rem',
                          padding: '0.5rem 0',
                          borderBottom: '1px solid rgba(255,255,255,0.03)',
                        }}
                      >
                        {isActive && <Sparkles size={16} color="var(--primary)" />}
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
                {onSimulateClick && (
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onSimulateClick();
                    }}
                    className="btn-outline"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      borderColor: 'var(--primary)',
                      padding: '0.8rem',
                    }}
                  >
                    <MessageSquare size={16} /> Simulate WhatsApp
                  </button>
                )}

                {isLoaded && user ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <UserButton />
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.fullName}</div>
                        <div style={{ fontSize: '0.7rem', color: '#A39E93' }}>Active Member</div>
                      </div>
                    </div>
                    <Link href="/dashboard" onClick={() => setIsOpen(false)} className="btn-radiant" style={{ width: '100%', justifyContent: 'center' }}>
                      Dashboard
                    </Link>
                  </div>
                ) : (
                  <Link href="/sign-in" onClick={() => setIsOpen(false)} className="btn-radiant" style={{ width: '100%', justifyContent: 'center' }}>
                    Login / Join Now
                  </Link>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .desktop-menu {
          display: none;
        }
        .mobile-menu-btn {
          display: block;
        }
        
        .nav-link-hover:hover {
          color: #FFFFFF !important;
          text-shadow: 0 0 10px rgba(212,175,55,0.3);
        }

        @media (min-width: 1024px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
