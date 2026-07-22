export type StylistMilestone = {
  year: string;
  title: string;
  description: string;
};

export type StylistInfluence = {
  name: string;
  description: string;
};

export type StylistProfile = {
  name: string;
  introduction: string;
  statement: string;
  portraitLabel: string;
  brandConnection: string;
  milestones: StylistMilestone[];
  influences: StylistInfluence[];
  relatedJournalSlugs: string[];
};
