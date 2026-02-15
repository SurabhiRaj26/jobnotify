'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../components/layout/Shell';
import EmailTemplate from '../../components/digest/EmailTemplate';
import { JOBS, Job } from '../../data/jobs';
import { UserPreferences, calculateMatchScore } from '../../utils/scoring';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import Card from '../../components/ui/Card';

// Extend Job type to include score for UI rendering
interface DigestJob extends Job {
    score: number;
}

interface ActivityLog {
    id: number;
    jobId: string;
    title: string;
    company: string;
    status: string;
    timestamp: string;
}

export default function DigestPage() {
    const [prefs, setPrefs] = useState<UserPreferences | null>(null);
    const [digest, setDigest] = useState<DigestJob[] | null>(null);
    const [activity, setActivity] = useState<ActivityLog[]>([]);
    const [loading, setLoading] = useState(false);
    const [generatedDate, setGeneratedDate] = useState<string | null>(null);

    useEffect(() => {
        // 1. Load Prefs
        const savedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (savedPrefs) {
            setPrefs(JSON.parse(savedPrefs));
        }

        // 2. Load Activity Log
        const savedActivity = localStorage.getItem('jobTrackerActivity');
        if (savedActivity) {
            setActivity(JSON.parse(savedActivity));
        }

        // 3. Check for existing digest for TODAY
        const today = new Date().toISOString().split('T')[0];
        const savedDigest = localStorage.getItem(`jobTrackerDigest_${today}`);

        if (savedDigest) {
            setDigest(JSON.parse(savedDigest));
            setGeneratedDate(today);
        }
    }, []);

    const generateDigest = () => {
        if (!prefs) return;

        setLoading(true);

        // Simulate processing delay
        setTimeout(() => {
            const today = new Date().toISOString().split('T')[0];

            // Engine Logic: Top 10, Score Desc, Posted Asc
            const matches: DigestJob[] = JOBS.map(job => ({ ...job, score: calculateMatchScore(job, prefs) }))
                .filter(job => job.score > 0) // Filter out zero matches
                .sort((a, b) => {
                    if (b.score !== a.score) return b.score - a.score; // Score Desc
                    return a.postedDaysAgo - b.postedDaysAgo; // Recency Asc
                })
                .slice(0, 10);

            setDigest(matches);
            setGeneratedDate(today);
            localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(matches));
            setLoading(false);
        }, 800);
    };

    const copyToClipboard = () => {
        if (!digest) return;

        const text = digest.map(j =>
            `Role: ${j.title}\nCompany: ${j.company}\nLocation: ${j.location}\nScore: ${j.score}/100\nLink: ${j.applyUrl}\n`
        ).join('\n-------------------\n');

        const header = `My 9AM Job Digest - ${generatedDate}\n\n`;
        navigator.clipboard.writeText(header + text).then(() => alert('Digest copied to clipboard!'));
    };

    const createEmailDraft = () => {
        if (!digest) return;

        const subject = encodeURIComponent("My 9AM Job Digest");
        const bodyText = digest.map(j =>
            `Role: ${j.title}%0D%0ACompany: ${j.company}%0D%0ALocation: ${j.location}%0D%0AScore: ${j.score}/100%0D%0ALink: ${j.applyUrl}%0D%0A`
        ).join('%0D%0A-------------------%0D%0A');

        const header = `My 9AM Job Digest - ${generatedDate}%0D%0A%0D%0A`;
        window.open(`mailto:?subject=${subject}&body=${header}${bodyText}`);
    };

    return (
        <Shell appMode>
            <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: 'var(--space-xl)' }}>

                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                    <div>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', marginBottom: '8px' }}>Daily Digest</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Automated morning briefing engine.</p>
                    </div>
                    {/* Demo Mode Note */}
                    <div style={{
                        fontSize: '12px',
                        color: 'var(--text-tertiary)',
                        border: '1px dashed var(--color-border)',
                        padding: '4px 8px',
                        borderRadius: '4px'
                    }}>
                        Demo Mode: Daily 9AM trigger simulated manually.
                    </div>
                </div>

                {/* Main Content Area */}
                {!prefs ? (
                    <EmptyState
                        title="Preferences Missing"
                        description="Set your preferences to generate a personalized digest."
                        actionLabel="Go to Settings"
                        onAction={() => window.location.href = '/settings'}
                    />
                ) : !digest ? (
                    <div style={{ textAlign: 'center', marginTop: '60px' }}>
                        <Card style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
                            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Ready to generate today's briefing?</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                                We'll scan all available jobs based on your latest preferences and compile the top 10 matches.
                            </p>
                            <Button onClick={generateDigest} disabled={loading}>
                                {loading ? 'Compiling Matches...' : "Generate Today's 9AM Digest (Simulated)"}
                            </Button>
                        </Card>
                    </div>
                ) : digest.length === 0 ? (
                    <EmptyState
                        title="No matching roles today"
                        description="We couldn't find any jobs matching your criteria. Check again tomorrow."
                        actionLabel="Adjust Preferences"
                        onAction={() => window.location.href = '/settings'}
                    />
                ) : (
                    <div style={{ animation: 'fadeIn 0.5s ease' }}>
                        {/* Action Bar */}
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', justifyContent: 'flex-end' }}>
                            <Button variant="secondary" onClick={copyToClipboard} style={{ fontSize: '13px', padding: '8px 16px' }}>
                                📋 Copy to Clipboard
                            </Button>
                            <Button variant="secondary" onClick={createEmailDraft} style={{ fontSize: '13px', padding: '8px 16px' }}>
                                ✉️ Create Email Draft
                            </Button>
                        </div>

                        {/* Email Preview */}
                        <EmailTemplate jobs={digest} userName="Candidate" />

                        <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-tertiary)', fontSize: '12px' }}>
                            Digest generated for {generatedDate}. Stored locally.
                        </div>

                        {/* Status Activity Section */}
                        {activity.length > 0 && (
                            <div style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-lg)', backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', marginBottom: 'var(--space-md)' }}>Recent Status Updates</h2>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {activity.map((log) => (
                                        <li key={log.id} style={{
                                            padding: '12px 0',
                                            borderBottom: '1px solid var(--color-border)',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '15px' }}>{log.title}</div>
                                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{log.company}</div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{
                                                    fontSize: '12px',
                                                    padding: '4px 8px',
                                                    borderRadius: '12px',
                                                    backgroundColor: log.status === 'Selected' ? '#D1FAE5' : log.status === 'Rejected' ? '#FEE2E2' : '#EFF6FF',
                                                    color: log.status === 'Selected' ? '#047857' : log.status === 'Rejected' ? '#B91C1C' : '#1D4ED8',
                                                    fontWeight: 600
                                                }}>
                                                    {log.status}
                                                </span>
                                                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                                                    {new Date(log.timestamp).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </Shell>
    );
}
