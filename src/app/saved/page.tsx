'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../components/layout/Shell';
import EmptyState from '../../components/ui/EmptyState';
import JobCard from '../../components/jobs/JobCard';
import JobModal from '../../components/jobs/JobModal';
import { JOBS, Job } from '../../data/jobs';
import { useRouter } from 'next/navigation';

export default function SavedPage() {
    const router = useRouter();
    const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('savedJobs');
        if (saved) {
            setSavedIds(new Set(JSON.parse(saved)));
        }
        setMounted(true);
    }, []);

    const toggleSave = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const next = new Set(savedIds);
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
            // Should theoretically not happen on Saved page as you mainly remove
        }
        setSavedIds(next);
        localStorage.setItem('savedJobs', JSON.stringify(Array.from(next)));
    };

    if (!mounted) return <Shell appMode><div /></Shell>; // Prevent hydration mismatch

    const savedJobs = JOBS.filter(job => savedIds.has(job.id));

    return (
        <Shell appMode>
            {savedJobs.length === 0 ? (
                <div style={{ marginTop: 'var(--space-xl)' }}>
                    <EmptyState
                        title="No saved jobs yet"
                        description="Jobs you bookmark will appear here for easy access."
                        actionLabel="Find Jobs"
                        onAction={() => router.push('/dashboard')}
                    />
                </div>
            ) : (
                <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: 'var(--space-md)' }}>
                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px' }}>Saved Jobs ({savedJobs.length})</h2>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: 'var(--space-md)',
                        paddingBottom: 'var(--space-xl)'
                    }}>
                        {savedJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                isSaved={true}
                                onSave={toggleSave}
                                onView={setSelectedJob}
                            />
                        ))}
                    </div>
                </div>
            )}

            <JobModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </Shell>
    );
}
