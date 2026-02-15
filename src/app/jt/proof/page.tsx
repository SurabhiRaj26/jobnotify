'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../../components/layout/Shell';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

interface StepStatus {
    id: number;
    label: string;
    status: 'Completed' | 'Pending';
}

export default function ProofPage() {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deploy: ''
    });
    const [checklistPassed, setChecklistPassed] = useState(false);
    const [isShipped, setIsShipped] = useState(false);
    const [copyFeedback, setCopyFeedback] = useState('');
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load links
        const savedLinks = localStorage.getItem('jobTrackerProofLinks');
        if (savedLinks) {
            setLinks(JSON.parse(savedLinks));
        }

        // Check checklist status
        const savedTests = localStorage.getItem('jobTrackerTestStatus');
        if (savedTests) {
            const checked = JSON.parse(savedTests);
            if (checked.length >= 10) {
                setChecklistPassed(true);
            }
        }
        setIsLoaded(true);
    }, []);

    // Update shipped status whenever deps change
    useEffect(() => {
        const allLinksPresent = Boolean(links.lovable && links.github && links.deploy);
        const valid = allLinksPresent && checklistPassed;
        setIsShipped(valid);
    }, [links, checklistPassed]);

    const handleLinkChange = (field: keyof typeof links, value: string) => {
        const newLinks = { ...links, [field]: value };
        setLinks(newLinks);
        localStorage.setItem('jobTrackerProofLinks', JSON.stringify(newLinks));
    };

    const STEPS: StepStatus[] = [
        { id: 1, label: 'Setup & Configuration', status: 'Completed' },
        { id: 2, label: 'Core Components', status: 'Completed' },
        { id: 3, label: 'Job Data Integration', status: 'Completed' },
        { id: 4, label: 'Routing Architecture', status: 'Completed' },
        { id: 5, label: 'Search & Filtering', status: 'Completed' },
        { id: 6, label: 'User Interactions', status: 'Completed' },
        { id: 7, label: 'Pre-Flight Checklist', status: checklistPassed ? 'Completed' : 'Pending' },
        { id: 8, label: 'Final Shipment', status: isShipped ? 'Completed' : 'Pending' },
    ];

    const copySubmission = () => {
        const text = `
------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deploy}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------
`.trim();

        navigator.clipboard.writeText(text).then(() => {
            setCopyFeedback('Copied to clipboard');
            setTimeout(() => setCopyFeedback(''), 2000);
        });
    };

    if (!isLoaded) return null;

    return (
        <Shell stepCurrent={8} stepTotal={8} status={isShipped ? 'Shipped' : 'In Progress'}>
            <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '100px' }}>

                {/* Header */}
                <div style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
                    <div style={{
                        fontSize: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: 'var(--text-tertiary)',
                        marginBottom: 'var(--space-xs)'
                    }}>
                        Project 1
                    </div>
                    <h1 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '36px',
                        color: 'var(--text-primary)'
                    }}>
                        Job Notification Tracker
                    </h1>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>

                    {/* Section A: Steps */}
                    <div>
                        <h3 style={{ fontSize: '18px', marginBottom: 'var(--space-md)', fontFamily: 'var(--font-serif)' }}>
                            Step Completion_
                        </h3>
                        <Card style={{ padding: 0 }}>
                            {STEPS.map((step, idx) => (
                                <div key={step.id} style={{
                                    padding: '12px 16px',
                                    borderBottom: idx < STEPS.length - 1 ? '1px solid var(--color-border)' : 'none',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    fontSize: '14px'
                                }}>
                                    <span style={{ color: 'var(--text-primary)' }}>
                                        {step.id}. {step.label}
                                    </span>
                                    {step.status === 'Completed' ? (
                                        <span style={{
                                            color: 'var(--color-success)',
                                            backgroundColor: 'var(--color-success-bg)',
                                            padding: '2px 8px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            fontWeight: 500
                                        }}>
                                            Completed
                                        </span>
                                    ) : (
                                        <span style={{
                                            color: 'var(--text-tertiary)',
                                            backgroundColor: '#f5f5f5',
                                            padding: '2px 8px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            fontWeight: 500
                                        }}>
                                            Pending
                                        </span>
                                    )}
                                </div>
                            ))}
                        </Card>
                    </div>

                    {/* Section B: Artifacts */}
                    <div>
                        <h3 style={{ fontSize: '18px', marginBottom: 'var(--space-md)', fontFamily: 'var(--font-serif)' }}>
                            Artifact Collection_
                        </h3>
                        <Card style={{ padding: 'var(--space-md)', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>
                                    Lovable Project Link
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://lovable.dev/..."
                                    value={links.lovable}
                                    onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--color-border)',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '14px'
                                    }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>
                                    GitHub Repository
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://github.com/..."
                                    value={links.github}
                                    onChange={(e) => handleLinkChange('github', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--color-border)',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '14px'
                                    }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 500 }}>
                                    Deployed URL
                                </label>
                                <input
                                    type="url"
                                    placeholder="https://..."
                                    value={links.deploy}
                                    onChange={(e) => handleLinkChange('deploy', e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--color-border)',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '14px'
                                    }}
                                />
                            </div>

                        </Card>
                    </div>
                </div>

                {/* Submission Section */}
                <div style={{ marginTop: 'var(--space-xl)', textAlign: 'center' }}>

                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'var(--space-md)',
                        marginBottom: 'var(--space-md)'
                    }}>
                        {/* Status Badge */}
                        <div style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontWeight: 600,
                            fontSize: '14px',
                            backgroundColor: isShipped ? 'var(--color-success)' : !(links.lovable || links.github || links.deploy) ? '#e5e5e5' : 'var(--color-warning-bg)',
                            color: isShipped ? 'white' : !(links.lovable || links.github || links.deploy) ? 'var(--text-tertiary)' : 'var(--color-warning)'
                        }}>
                            {isShipped ? 'Shipped' : !(links.lovable || links.github || links.deploy) ? 'Not Started' : 'In Progress'}
                        </div>
                    </div>

                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <Button
                            onClick={copySubmission}
                            disabled={!isShipped}
                            style={{
                                padding: '14px 40px',
                                fontSize: '16px',
                                opacity: isShipped ? 1 : 0.5,
                                cursor: isShipped ? 'pointer' : 'not-allowed'
                            }}
                        >
                            Copy Final Submission
                        </Button>
                    </div>

                    {copyFeedback && (
                        <div style={{ color: 'var(--color-success)', fontSize: '14px', animation: 'fadeIn 0.2s' }}>
                            {copyFeedback}
                        </div>
                    )}

                    {isShipped && (
                        <div style={{
                            marginTop: 'var(--space-lg)',
                            padding: 'var(--space-md)',
                            border: '1px solid var(--color-success)',
                            backgroundColor: 'var(--color-success-bg)',
                            color: 'var(--color-success)',
                            borderRadius: 'var(--radius-md)',
                            display: 'inline-block'
                        }}>
                            Project 1 Shipped Successfully.
                        </div>
                    )}
                </div>

            </div>
        </Shell>
    );
}
