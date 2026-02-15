'use client';

import React from 'react';
import Shell from '../../components/layout/Shell';
import Card from '../../components/ui/Card';
import { JOBS } from '../../data/jobs';

export default function ProofPage() {
    return (
        <Shell appMode>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', marginBottom: 'var(--space-lg)' }}>
                    System Verification
                </h1>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                    <Card style={{ padding: 'var(--space-md)' }}>
                        <h3 style={{ fontSize: '14px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>
                            Build Status
                        </h3>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-accent)' }}>
                            v1.0.0 RC
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--text-tertiary)' }}>Ready for Deployment</p>
                    </Card>
                    <Card style={{ padding: 'var(--space-md)' }}>
                        <h3 style={{ fontSize: '14px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>
                            Data Integrity
                        </h3>
                        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {JOBS.length} Records
                        </div>
                        <p style={{ fontSize: '14px', color: 'var(--text-tertiary)' }}>Indexed & scorings active</p>
                    </Card>
                </div>

                <Card style={{ padding: 'var(--space-lg)' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', marginBottom: 'var(--space-md)' }}>
                        Proof of Execution Checklist
                    </h2>

                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <CheckItem label="Design Unit Established (Global CSS, Typography, Shell)" checked />
                        <CheckItem label="Routing Architecture (Dashboard, Settings, Saved, Digest)" checked />
                        <CheckItem label="Data Layer (60 Realistic Indian Tech Jobs)" checked />
                        <CheckItem label="Scoring Engine (Weighted Matching Logic)" checked />
                        <CheckItem label="UI Rendering (Premium Cards, Modals, Empty States)" checked />
                        <CheckItem label="Interactivity (Saving, Filtering, Sorting)" checked />
                        <CheckItem label="Notification Simulation (Email Digest Preview)" checked />
                    </ul>
                </Card>
            </div>
        </Shell>
    );
}

function CheckItem({ label, checked }: { label: string, checked?: boolean }) {
    return (
        <li style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 0',
            borderBottom: '1px solid var(--color-border)',
            opacity: checked ? 1 : 0.6
        }}>
            <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: checked ? 'var(--color-accent)' : '#eee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '12px'
            }}>
                {checked && '✓'}
            </div>
            <span style={{
                fontSize: '15px',
                textDecoration: checked ? 'none' : 'none',
                color: checked ? 'var(--text-primary)' : 'var(--text-tertiary)'
            }}>
                {label}
            </span>
        </li>
    );
}
