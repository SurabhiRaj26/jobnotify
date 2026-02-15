'use client';

import React from 'react';
import { Job } from '../../data/jobs';

interface EmailTemplateProps {
    jobs: Job[];
    userName?: string; // Placeholder for future personalization
}

export default function EmailTemplate({ jobs, userName = "Candidate" }: EmailTemplateProps) {
    return (
        <div style={{
            fontFamily: 'var(--font-sans)',
            backgroundColor: '#F7F6F3',
            padding: '40px 20px',
            borderRadius: '8px',
            border: '1px solid #E5E7EB',
            maxWidth: '600px',
            margin: '0 auto',
            color: '#333'
        }}>
            {/* Email Header */}
            <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px 8px 0 0', borderBottom: '2px solid var(--color-accent)' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-primary)', fontSize: '24px', margin: '0 0 8px 0' }}>
                    Your Daily Job Match
                </h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                    Here are the top roles matching your profile today.
                </p>
            </div>

            {/* Email Body */}
            <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '0 0 8px 8px' }}>
                <p style={{ marginTop: 0 }}>Hi {userName},</p>
                <p>Based on your preferences, we found <strong>{jobs.length} high-priority matches</strong> for you.</p>

                <div style={{ marginTop: '20px' }}>
                    {jobs.map((job, index) => (
                        <div key={job.id} style={{
                            border: '1px solid #eee',
                            borderRadius: '8px',
                            padding: '16px',
                            marginBottom: '16px',
                            backgroundColor: '#FAFAFA'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ margin: '0 0 4px 0', color: 'var(--text-primary)', fontSize: '18px' }}>
                                        {job.title}
                                    </h3>
                                    <div style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '14px' }}>
                                        {job.company}
                                    </div>
                                </div>
                                {/* Score Badge Simulation for Email */}
                                <div style={{
                                    backgroundColor: '#10B981',
                                    color: 'white',
                                    padding: '2px 8px',
                                    borderRadius: '12px',
                                    fontSize: '11px',
                                    fontWeight: 'bold'
                                }}>
                                    90%+ MATCH
                                </div>
                            </div>

                            <div style={{ fontSize: '13px', color: '#666', marginTop: '8px', display: 'flex', gap: '12px' }}>
                                <span>📍 {job.location} ({job.mode})</span>
                                <span>💰 {job.salaryRange}</span>
                            </div>

                            <div style={{ marginTop: '12px' }}>
                                <a href={job.applyUrl} style={{
                                    display: 'inline-block',
                                    textDecoration: 'none',
                                    color: 'var(--color-accent)',
                                    fontWeight: 600,
                                    fontSize: '14px'
                                }}>
                                    View Details &rarr;
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                    <a href="#" style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontWeight: 600,
                        display: 'inline-block'
                    }}>
                        See All {jobs.length} Matches
                    </a>
                </div>
            </div>

            {/* Email Footer */}
            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#999' }}>
                <p>You received this because you are subscribed to Job Notifications.</p>
                <p>Unsubscribe | Update Preferences</p>
            </div>
        </div>
    );
}
