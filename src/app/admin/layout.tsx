'use client';

import { useUser, UserButton } from '@clerk/nextjs';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, Calendar, ShieldCheck, Settings, UserCircle } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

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
    if (mounted && isLoaded && !user) {
      router.push('/sign-in');
    }
  }, [mounted, isLoaded, user, router]);

  if (!mounted || !isLoaded || !user) return null;

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/patients', label: 'Patients', icon: <Users size={20} /> },
    { href: '/admin/appointments', label: 'Appointments', icon: <Calendar size={20} /> },
    { href: '/admin/settings', label: 'AI Settings', icon: <Settings size={20} /> },
    { href: '/admin/profile', label: 'Clinic Profile', icon: <UserCircle size={20} /> },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }} className="admin-layout-wrapper">
      {/* Sidebar */}
      <aside className="admin-sidebar" style={{ 
        width: '280px', 
        background: 'var(--card-bg)', 
        borderRight: '1px solid var(--card-border)',
        padding: '2rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        position: 'sticky',
        top: 0,
        height: '100vh'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0 0.5rem' }}>
          <ShieldCheck className="radiant-text" size={32} />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>ADMIN PANEL</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className="btn-outline" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                border: 'none', 
                background: pathname === item.href ? 'rgba(255,255,255,0.08)' : 'transparent',
                color: pathname === item.href ? 'white' : '#94a3b8'
              }}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', padding: '1rem', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{user.firstName} (Admin)</div>
          <UserButton />
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', background: 'var(--background)' }}>
        {children}
      </main>

      <style jsx global>{`
        @media (max-width: 1024px) {
          .admin-layout-wrapper {
            flex-direction: column !important;
          }
          .admin-sidebar {
            width: 100% !important;
            height: auto !important;
            position: relative !important;
            padding: 1rem !important;
            border-right: none !important;
            border-bottom: 1px solid var(--card-border) !important;
          }
          .admin-sidebar nav {
            flex-direction: row !important;
            overflow-x: auto !important;
            padding-bottom: 0.5rem !important;
          }
          .admin-sidebar nav a {
            white-space: nowrap !important;
          }
        }
      `}</style>
    </div>
  );
}
