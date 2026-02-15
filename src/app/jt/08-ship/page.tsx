'use client';

import React, { useEffect, useState } from 'react';
import Shell from '../../../components/layout/Shell';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ShipPage() {
    const router = useRouter();
    const [isLocked, setIsLocked] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerTestStatus');
        let passedCount = 0;
        if (saved) {
            const checkedItems = JSON.parse(saved);
            passedCount = checkedItems.length;
        }

        // We know there are 10 items. Hardcoding 10 for safety/simplicity as per reqs.
        // In a real app we might share the constant or check specifics.
        if (passedCount >= 10) {
            setIsLocked(false);
        }
        setIsLoaded(true);
    }, []);

    if (!isLoaded) return null;

    if (isLocked) {
        return (
            <Shell stepCurrent={8} stepTotal={8} status="Not Started">
                <div style={{
                    minHeight: '60vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Card style={{
                        textAlign: 'center',
                        maxWidth: '500px',
                        padding: 'var(--space-xl)',
                        borderTop: '4px solid var(--color-warning)'
                    }}>
                        <div style={{ fontSize: '48px', marginBottom: 'var(--space-md)' }}>🔒</div>
                        <h1 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '24px',
                            marginBottom: 'var(--space-sm)'
                        }}>
                            Shipment Locked
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                            You cannot proceed to shipping until all pre-flight checks are verified.
                            Please complete the test checklist.
                        </p>
                        <Link href="/jt/07-test">
                            <Button>
                                &larr; Back to Checklist
                            </Button>
                        </Link>
                    </Card>
                </div>
            </Shell>
        );
    }

    return (
        <Shell stepCurrent={8} stepTotal={8} status="Shipped">
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', paddingTop: 'var(--space-xl)' }}>

                <div style={{
                    fontSize: '64px',
                    marginBottom: 'var(--space-md)',
                    animation: 'bounce 1s infinite'
                }}>
                    🚀
                </div>

                <h1 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '42px',
                    marginBottom: 'var(--space-md)',
                    color: 'var(--text-primary)'
                }}>
                    Ready for Takeoff!
                </h1>

                <p style={{
                    fontSize: '18px',
                    color: 'var(--text-secondary)',
                    marginBottom: 'var(--space-xl)',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Congratulations! Your Job Notification Tracker is fully tested and ready to use.
                    You can now confidently track your applications and find your dream job.
                </p>

                <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
                    <Link href="/dashboard">
                        <Button style={{ padding: '12px 32px', fontSize: '16px' }}>
                            Go to Dashboard
                        </Button>
                    </Link>

                    {/* Confetti or Celebration could go here */}
                </div>

                <div style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-md)', backgroundColor: '#F0FDF4', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                    <span style={{ color: '#166534', fontWeight: 600 }}>
                        System Status: OPERATIONAL
                    </span>
                </div>
            </div>
        </Shell>
    );
}
