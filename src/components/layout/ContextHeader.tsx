import React from 'react';

interface ContextHeaderProps {
    title: string;
    description: string;
}

export default function ContextHeader({ title, description }: ContextHeaderProps) {
    return (
        <header style={{
            padding: 'var(--space-md) 0 var(--space-lg)',
            borderBottom: '1px solid transparent', /* Placeholder for spacing visual if needed */
        }}>
            <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '32px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '8px',
            }}>
                {title}
            </h1>
            <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '16px',
                color: 'var(--text-secondary)',
                maxWidth: '720px',
                lineHeight: 1.6,
            }}>
                {description}
            </p>
        </header>
    );
}
