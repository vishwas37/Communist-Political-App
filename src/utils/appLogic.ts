import type {
  CommunityPost,
  CommunityTab,
  Dispatch,
  DispatchCategory,
  EventCategory,
  MemberProfile,
  MobilizationEvent,
  OrgId,
} from '../types';
import { ASSET_IMAGES, STATE_UNITS } from '../data/mockData';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateLoginForm(identifier: string, password: string, otpMode: boolean): ValidationResult {
  const trimmedId = identifier.trim();
  if (!trimmedId) {
    return { valid: false, error: 'Enter your Membership ID, phone number, or email.' };
  }
  if (trimmedId.length < 4) {
    return { valid: false, error: 'Identifier must be at least 4 characters.' };
  }
  if (!otpMode) {
    if (!password.trim()) {
      return { valid: false, error: 'Enter your password to continue.' };
    }
    if (password.trim().length < 6) {
      return { valid: false, error: 'Password must be at least 6 characters.' };
    }
  }
  return { valid: true };
}

export interface SignUpFormInput {
  fullName: string;
  phone: string;
  state: string;
  districtUnit: string;
  affiliatedOrgs: OrgId[];
  password: string;
}

export function validateSignUpStep(step: 1 | 2, input: SignUpFormInput): ValidationResult {
  if (step === 1) {
    if (input.fullName.trim().length < 3) {
      return { valid: false, error: 'Enter your full name (at least 3 characters).' };
    }
    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      return { valid: false, error: 'Enter a valid 10-digit mobile number.' };
    }
    if (!input.state || !input.districtUnit) {
      return { valid: false, error: 'Select your State and District Committee unit.' };
    }
    return { valid: true };
  }

  if (input.password.trim().length < 6) {
    return { valid: false, error: 'Choose a password with at least 6 characters.' };
  }
  return { valid: true };
}

export function generateMembershipId(state: string, seedPhone: string): string {
  const code = STATE_UNITS[state]?.code ?? 'IN';
  const digits = seedPhone.replace(/\D/g, '');
  const numericSeed = digits
    .split('')
    .reduce((acc, ch, idx) => acc + Number(ch) * (idx + 7), 4829);
  const serial = String(numericSeed % 90000 + 10000).slice(0, 5);
  return `CPIML-${code}-2026-${serial}`;
}

export function createMemberFromSignUp(input: SignUpFormInput): MemberProfile {
  const formattedName = input.fullName.trim().startsWith('Com.')
    ? input.fullName.trim()
    : `Com. ${input.fullName.trim()}`;

  return {
    fullName: formattedName,
    membershipId: generateMembershipId(input.state, input.phone),
    state: input.state,
    districtUnit: input.districtUnit,
    affiliatedOrgs: input.affiliatedOrgs.length > 0 ? input.affiliatedOrgs : ['AISA'],
    memberSince: '2026',
    status: 'ACTIVE',
    renewalYear: '2026 RENEWED',
    avatarUrl: ASSET_IMAGES.memberAvatar,
    emergencyUnitContact: `${input.state} State Committee Office · +91 11 2321 8910`,
    branchSecretary: `${input.districtUnit} Secretariat`,
    isGuest: false,
  };
}

export function filterDispatches(
  dispatches: Dispatch[],
  category: DispatchCategory | 'ALL' | 'BOOKMARKED',
  bookmarkedIds: string[],
  query = '',
): Dispatch[] {
  const normalizedQuery = query.trim().toLowerCase();
  return dispatches.filter((item) => {
    if (category === 'BOOKMARKED' && !bookmarkedIds.includes(item.id)) {
      return false;
    }
    if (category !== 'ALL' && category !== 'BOOKMARKED' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.excerpt.toLowerCase().includes(normalizedQuery) ||
      item.unit.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function toggleIdInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function filterEvents(
  events: MobilizationEvent[],
  category: EventCategory | 'All',
  orgFilter: OrgId | 'ALL',
): MobilizationEvent[] {
  return events.filter((event) => {
    if (category !== 'All' && event.category !== category) {
      return false;
    }
    if (orgFilter !== 'ALL' && event.orgId !== orgFilter) {
      return false;
    }
    return true;
  });
}

export function toggleEventRsvp(
  events: MobilizationEvent[],
  eventId: string,
): MobilizationEvent[] {
  return events.map((ev) => {
    if (ev.id !== eventId) return ev;
    const nextAttending = !ev.attending;
    return {
      ...ev,
      attending: nextAttending,
      attendeeCount: Math.max(0, ev.attendeeCount + (nextAttending ? 1 : -1)),
    };
  });
}

export function filterCommunityPosts(
  posts: CommunityPost[],
  tab: CommunityTab,
  memberState: string,
  selectedOrg: OrgId | null,
): CommunityPost[] {
  if (selectedOrg) {
    return posts.filter((p) => p.orgId === selectedOrg);
  }
  if (tab === 'All India' || tab === 'Affiliated Orgs') {
    return posts;
  }
  if (tab === 'My State') {
    return posts.filter((p) => p.state.toLowerCase() === memberState.toLowerCase());
  }
  return posts.filter((p) => p.stream === 'Study Groups');
}

export function togglePostSolidarity(
  posts: CommunityPost[],
  postId: string,
): CommunityPost[] {
  return posts.map((post) => {
    if (post.id !== postId) return post;
    const next = !post.hasSolidarity;
    return {
      ...post,
      hasSolidarity: next,
      solidarityCount: Math.max(0, post.solidarityCount + (next ? 1 : -1)),
    };
  });
}

export function addGroundReportPost(
  posts: CommunityPost[],
  params: {
    content: string;
    authorName: string;
    unitBadge: string;
    state: string;
    stream: Exclude<CommunityTab, 'Affiliated Orgs'>;
    orgId?: OrgId;
  },
): CommunityPost[] {
  const trimmed = params.content.trim();
  if (!trimmed) return posts;

  const initials = params.authorName
    .replace(/^Com\.\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'CM';

  const newPost: CommunityPost = {
    id: `post-${Date.now()}`,
    authorName: params.authorName,
    authorInitials: initials,
    unitBadge: params.unitBadge,
    orgId: params.orgId,
    state: params.state,
    stream: params.stream,
    timestamp: 'Just now',
    content: trimmed,
    solidarityCount: 1,
    hasSolidarity: true,
    comments: [],
  };

  return [newPost, ...posts];
}

export function addPostComment(
  posts: CommunityPost[],
  postId: string,
  authorName: string,
  unit: string,
  content: string,
): CommunityPost[] {
  const trimmed = content.trim();
  if (!trimmed) return posts;

  return posts.map((post) => {
    if (post.id !== postId) return post;
    return {
      ...post,
      comments: [
        ...post.comments,
        {
          id: `c-${Date.now()}`,
          authorName,
          unit,
          timestamp: 'Just now',
          content: trimmed,
        },
      ],
    };
  });
}
