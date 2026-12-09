export type TabId = 'dispatches' | 'newsletter' | 'events' | 'community' | 'id-card';

export type DispatchCategory = 'STATEMENT' | 'PRESS RELEASE' | 'SOLIDARITY' | 'FACT-FINDING';

export interface Dispatch {
  id: string;
  code: string;
  category: DispatchCategory;
  title: string;
  excerpt: string;
  author: string;
  unit: string;
  publishedAt: string;
  readTimeMinutes: number;
  urgent?: boolean;
  imageUrl?: string;
  imageCaption?: string;
  body: string[];
  pullQuote?: string;
}

export type PublicationKind = 'ml-update' | 'liberation';

export interface NewsletterIssue {
  id: string;
  publication: PublicationKind;
  issueNumber: string;
  volumeLabel: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  coverImage?: string;
  readTimeMinutes: number;
  highlights: string[];
  leadArticle: {
    heading: string;
    author: string;
    paragraphs: string[];
    pullQuote?: string;
  };
}

export type EventCategory = 'Rallies' | 'Study Circles' | 'Conventions' | 'Local Unit';

export type OrgId =
  | 'AISA'
  | 'AIPWA'
  | 'RYA'
  | 'AICCTU'
  | 'AIKM'
  | 'AIARLA'
  | 'JSM'
  | 'AILAJ';

export interface MassOrganization {
  id: OrgId;
  shortName: OrgId;
  fullName: string;
  wing: string;
  description: string;
  founded: string;
  membersCount: string;
  recentUpdate: string;
  assetPath: string;
}

export interface MobilizationEvent {
  id: string;
  title: string;
  monthShort: string;
  dayNumber: string;
  dateTimeLabel: string;
  location: string;
  city: string;
  category: EventCategory;
  organizerUnit: string;
  orgId?: OrgId;
  attendeeCount: number;
  attending: boolean;
  description: string;
}

export type CommunityTab = 'All India' | 'My State' | 'Study Groups' | 'Affiliated Orgs';

export interface PostComment {
  id: string;
  authorName: string;
  unit: string;
  timestamp: string;
  content: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorInitials: string;
  unitBadge: string;
  orgId?: OrgId;
  state: string;
  stream: Exclude<CommunityTab, 'Affiliated Orgs'>;
  timestamp: string;
  content: string;
  imageUrl?: string;
  imageAlt?: string;
  solidarityCount: number;
  hasSolidarity: boolean;
  comments: PostComment[];
}

export interface MemberProfile {
  fullName: string;
  membershipId: string;
  state: string;
  districtUnit: string;
  affiliatedOrgs: OrgId[];
  memberSince: string;
  status: string;
  renewalYear: string;
  avatarUrl: string;
  emergencyUnitContact: string;
  branchSecretary: string;
  isGuest: boolean;
}
