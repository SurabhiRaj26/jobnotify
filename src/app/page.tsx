import React from 'react';
import Link from 'next/link';
import Shell from '../components/layout/Shell';
import Button from '../components/ui/Button';

export default function Home() {
  return (
    <Shell appMode>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '60vh',
        gap: 'var(--space-md)'
      }}>
        <h1 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '48px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          maxWidth: '800px',
          lineHeight: 1.2
        }}>
          Stop Missing The Right Jobs.
        </h1>

        <p style={{
          fontSize: '18px',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          marginBottom: 'var(--space-md)'
        }}>
          Precision-matched job discovery delivered daily at 9AM.
        </p>

        <Link href="/settings">
          <Button style={{
            padding: '12px 32px',
            fontSize: '16px'
          }}>
            Start Tracking
          </Button>
        </Link>
      </div>
    </Shell>
  );
}
