
export interface CertificateData {
  studentName: string;
  candidateId: string;
  courseName: string;
  issueDate: string;
  instructorName: string;
  instructorTitle: string;
  achievementLevel: 'Operative' | 'Specialist' | 'Expert' | 'Commander';
  citation: string;
  certificateId: string;
  verificationHash: string;
  logoUrl?: string;
  signatureUrl?: string;
  companyName: string;
}

export interface AchievementTier {
  name: string;
  color: string;
  accent: string;
  border: string;
}

export const Tiers: Record<string, AchievementTier> = {
  Operative: {
    name: 'FIELD OPERATIVE',
    color: 'text-zinc-400',
    accent: 'bg-zinc-600',
    border: 'border-zinc-800'
  },
  Specialist: {
    name: 'STRIKE SPECIALIST',
    color: 'text-rose-500',
    accent: 'bg-rose-600',
    border: 'border-rose-900/50'
  },
  Expert: {
    name: 'RED TEAM EXPERT',
    color: 'text-red-600',
    accent: 'bg-red-700',
    border: 'border-red-900/50'
  },
  Commander: {
    name: 'DRAGON COMMANDER',
    color: 'text-amber-500',
    accent: 'bg-amber-600',
    border: 'border-amber-900/50'
  }
};
