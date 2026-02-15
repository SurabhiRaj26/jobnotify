import React, { ReactNode } from 'react';
import TopBar from './TopBar';
import ProofFooter from './ProofFooter';
import AppNavigation from './AppNavigation';

interface ShellProps {
    children: ReactNode;
    stepCurrent?: number;
    stepTotal?: number;
    status?: 'Not Started' | 'In Progress' | 'Shipped';
    appMode?: boolean;
}

export default function Shell({
    children,
    stepCurrent = 1,
    stepTotal = 1,
    status = 'Not Started',
    appMode = false
}: ShellProps) {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--bg-primary)',
        }}>
            {appMode ? (
                <AppNavigation />
            ) : (
                <TopBar
                    stepCurrent={stepCurrent}
                    stepTotal={stepTotal}
                    status={status}
                />
            )}

            <main style={{
                flex: 1,
                maxWidth: '1200px',
                width: '100%',
                margin: '0 auto',
                padding: '0 var(--space-md) 80px', /* Bottom padding for footer */
                display: 'flex',
                flexDirection: 'column',
            }}>
                {children}
            </main>

            <ProofFooter />
        </div>
    );
}
