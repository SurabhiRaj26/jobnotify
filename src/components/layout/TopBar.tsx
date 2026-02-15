import React from 'react';

interface TopBarProps {
  stepCurrent: number;
  stepTotal: number;
  status: 'Not Started' | 'In Progress' | 'Shipped';
}

export default function TopBar({ stepCurrent, stepTotal, status }: TopBarProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-sm) var(--space-md)',
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--color-border)',
      height: '60px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Left: Project Name */}
      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
        KodNest Premium Build System
      </div>

      {/* Center: Progress */}
      <div style={{ fontSize: '14px', fontWeight: 500 }}>
        Step {stepCurrent} <span style={{ color: 'var(--text-tertiary)', margin: '0 4px' }}>/</span> {stepTotal}
      </div>

      {/* Right: Status Badge */}
      <div style={{
        fontSize: '12px',
        fontWeight: 600,
        padding: '4px 12px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: status === 'Shipped' ? 'var(--color-success-bg)' : 
                        status === 'In Progress' ? 'var(--color-warning-bg)' : '#E0E0E0',
        color: status === 'Shipped' ? 'var(--color-success)' : 
               status === 'In Progress' ? 'var(--color-warning)' : '#757575',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {status}
      </div>
    </div>
  );
}
