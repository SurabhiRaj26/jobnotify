'use client';

import React from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';

interface FilterBarProps {
    filters: any;
    setFilters: (f: any) => void;
}

export default function FilterBar({ filters, setFilters }: FilterBarProps) {
    const handleChange = (key: string, value: string) => {
        setFilters({ ...filters, [key]: value });
    };

    return (
        <Card style={{ padding: 'var(--space-sm)', display: 'flex', gap: 'var(--space-sm)', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 2, minWidth: '200px' }}>
                <Input
                    placeholder="Search roles, companies..."
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                />
            </div>

            <select style={selectStyle} value={filters.location} onChange={(e) => handleChange('location', e.target.value)}>
                <option value="">All Locations</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Noida">Noida</option>
                <option value="Chennai">Chennai</option>
                <option value="Remote">Remote</option>
            </select>

            <select style={selectStyle} value={filters.mode} onChange={(e) => handleChange('mode', e.target.value)}>
                <option value="">All Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
            </select>

            <select style={selectStyle} value={filters.experience} onChange={(e) => handleChange('experience', e.target.value)}>
                <option value="">All Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-1 years">0-1 years</option>
                <option value="1-3 years">1-3 years</option>
                <option value="3-5 years">3-5 years</option>
            </select>

            <select style={selectStyle} value={filters.source} onChange={(e) => handleChange('source', e.target.value)}>
                <option value="">All Sources</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="Indeed">Indeed</option>
            </select>

            <select style={selectStyle} value={filters.status} onChange={(e) => handleChange('status', e.target.value)}>
                <option value="">All Statuses</option>
                <option value="Not Applied">Not Applied</option>
                <option value="Applied">Applied</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
            </select>

            <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: 'var(--space-sm)', marginLeft: 'auto' }}>
                <select style={{ ...selectStyle, border: 'none', fontWeight: 600 }} value={filters.sort} onChange={(e) => handleChange('sort', e.target.value)}>
                    <option value="latest">Sort: Latest</option>
                    <option value="score">Sort: Match Score</option>
                    <option value="salary">Sort: Salary (High-Low)</option>
                </select>
            </div>
        </Card>
    );
}

const selectStyle = {
    padding: '10px 12px',
    borderRadius: '4px',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--bg-card)',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    outline: 'none',
    cursor: 'pointer'
};
