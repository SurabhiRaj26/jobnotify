'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../components/layout/Shell';
import FilterBar from '../../components/jobs/FilterBar';
import JobCard from '../../components/jobs/JobCard';
import JobModal from '../../components/jobs/JobModal';
import { JOBS, Job } from '../../data/jobs';
import { UserPreferences, calculateMatchScore } from '../../utils/scoring';
import EmptyState from '../../components/ui/EmptyState';
import Link from 'next/link';
import Toast from '../../components/ui/Toast';

export default function DashboardPage() {
    const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [prefs, setPrefs] = useState<UserPreferences | null>(null);
    const [showMatchesOnly, setShowMatchesOnly] = useState(false);

    // Toast State
    const [toastState, setToastState] = useState({ message: '', visible: false });

    // Status State
    const [jobStatuses, setJobStatuses] = useState<Record<string, string>>({});

    // Filters State
    const [filters, setFilters] = useState({
        search: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        status: '', // New Filter
        sort: 'latest'
    });

    useEffect(() => {
        // Load Saved Jobs
        const saved = localStorage.getItem('savedJobs');
        if (saved) setSavedIds(new Set(JSON.parse(saved)));

        // Load Preferences
        const savedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (savedPrefs) setPrefs(JSON.parse(savedPrefs));

        // Load Job Statuses
        const savedStatuses = localStorage.getItem('jobTrackerStatus');
        if (savedStatuses) setJobStatuses(JSON.parse(savedStatuses));
    }, []);

    const toggleSave = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const next = new Set(savedIds);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSavedIds(next);
        localStorage.setItem('savedJobs', JSON.stringify(Array.from(next)));
    };

    const handleStatusChange = (id: string, newStatus: string) => {
        const nextStatuses = { ...jobStatuses, [id]: newStatus };
        setJobStatuses(nextStatuses);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(nextStatuses));

        // Log Activity if meaningful status
        if (newStatus !== 'Not Applied') {
            const job = JOBS.find(j => j.id === id);
            if (job) {
                const activity = JSON.parse(localStorage.getItem('jobTrackerActivity') || '[]');
                const newEntry = {
                    id: Date.now(),
                    jobId: id,
                    title: job.title,
                    company: job.company,
                    status: newStatus,
                    timestamp: new Date().toISOString()
                };
                localStorage.setItem('jobTrackerActivity', JSON.stringify([newEntry, ...activity].slice(0, 50)));

                // Show Toast
                setToastState({ message: `Status updated: ${newStatus}`, visible: true });
            }
        }
    };

    // 1. Calculate Scores & Enrich Data
    const jobsWithScores = JOBS.map(job => {
        const score = prefs ? calculateMatchScore(job, prefs) : 0;
        return { ...job, score };
    });

    // 2. Filter Logic
    const filteredJobs = jobsWithScores.filter(job => {
        // Status Filter
        const currentStatus = jobStatuses[job.id] || 'Not Applied';
        if (filters.status && currentStatus !== filters.status) return false;

        // Basic Filters
        if (filters.search) {
            const q = filters.search.toLowerCase();
            if (!job.title.toLowerCase().includes(q) && !job.company.toLowerCase().includes(q)) return false;
        }
        if (filters.location && !job.location.includes(filters.location)) return false;
        if (filters.mode && job.mode !== filters.mode) return false;
        if (filters.experience && job.experience !== filters.experience) return false;
        if (filters.source && job.source !== filters.source) return false;

        // Match Score Filter
        if (showMatchesOnly && prefs && job.score < prefs.minMatchScore) return false;

        return true;
    });

    // 3. Sort Logic
    const sortedJobs = [...filteredJobs].sort((a, b) => {
        if (filters.sort === 'score') return b.score - a.score;
        if (filters.sort === 'salary') {
            // Very rough parsing for "Sorting" demo purposes
            const getSal = (s: string) => parseInt(s.replace(/\D/g, '')) || 0;
            return getSal(b.salaryRange) - getSal(a.salaryRange);
        }
        // Default: Latest
        return a.postedDaysAgo - b.postedDaysAgo;
    });

    return (
        <Shell appMode>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

                {/* Edge Case: No Preferences Set */}
                {!prefs && (
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        marginBottom: 'var(--space-md)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                            ⚠️ Set your preferences to activate intelligent matching scores.
                        </span>
                        <Link href="/settings" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-accent)' }}>
                            Configure Now &rarr;
                        </Link>
                    </div>
                )}

                <div style={{ marginBottom: 'var(--space-md)' }}>
                    <FilterBar filters={filters} setFilters={setFilters} />

                    {/* Show Matches Toggle */}
                    {prefs && (
                        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input
                                type="checkbox"
                                id="showMatches"
                                checked={showMatchesOnly}
                                onChange={(e) => setShowMatchesOnly(e.target.checked)}
                                style={{ width: '16px', height: '16px', accentColor: 'var(--color-accent)' }}
                            />
                            <label htmlFor="showMatches" style={{ fontSize: '14px', cursor: 'pointer', userSelect: 'none' }}>
                                Show only jobs matching my criteria (Score {">"}= {prefs.minMatchScore})
                            </label>
                        </div>
                    )}
                </div>

                {sortedJobs.length === 0 ? (
                    <div style={{ marginTop: 'var(--space-xl)' }}>
                        <EmptyState
                            title="No matches found"
                            description="Adjust your filters or lower your match threshold."
                            actionLabel="Reset Filters"
                            onAction={() => {
                                setFilters({ search: '', location: '', mode: '', experience: '', source: '', status: '', sort: 'latest' });
                                setShowMatchesOnly(false);
                            }}
                        />
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: 'var(--space-md)',
                        paddingBottom: 'var(--space-xl)'
                    }}>
                        {sortedJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                isSaved={savedIds.has(job.id)}
                                onSave={toggleSave}
                                onView={setSelectedJob}
                                matchScore={prefs ? job.score : undefined}
                                status={jobStatuses[job.id] as any || 'Not Applied'}
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                )}

                <Toast
                    message={toastState.message}
                    isVisible={toastState.visible}
                    onClose={() => setToastState({ ...toastState, visible: false })}
                />
            </div>

            <JobModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </Shell>
    );
}
