'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../../components/layout/Shell';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import Link from 'next/link';

interface TestItem {
    id: string;
    label: string;
    helpText?: string;
}

const TEST_ITEMS: TestItem[] = [
    { id: 'prefs_persist', label: 'Preferences persist after refresh', helpText: 'Go to Settings, save prefs, refresh page. Are they still there?' },
    { id: 'score_calc', label: 'Match score calculates correctly', helpText: 'Check if job cards show a match % based on your settings.' },
    { id: 'matches_toggle', label: '"Show only matches" toggle works', helpText: 'Toggle the filter on Dashboard. Does it hide low-score jobs?' },
    { id: 'save_persist', label: 'Save job persists after refresh', helpText: 'Save a job, refresh. Is it still saved?' },
    { id: 'apply_new_tab', label: 'Apply opens in new tab', helpText: 'Click "Apply Now". Does it open a new browser tab?' },
    { id: 'status_persist', label: 'Status update persists after refresh', helpText: 'Change status to "Applied", refresh. Is it still "Applied"?' },
    { id: 'status_filter', label: 'Status filter works correctly', helpText: 'Filter by "Applied". Do you see only applied jobs?' },
    { id: 'digest_top10', label: 'Digest generates top 10 by score', helpText: 'Check the Digest page. Are the jobs high scoring?' },
    { id: 'digest_persist', label: 'Digest persists for the day', helpText: 'Refresh Digest. Do you see the same jobs?' },
    { id: 'no_console_errors', label: 'No console errors on main pages', helpText: 'Open DevTools (F12). key routes should be error-free.' },
];

export default function TestPage() {
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerTestStatus');
        if (saved) {
            setCheckedItems(new Set(JSON.parse(saved)));
        }
        setIsLoaded(true);
    }, []);

    const toggleItem = (id: string) => {
        const next = new Set(checkedItems);
        if (next.has(id)) next.delete(id);
        else next.add(id);

        setCheckedItems(next);
        localStorage.setItem('jobTrackerTestStatus', JSON.stringify(Array.from(next)));
    };

    const resetTests = () => {
        if (confirm('Are you sure you want to reset all test progress?')) {
            setCheckedItems(new Set());
            localStorage.removeItem('jobTrackerTestStatus');
        }
    };

    const passedCount = checkedItems.size;
    const totalCount = TEST_ITEMS.length;
    const allPassed = passedCount === totalCount;

    if (!isLoaded) return null; // Avoid hydration mismatch

    return (
        <Shell stepCurrent={7} stepTotal={8} status="In Progress">
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Header Section */}
                <div style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
                    <h1 style={{
                        marginBottom: 'var(--space-sm)',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '32px'
                    }}>
                        Pre-Flight Checklist
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Verify all systems are nominal before shipping.
                    </p>
                </div>

                {/* Status Card */}
                <div style={{
                    backgroundColor: allPassed ? 'var(--color-success-bg)' : 'var(--bg-card)',
                    border: `1px solid ${allPassed ? 'var(--color-success)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-md)',
                    marginBottom: 'var(--space-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}>
                    <div>
                        <div style={{
                            fontSize: '18px',
                            fontWeight: 600,
                            color: allPassed ? 'var(--color-success)' : 'var(--text-primary)'
                        }}>
                            Tests Passed: {passedCount} / {totalCount}
                        </div>
                        {!allPassed && (
                            <div style={{
                                fontSize: '14px',
                                color: 'var(--color-warning)',
                                marginTop: '4px',
                                fontWeight: 500
                            }}>
                                ⚠️ Resolve all issues before shipping.
                            </div>
                        )}
                        {allPassed && (
                            <div style={{
                                fontSize: '14px',
                                color: 'var(--color-success)',
                                marginTop: '4px',
                                fontWeight: 500
                            }}>
                                ✅ All systems go. You are ready to ship.
                            </div>
                        )}
                    </div>

                    {allPassed ? (
                        <Link href="/jt/08-ship">
                            <Button style={{
                                backgroundColor: 'var(--color-success)',
                                borderColor: 'var(--color-success)'
                            }}>
                                Proceed to Ship &rarr;
                            </Button>
                        </Link>
                    ) : (
                        <Button disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                            Ship Locked 🔒
                        </Button>
                    )}
                </div>

                {/* Checklist */}
                <Card style={{ padding: 0, overflow: 'hidden' }}>
                    {TEST_ITEMS.map((item, index) => {
                        const isChecked = checkedItems.has(item.id);
                        return (
                            <div key={item.id} style={{
                                padding: '16px 24px',
                                borderBottom: index < TEST_ITEMS.length - 1 ? '1px solid var(--color-border)' : 'none',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '16px',
                                backgroundColor: isChecked ? '#FAFAFA' : 'white',
                                transition: 'background-color 0.2s'
                            }}>
                                <div style={{ paddingTop: '2px' }}>
                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => toggleItem(item.id)}
                                        style={{
                                            width: '20px',
                                            height: '20px',
                                            cursor: 'pointer',
                                            accentColor: 'var(--color-accent)'
                                        }}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontSize: '16px',
                                        fontWeight: 500,
                                        color: isChecked ? 'var(--text-tertiary)' : 'var(--text-primary)',
                                        textDecoration: isChecked ? 'line-through' : 'none',
                                        marginBottom: '4px',
                                        cursor: 'pointer'
                                    }} onClick={() => toggleItem(item.id)}>
                                        {item.label}
                                    </div>
                                    {item.helpText && (
                                        <div style={{
                                            fontSize: '13px',
                                            color: 'var(--text-tertiary)',
                                            fontStyle: 'italic'
                                        }}>
                                            💡 {item.helpText}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </Card>

                {/* Reset Action */}
                <div style={{ marginTop: 'var(--space-lg)', textAlign: 'center' }}>
                    <button
                        onClick={resetTests}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-tertiary)',
                            textDecoration: 'underline',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        Reset Test Status
                    </button>
                </div>
            </div>
        </Shell>
    );
}
