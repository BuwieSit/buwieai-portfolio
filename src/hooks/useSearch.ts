import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import bioData from '../data/bio.json';
import type { BioEntry, BioData } from '../types';

const typedBioData = bioData as unknown as BioData;
const allEntries: BioEntry[] = [
  ...typedBioData.roles,
  ...typedBioData.projects,
  ...typedBioData.skills,
  ...typedBioData.extras,
];

export function useSearch() {
  const [query, setQuery] = useState('');

  const fuse = useMemo(() => {
    return new Fuse(allEntries, {
      keys: [
        { name: 'title', weight: 1.0 },
        { name: 'organization', weight: 0.8 },
        { name: 'description', weight: 0.5 },
        { name: 'tags', weight: 0.7 },
        { name: 'type', weight: 0.3 },
      ],
      threshold: 0.3,
      includeMatches: true,
      ignoreLocation: true,
    });
  }, []);

  const results = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    if (!normalizedQuery) return allEntries.map(item => ({ item, matches: [] }));

    // Specific Keyword Overrides for Category View
    if (normalizedQuery === 'projects' || normalizedQuery === 'project') {
      return typedBioData.projects.map(item => ({ item, matches: [] }));
    }
    if (normalizedQuery === 'roles' || normalizedQuery === 'role') {
      return typedBioData.roles.map(item => ({ item, matches: [] }));
    }
    if (normalizedQuery === 'skills' || normalizedQuery === 'skill') {
      return typedBioData.skills.map(item => ({ item, matches: [] }));
    }
    if (normalizedQuery === 'resume' || normalizedQuery === 'cv') {
      return typedBioData.extras.filter(e => e.type === 'resume').map(item => ({ item, matches: [] }));
    }

    return fuse.search(query).map(result => ({
      item: result.item,
      matches: result.matches || []
    }));
  }, [query, fuse]);

  return { query, setQuery, results };
}
