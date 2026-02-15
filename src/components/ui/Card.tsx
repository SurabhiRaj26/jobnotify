import React, { HTMLAttributes } from 'react';

export default function Card({ children, style, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)',
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
}
