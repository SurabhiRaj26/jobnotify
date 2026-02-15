'use client';

import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export default function Input({ label, error, style, ...props }: InputProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
            {label && (
                <label style={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                }}>
                    {label}
                </label>
            )}
            <input
                style={{
                    padding: '10px 12px',
                    fontSize: '14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'white',
                    outline: 'none',
                    transition: 'var(--transition-fast)',
                    width: '100%',
                    ...style,
                }}
                onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--text-primary)';
                    e.currentTarget.style.boxShadow = '0 0 0 1px var(--text-primary)';
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
                {...props}
            />
            {error && (
                <span style={{ fontSize: '12px', color: 'var(--color-accent)' }}>
                    {error}
                </span>
            )}
        </div>
    );
}
