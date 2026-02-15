import React from 'react';
import Card from './Card';
import Button from './Button';

interface EmptyStateProps {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
}

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
    return (
        <Card style={{
            padding: 'var(--space-xl)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '320px'
        }}>
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-primary)',
                marginBottom: 'var(--space-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-tertiary)'
            }}>
                {/* Simple Icon Placeholder */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
            </div>

            <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '20px',
                fontWeight: 600,
                marginBottom: 'var(--space-xs)',
                color: 'var(--text-primary)'
            }}>
                {title}
            </h3>

            <p style={{
                color: 'var(--text-secondary)',
                maxWidth: '400px',
                marginBottom: actionLabel ? 'var(--space-lg)' : 0
            }}>
                {description}
            </p>

            {actionLabel && (
                <Button onClick={onAction}>
                    {actionLabel}
                </Button>
            )}
        </Card>
    );
}
