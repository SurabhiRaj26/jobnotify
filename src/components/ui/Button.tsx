'use client';

import React, { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
    fullWidth?: boolean;
    children: ReactNode;
}

export default function Button({
    children,
    variant = 'primary',
    fullWidth = false,
    style,
    ...props
}: ButtonProps) {
    const baseStyles: React.CSSProperties = {
        padding: '10px 24px',
        fontSize: '14px',
        fontWeight: 500,
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        transition: 'var(--transition-fast)',
        border: '1px solid transparent',
        outline: 'none',
        width: fullWidth ? '100%' : 'auto',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--color-accent)',
            color: 'white',
            border: '1px solid var(--color-accent)',
        },
        secondary: {
            backgroundColor: 'transparent',
            color: 'var(--text-primary)',
            border: '1px solid var(--color-border)',
        },
    };

    // Merge styles
    const buttonStyle = {
        ...baseStyles,
        ...variants[variant],
        ...style,
    };

    return (
        <button
            style={buttonStyle}
            onMouseOver={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)';
                    e.currentTarget.style.borderColor = 'var(--color-accent-hover)';
                } else {
                    e.currentTarget.style.borderColor = 'var(--text-primary)';
                }
            }}
            onMouseOut={(e) => {
                if (variant === 'primary') {
                    e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                    e.currentTarget.style.borderColor = 'var(--color-accent)';
                } else {
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                }
            }}
            {...props}
        >
            {children}
        </button>
    );
}
