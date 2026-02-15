import { Job } from '../data/jobs';

export interface UserPreferences {
    roleKeywords: string[];
    preferredLocations: string[];
    preferredModes: string[]; // 'Remote' | 'Hybrid' | 'Onsite'
    experienceLevel: string;
    skills: string[];
    minMatchScore: number;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
    roleKeywords: [],
    preferredLocations: [],
    preferredModes: [],
    experienceLevel: '',
    skills: [],
    minMatchScore: 40
};

export function calculateMatchScore(job: Job, prefs: UserPreferences): number {
    let score = 0;

    // 1. Role Match (+25 Title, +15 Desc)
    const titleMatch = prefs.roleKeywords.some(keyword =>
        keyword && job.title.toLowerCase().includes(keyword.toLowerCase())
    );
    if (titleMatch) score += 25;

    const descMatch = prefs.roleKeywords.some(keyword =>
        keyword && job.description.toLowerCase().includes(keyword.toLowerCase())
    );
    if (descMatch) score += 15;

    // 2. Location Match (+15)
    // specific check or if pref list is empty (implied 'any' not defined in prompt, assumes strictly matching)
    if (prefs.preferredLocations.some(loc => loc && job.location.toLowerCase().includes(loc.toLowerCase()))) {
        score += 15;
    }

    // 3. Mode Match (+10)
    if (prefs.preferredModes.includes(job.mode)) {
        score += 10;
    }

    // 4. Experience Match (+10)
    // Exact string match as per prompt rules, though usually logic is fuzzy. Prompt says "if job.experience matches experienceLevel"
    if (prefs.experienceLevel && job.experience === prefs.experienceLevel) {
        score += 10;
    }

    // 5. Skill Match (+15 if ANY overlap)
    const hasSkillOverlap = job.skills.some(jobSkill =>
        prefs.skills.some(userSkill =>
            userSkill && jobSkill.toLowerCase().includes(userSkill.toLowerCase())
        )
    );
    if (hasSkillOverlap) score += 15;

    // 6. Recency (+5 if <= 2 days)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 7. Source (+5 if LinkedIn)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100);
}

export function getScoreColor(score: number): string {
    if (score >= 80) return '#10B981'; // Green
    if (score >= 60) return '#F59E0B'; // Amber
    if (score >= 40) return '#6B7280'; // Neutral Grey (using grey as requested "40-59: neutral")
    return '#D1D5DB'; // Subtle Grey (<40)
}
