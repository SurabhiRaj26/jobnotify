'use client';

import React from 'react';
import { Job } from '../../data/jobs';
import Card from '../ui/Card';
import Button from '../ui/Button';

export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';

interface JobCardProps {
    job: Job;
    isSaved: boolean;
    onSave: (id: string, e: React.MouseEvent) => void;
    onView: (job: Job) => void;
    matchScore?: number;
    status?: JobStatus;
    onStatusChange?: (id: string, status: JobStatus) => void;
}

export default function JobCard({ job, isSaved, onSave, onView, matchScore, status = 'Not Applied', onStatusChange }: JobCardProps) {
    const getScoreColor = (score: number) => {
        if (score >= 80) return '#10B981';
        if (score >= 60) return '#F59E0B';
        if (score >= 40) return '#6B7280';
        return '#E5E7EB';
    };

    const handleStatusClick = (e: React.MouseEvent, newStatus: JobStatus) => {
        e.stopPropagation();
        if (onStatusChange) onStatusChange(job.id, newStatus);
    };

    const getStatusColor = (s: JobStatus) => {
        switch (s) {
            case 'Applied': return '#3B82F6';
            case 'Rejected': return '#EF4444';
            case 'Selected': return '#10B981';
            default: return '#9CA3AF'; // Not Applied
        }
    };

    return (
        <Card
            onClick={() => onView(job)}
            style={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                position: 'relative',
                overflow: 'hidden',
                borderLeft: status !== 'Not Applied' ? `4px solid ${getStatusColor(status)}` : undefined
            }}
        >
            {matchScore !== undefined && (
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: getScoreColor(matchScore),
                    color: matchScore >= 40 ? 'white' : '#374151',
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '12px',
                    zIndex: 2
                }}>
                    {matchScore}%
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-sm)' }}>
                <div style={{ paddingRight: '40px' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, margin: 0, lineHeight: 1.3 }}>
                        {job.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500, marginTop: '4px' }}>
                        {job.company}
                    </p>
                </div>
                <button
                    onClick={(e) => onSave(job.id, e)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px',
                        color: isSaved ? 'var(--color-accent)' : 'var(--color-border-hover)',
                        transition: 'color 0.2s ease'
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    </svg>
                </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--space-md)' }}>
                {/* Existing Tags */}
                <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
                    {job.location} ({job.mode})
                </span>
                <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
                    {job.salaryRange}
                </span>
            </div>

            {/* Status Selector */}
            {onStatusChange && (
                <div style={{ marginBottom: '12px', display: 'flex', gap: '4px' }}>
                    {(['Applied', 'Rejected', 'Selected'] as JobStatus[]).map((s) => (
                        <button
                            key={s}
                            onClick={(e) => handleStatusClick(e, status === s ? 'Not Applied' : s)}
                            style={{
                                fontSize: '10px',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                border: '1px solid',
                                borderColor: status === s ? getStatusColor(s) : 'transparent',
                                backgroundColor: status === s ? getStatusColor(s) : '#f3f4f6',
                                color: status === s ? 'white' : '#6b7280',
                                cursor: 'pointer',
                                fontWeight: 600
                            }}
                            title={`Mark as ${s}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            )}

            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-sm)', borderTop: '1px solid var(--bg-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--color-border)', textTransform: 'uppercase', fontSize: '10px', fontWeight: 600 }}>
                        {job.source}
                    </span>
                    <span>{job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}</span>
                </div>
                <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>View Details &rarr;</span>
            </div>
        </Card>
    );
}
