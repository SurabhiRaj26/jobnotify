'use client';

import React from 'react';
import { Job } from '../../data/jobs';
import Button from '../ui/Button';

interface JobModalProps {
    job: Job | null;
    onClose: () => void;
}

export default function JobModal({ job, onClose }: JobModalProps) {
    if (!job) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-md)'
        }} onClick={onClose}>
            <div style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                width: '100%',
                maxWidth: '600px',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                position: 'relative'
            }} onClick={(e) => e.stopPropagation()}>

                {/* Header */}
                <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, marginBottom: '4px' }}>
                                {job.title}
                            </h2>
                            <p style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
                                {job.company} • {job.location} ({job.mode})
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: 'var(--text-tertiary)' }}
                        >
                            &times;
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div style={{ padding: 'var(--space-md)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
                        <div>
                            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Experience</label>
                            <div style={{ fontWeight: 500 }}>{job.experience}</div>
                        </div>
                        <div>
                            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Salary</label>
                            <div style={{ fontWeight: 500 }}>{job.salaryRange}</div>
                        </div>
                        <div>
                            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Posted</label>
                            <div style={{ fontWeight: 500 }}>{job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}</div>
                        </div>
                        <div>
                            <label style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Source</label>
                            <div style={{ fontWeight: 500 }}>{job.source}</div>
                        </div>
                    </div>

                    <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>Description</h4>
                    <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                        {job.description}
                    </p>

                    <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>Skills</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--space-lg)' }}>
                        {job.skills.map(skill => (
                            <span key={skill} style={{
                                padding: '6px 12px',
                                borderRadius: '16px',
                                border: '1px solid var(--color-border)',
                                fontSize: '13px',
                                color: 'var(--text-secondary)'
                            }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div style={{ padding: 'var(--space-md)', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-sm)' }}>
                    <Button variant="secondary" onClick={onClose}>Close</Button>
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <Button>Apply Now</Button>
                    </a>
                </div>
            </div>
        </div>
    );
}
