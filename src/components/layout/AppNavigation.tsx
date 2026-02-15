'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/saved', label: 'Saved' },
    { href: '/digest', label: 'Digest' },
    { href: '/proof', label: 'Proof' },
    { href: '/settings', label: 'Settings' },
];

export default function AppNavigation() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Helper to check active state (simple exact match or prefix if needed)
    const isActive = (path: string) => pathname === path || (path !== '/' && pathname?.startsWith(path));

    return (
        <nav style={{
            backgroundColor: 'var(--bg-primary)',
            borderBottom: '1px solid var(--color-border)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 var(--space-md)',
                height: '64px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                {/* Logo / Brand */}
                <Link href="/" style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: '20px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none'
                }}>
                    JobNotify
                </Link>

                {/* Desktop Navigation */}
                <div className="desktop-nav" style={{ display: 'none', gap: 'var(--space-lg)' }}>
                    {/* We will handle the display:none via media query if we had CSS modules, 
               but here we might need inline styles with window width or just standard CSS class.
               Since we have global CSS, let's assume we can use a utility or just simple style.
               Actually, I'll use a simple approach: render both and hide with standard CSS if possible,
               but inline styles are tricky for media queries. 
               I will add a style tag for responsive behavior to keep it self-contained or update global.css.
               For this design system, let's use a standard implementation.
           */}
                    {LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            style={{
                                fontSize: '14px',
                                fontWeight: 500,
                                color: isActive(link.href) ? 'var(--color-accent)' : 'var(--text-secondary)',
                                textDecoration: 'none',
                                padding: '20px 0',
                                borderBottom: isActive(link.href) ? '2px solid var(--color-accent)' : '2px solid transparent',
                                transition: 'color 0.2s',
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="mobile-toggle"
                    style={{
                        background: 'none',
                        border: 'none',
                        padding: '8px',
                        cursor: 'pointer',
                        display: 'block', // default to block, hide on desktop via CSS
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {isMobileMenuOpen ? (
                            <path d="M18 6L6 18M6 6l12 12" />
                        ) : (
                            <path d="M3 12h18M3 6h18M3 18h18" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: '64px',
                    left: 0,
                    right: 0,
                    backgroundColor: 'var(--bg-primary)',
                    borderBottom: '1px solid var(--color-border)',
                    padding: 'var(--space-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-md)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                }}>
                    {LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{
                                fontSize: '16px',
                                fontWeight: 500,
                                color: isActive(link.href) ? 'var(--color-accent)' : 'var(--text-primary)',
                                textDecoration: 'none',
                                padding: '8px 0',
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}

            {/* Responsive Styles Injection */}
            <style jsx global>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
        </nav>
    );
}
