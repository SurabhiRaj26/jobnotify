'use client';

import React, { useState, useEffect } from 'react';
import Shell from '../../components/layout/Shell';
import ContextHeader from '../../components/layout/ContextHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { UserPreferences, DEFAULT_PREFERENCES } from '../../utils/scoring';

interface WorkModeProps {
    selected: string[];
    onChange: (modes: string[]) => void;
}

function WorkModeSelector({ selected, onChange }: WorkModeProps) {
    const toggle = (mode: string) => {
        if (selected.includes(mode)) {
            onChange(selected.filter(m => m !== mode));
        } else {
            onChange([...selected, mode]);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '8px' }}>
            {['Remote', 'Hybrid', 'Onsite'].map((mode) => {
                const isActive = selected.includes(mode);
                return (
                    <button
                        key={mode}
                        onClick={() => toggle(mode)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            border: isActive ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                            backgroundColor: isActive ? 'var(--color-accent)' : 'transparent',
                            color: isActive ? 'white' : 'inherit',
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        {mode}
                    </button>
                );
            })}
        </div>
    );
}

export default function SettingsPage() {
    const [prefs, setPrefs] = useState<UserPreferences>(DEFAULT_PREFERENCES);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('jobTrackerPreferences');
        if (saved) {
            setPrefs({ ...DEFAULT_PREFERENCES, ...JSON.parse(saved) });
        }
        setMounted(true);
    }, []);

    const savePreferences = () => {
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(prefs));
        alert('Preferences saved!');
    };

    if (!mounted) return <Shell appMode><div /></Shell>;

    return (
        <Shell appMode>
            <ContextHeader
                title="Preferences"
                description="Configure your matching engine to find the perfect job."
            />

            <div style={{ maxWidth: '720px', marginTop: 'var(--space-lg)' }}>
                <Card style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)', padding: 'var(--space-lg)' }}>

                    {/* Role Keywords */}
                    <div>
                        <h3 style={labelStyle}>Target Role Keywords</h3>
                        <Input
                            value={prefs.roleKeywords.join(', ')}
                            onChange={(e) => setPrefs({ ...prefs, roleKeywords: e.target.value.split(',').map(s => s.trim()) })}
                            placeholder="e.g. Frontend, React, Java, Backend"
                        />
                        <p style={hintStyle}>Comma-separated. +25 points for title match.</p>
                    </div>

                    {/* Locations (Simple Text Input for now as a robust multi-select) */}
                    <div>
                        <h3 style={labelStyle}>Preferred Locations</h3>
                        <Input
                            value={prefs.preferredLocations.join(', ')}
                            onChange={(e) => setPrefs({ ...prefs, preferredLocations: e.target.value.split(',').map(s => s.trim()) })}
                            placeholder="e.g. Bangalore, Mumbai, Remote"
                        />
                        <p style={hintStyle}>Comma-separated. +15 points for location match.</p>
                    </div>

                    {/* Mode & Experience */}
                    <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                        <div style={{ flex: 1 }}>
                            <h3 style={labelStyle}>Work Mode</h3>
                            <WorkModeSelector
                                selected={prefs.preferredModes}
                                onChange={(modes) => setPrefs({ ...prefs, preferredModes: modes })}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 style={labelStyle}>Experience Level</h3>
                            <select
                                value={prefs.experienceLevel}
                                onChange={(e) => setPrefs({ ...prefs, experienceLevel: e.target.value })}
                                style={{ ...inputStyle, width: '100%', height: '42px' }}
                            >
                                <option value="">Select Level</option>
                                <option value="Fresher">Fresher</option>
                                <option value="0-1 years">0-1 years</option>
                                <option value="1-3 years">1-3 years</option>
                                <option value="3-5 years">3-5 years</option>
                            </select>
                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                        <h3 style={labelStyle}>Key Skills</h3>
                        <Input
                            value={prefs.skills.join(', ')}
                            onChange={(e) => setPrefs({ ...prefs, skills: e.target.value.split(',').map(s => s.trim()) })}
                            placeholder="e.g. React, Python, AWS, Figma"
                        />
                        <p style={hintStyle}>Comma-separated. +15 points for skill overlap.</p>
                    </div>

                    {/* Min Score Slider */}
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <h3 style={labelStyle}>Minimum Match Score</h3>
                            <span style={{ fontWeight: 600, color: 'var(--color-accent)' }}>{prefs.minMatchScore}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={prefs.minMatchScore}
                            onChange={(e) => setPrefs({ ...prefs, minMatchScore: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: 'var(--color-accent)' }}
                        />
                        <p style={hintStyle}>Jobs below this score will be hidden when "Show Matches" is active.</p>
                    </div>

                    {/* Action */}
                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-md)', display: 'flex', justifyContent: 'flex-end' }}>
                        <Button onClick={savePreferences}>Save Preferences</Button>
                    </div>

                </Card>
            </div>
        </Shell>
    );
}

const labelStyle = { fontSize: '16px', fontWeight: 600, marginBottom: '8px' };
const hintStyle = { fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '4px' };
const inputStyle = {
    padding: '10px 12px',
    borderRadius: '4px',
    border: '1px solid var(--color-border)',
    fontSize: '14px',
    backgroundColor: 'white'
};
