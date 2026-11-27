export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  linkedin?: string;
}

// Add verified team member profiles here when ready to publish.
// When empty, the team section on About Us remains hidden.
export const TEAM_MEMBERS: TeamMember[] = [];
