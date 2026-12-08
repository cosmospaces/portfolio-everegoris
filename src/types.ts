export interface ProjectDecision {
  title: string;
  description: string;
}

export interface FinalDesignItem {
  title: string;
  description: string;
  image: string;
  /** Additional screens belonging to the same module, in presentation order. */
  screens?: string[];
}

export interface WalkthroughItem {
  title: string;
  description: string;
}

export interface ProjectData {
  id: 'clinic' | 'supplier-management' | 'maintenance' | 'studentservice';
  title: string;
  subtitle: string;
  shortDescription: string;
  heroDescription: string;
  categoryTag: string;
  toolsTag: string;
  year: string;
  metadata: {
    duration: string;
    madeIn: string;
    role: string;
    focus: string;
  };
  thumbnail: string;
  heroImage: string;
  context: {
    overview: string;
    items: string[];
  };
  problem: {
    overview: string;
    points: string[];
    summary?: string;
  };
  solution: {
    overview: string;
    points: string[];
  };
  process: {
    overview: string;
    steps: string[];
  };
  decisions: ProjectDecision[];
  walkthrough?: {
    overview: string;
    items: WalkthroughItem[];
  };
  resultsAndReflections: string[];
  finalDesigns: FinalDesignItem[];
}

export interface FocusArea {
  number: string;
  title: string;
  items: string[];
}

export interface PortfolioProfile {
  name: string;
  role: string;
  location: string;
  headline: string;
  subheadline: string;
  bioHeadline: string;
  bioParagraphs: string[];
  focusAreas: FocusArea[];
  contact: {
    email: string;
    viber: string;
    viberNumber: string;
    linkedin: string;
    linkedinDisplay: string;
    github: string;
    githubUsername: string;
    locationText: string;
  };
}
