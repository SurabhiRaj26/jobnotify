'use client';

import React, { useState } from 'react';

interface ChecklistItem {
    id: string;
    label: string;
}

const ITEMS: ChecklistItem[] = [
    { id: 'ui', label: 'UI Built' },
    { id: 'logic', label: 'Logic Working' },
    { id: 'test', label: 'Test Passed' },
    { id: 'deploy', label: 'Deployed' },
];

export default function ProofFooter() {
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

    const toggleItem = (id: string) => {
        const next = new Set(checkedItems);
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }
        setCheckedItems(next);
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-card)',
            borderTop: '1px solid var(--color-border)',
            padding: 'var(--space-sm) var(--space-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 -2px 10px rgba(0,0,0,0.02)',
            zIndex: 90,
        }}>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Verification Proof
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                {ITEMS.map((item) => {
                    const isChecked = checkedItems.has(item.id);
                    return (
                        <label key={item.id} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '14px',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            userSelect: 'none',
                        }}>
                            <div
                                onClick={() => toggleItem(item.id)}
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '4px',
                                    border: isChecked ? 'none' : '2px solid var(--color-border)',
                                    backgroundColor: isChecked ? 'var(--color-accent)' : 'transparent',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.2s ease',
                                }}
                            >
                                {isChecked && (
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </div>
                            {item.label}
                        </label>
                    );
                })}
            </div>
        </div>
    );
}
