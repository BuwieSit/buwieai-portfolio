export interface BioEntry {
  id: string;
  type: 'role' | 'project' | 'skill' | 'resume';
  title: string;
  organization?: string;
  period?: string;
  description: string;
  url?: string;
  tags?: string[];
}

export interface BioData {
  roles: BioEntry[];
  projects: BioEntry[];
  skills: BioEntry[];
  extras: BioEntry[];
}
