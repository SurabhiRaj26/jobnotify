import React from 'react';
import ContextHeader from './layout/ContextHeader';
import Shell from './layout/Shell';

interface RoutePlaceholderProps {
    title: string;
}

export default function RoutePlaceholder({ title }: RoutePlaceholderProps) {
    return (
        <Shell appMode>
            <ContextHeader
                title={title}
                description="This section will be built in the next step."
            />

            <div style={{
                padding: 'var(--space-xl) 0',
                textAlign: 'center',
                color: 'var(--text-tertiary)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                marginTop: 'var(--space-lg)'
            }}>
                <p>Content for {title} goes here</p>
            </div>
        </Shell>
    );
}
