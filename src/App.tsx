import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Calendar,
  Check,
  CreditCard,
  Newspaper,
  Plus,
  Users,
} from 'lucide-react';
import type {
  CommunityPost,
  CommunityTab,
  MemberProfile,
  MobilizationEvent,
  OrgId,
  TabId,
} from './types';
import {
  DEMO_MEMBER,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_DISPATCHES,
  INITIAL_EVENTS,
  MASS_ORGANIZATIONS,
  NEWSLETTER_ISSUES,
} from './data/mockData';
import {
  addGroundReportPost,
  addPostComment,
  toggleEventRsvp,
  toggleIdInList,
  togglePostSolidarity,
} from './utils/appLogic';
import { THEME } from './constants/theme';
import { AuthFlow } from './components/AuthFlow';
import { CpimlFlagMark, OrgEmblem } from './components/BrandAssets';
import { DispatchesView } from './components/DispatchesView';
import { NewsletterView } from './components/NewsletterView';
import { EventsView } from './components/EventsView';
import { CommunityView } from './components/CommunityView';
import { MembershipIdView } from './components/MembershipIdView';

const STORAGE_KEY = 'cpiml_liberation_app_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  member: MemberProfile;
  bookmarkedIds: string[];
  digestSubscribed: boolean;
  events: MobilizationEvent[];
  posts: CommunityPost[];
  followedOrgs: OrgId[];
}

function loadInitialState(): PersistedState {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const fallback: PersistedState = {
    isAuthenticated: autostart,
    member: DEMO_MEMBER,
    bookmarkedIds: ['disp-01'],
    digestSubscribed: false,
    events: INITIAL_EVENTS,
    posts: INITIAL_COMMUNITY_POSTS,
    followedOrgs: ['AISA', 'AICCTU'],
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      isAuthenticated: autostart ? true : Boolean(parsed.isAuthenticated),
      member: parsed.member ?? fallback.member,
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds
        : fallback.bookmarkedIds,
      digestSubscribed: Boolean(parsed.digestSubscribed),
      events: Array.isArray(parsed.events) ? parsed.events : fallback.events,
      posts: Array.isArray(parsed.posts) ? parsed.posts : fallback.posts,
      followedOrgs: Array.isArray(parsed.followedOrgs)
        ? parsed.followedOrgs
        : fallback.followedOrgs,
    };
  } catch {
    return fallback;
  }
}

const NAV_TABS: { id: TabId; label: string; icon: typeof Newspaper }[] = [
  { id: 'dispatches', label: 'Dispatches', icon: Newspaper },
  { id: 'newsletter', label: 'Newsletter', icon: BookOpen },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'id-card', label: 'ID Card', icon: CreditCard },
];

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [activeTab, setActiveTab] = useState<TabId>('dispatches');
  const [communityTab, setCommunityTab] = useState<CommunityTab>('All India');
  const [selectedDispatchId, setSelectedDispatchId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [chromeHidden, setChromeHidden] = useState(false);

  const lastScrollY = useRef(0);
  const toastTimer = useRef<number | null>(null);

  // Persist app state cleanly in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // X-app style collapsible frosted-glass mobile chrome on scroll
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (currentY > 72 && delta > 10) {
        setChromeHidden(true);
      } else if (delta < -6 || currentY <= 40) {
        setChromeHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const handleAuthenticated = (profile: MemberProfile) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      member: profile,
    }));
    setActiveTab('dispatches');
    window.scrollTo({ top: 0, behavior: 'instant' });
    showToast(`Lal Salaam, ${profile.fullName}`);
  };

  const handleSignOut = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    setSelectedDispatchId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    setSelectedDispatchId(null);
    setChromeHidden(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (dispatchId: string) => {
    setState((prev) => {
      const nextIds = toggleIdInList(prev.bookmarkedIds, dispatchId);
      const added = nextIds.includes(dispatchId);
      showToast(added ? 'Saved to Dispatches bookmarks' : 'Removed from bookmarks');
      return { ...prev, bookmarkedIds: nextIds };
    });
  };

  const handleToggleDigest = () => {
    setState((prev) => {
      const next = !prev.digestSubscribed;
      showToast(
        next
          ? 'Subscribed to ML Update & Liberation email digest'
          : 'Email digest paused',
      );
      return { ...prev, digestSubscribed: next };
    });
  };

  const handleToggleRsvp = (eventId: string) => {
    setState((prev) => {
      const nextEvents = toggleEventRsvp(prev.events, eventId);
      const target = nextEvents.find((e) => e.id === eventId);
      if (target) {
        showToast(
          target.attending
            ? `RSVP confirmed: ${target.title}`
            : `RSVP cancelled for ${target.title}`,
        );
      }
      return { ...prev, events: nextEvents };
    });
  };

  const handleToggleSolidarity = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: togglePostSolidarity(prev.posts, postId),
    }));
  };

  const handleToggleFollowOrg = (orgId: OrgId) => {
    setState((prev) => {
      const nextOrgs = toggleIdInList(prev.followedOrgs, orgId) as OrgId[];
      const following = nextOrgs.includes(orgId);
      showToast(
        following ? `Following ${orgId} updates` : `Unfollowed ${orgId}`,
      );
      return { ...prev, followedOrgs: nextOrgs };
    });
  };

  const handleCreatePost = (params: {
    content: string;
    stream: Exclude<CommunityTab, 'Affiliated Orgs'>;
    orgId?: OrgId;
  }) => {
    setState((prev) => ({
      ...prev,
      posts: addGroundReportPost(prev.posts, {
        content: params.content,
        authorName: prev.member.fullName,
        unitBadge: params.orgId
          ? `${params.orgId} · ${prev.member.districtUnit}`
          : prev.member.districtUnit,
        state: prev.member.state,
        stream: params.stream,
        orgId: params.orgId,
      }),
    }));
    showToast('Ground report published to Community');
  };

  const handleAddComment = (postId: string, content: string) => {
    setState((prev) => ({
      ...prev,
      posts: addPostComment(
        prev.posts,
        postId,
        prev.member.fullName,
        prev.member.districtUnit,
        content,
      ),
    }));
    showToast('Solidarity reply posted');
  };

  const handleShare = (title: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(title).catch(() => {});
    }
    showToast('Link copied for sharing');
  };

  const handleWalletAdded = (provider: 'Apple Wallet' | 'Google Wallet') => {
    showToast(`Pass Added to ${provider}`);
  };

  if (!state.isAuthenticated) {
    return <AuthFlow onAuthenticated={handleAuthenticated} />;
  }

  const nextEvent = state.events[0];

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Mobile Sticky Collapsible Frosted-Glass Top Bar (Height 52px) */}
      <motion.header
        animate={{
          y: chromeHidden ? -60 : 0,
          opacity: chromeHidden ? 0 : 1,
        }}
        transition={{ duration: 0.2, ease: THEME.motion.easeOutExpo }}
        className="lg:hidden sticky top-0 z-30 h-[52px] bg-white/88 backdrop-blur-md border-b border-[#E5E5E5] px-4 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={() => handleTabChange('dispatches')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CpimlFlagMark className="w-7 h-5" />
          <span className="font-editorial text-lg font-bold tracking-tight text-[#111111]">
            CPIML Liberation
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('id-card')}
          aria-label="Open Digital Membership Pass"
          className="inline-flex items-center gap-2 h-9 px-3 rounded-full bg-[#C8102E] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>ID Pass</span>
        </button>
      </motion.header>

      {/* Responsive Desktop 3-Column + Full Mobile Content Shell */}
      <div className="max-w-[1320px] mx-auto flex justify-center">
        {/* Desktop Left Navigation Rail */}
        <aside className="hidden lg:flex flex-col justify-between sticky top-0 h-screen w-[248px] shrink-0 px-5 py-6">
          <div>
            <button
              type="button"
              onClick={() => handleTabChange('dispatches')}
              className="flex items-center gap-3 px-2 py-1 text-left cursor-pointer group"
            >
              <CpimlFlagMark className="w-8 h-5.5 shrink-0" />
              <span className="font-editorial text-xl font-bold tracking-tight text-[#111111] whitespace-nowrap">
                CPIML Liberation
              </span>
            </button>

            <nav aria-label="Primary navigation" className="mt-8 space-y-1.5">
              {NAV_TABS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTabChange(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full h-12 px-3.5 rounded-xl flex items-center gap-3.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#C8102E]/8 text-[#C8102E] font-bold'
                        : 'text-[#111111] font-medium hover:bg-[#F7F7F5]'
                    }`}
                  >
                    <Icon
                      className="w-5 h-5 shrink-0"
                      strokeWidth={active ? 2.4 : 1.9}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => {
                setActiveTab('community');
                setComposerOpen(true);
              }}
              className="mt-6 w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>New Ground Report</span>
            </motion.button>
          </div>

          {/* Bottom Member Switcher */}
          <button
            type="button"
            onClick={() => handleTabChange('id-card')}
            aria-label={`Open Digital Membership Pass for ${state.member.fullName}`}
            className="w-full p-3 rounded-2xl border border-[#E5E5E5] bg-[#F7F7F5] hover:border-[#111111]/30 transition-colors text-left cursor-pointer"
          >
            <p className="text-xs font-bold text-[#111111] truncate">
              {state.member.fullName}
            </p>
            <p className="font-code text-[11px] text-[#C8102E] truncate mt-0.5">
              {state.member.membershipId}
            </p>
            <p className="text-[11px] text-[#555555] truncate mt-0.5">
              {state.member.districtUnit}
            </p>
          </button>
        </aside>

        {/* Center Primary Feed / Screen Column */}
        <main className="flex-1 min-w-0 max-w-[740px] lg:border-x border-[#E5E5E5] min-h-screen pb-24 lg:pb-12">
          <AnimatePresence mode="wait">
            {activeTab === 'dispatches' && (
              <motion.div
                key="tab-dispatches"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <DispatchesView
                  dispatches={INITIAL_DISPATCHES}
                  bookmarkedIds={state.bookmarkedIds}
                  onToggleBookmark={handleToggleBookmark}
                  onShare={handleShare}
                  selectedDispatchId={selectedDispatchId}
                  onSelectDispatch={setSelectedDispatchId}
                />
              </motion.div>
            )}

            {activeTab === 'newsletter' && (
              <motion.div
                key="tab-newsletter"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <NewsletterView
                  issues={NEWSLETTER_ISSUES}
                  digestSubscribed={state.digestSubscribed}
                  onToggleDigest={handleToggleDigest}
                  onShare={handleShare}
                />
              </motion.div>
            )}

            {activeTab === 'events' && (
              <motion.div
                key="tab-events"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <EventsView
                  events={state.events}
                  onToggleRsvp={handleToggleRsvp}
                  onShare={handleShare}
                />
              </motion.div>
            )}

            {activeTab === 'community' && (
              <motion.div
                key="tab-community"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <CommunityView
                  posts={state.posts}
                  organizations={MASS_ORGANIZATIONS}
                  followedOrgs={state.followedOrgs}
                  member={state.member}
                  onToggleSolidarity={handleToggleSolidarity}
                  onToggleFollowOrg={handleToggleFollowOrg}
                  onCreatePost={handleCreatePost}
                  onAddComment={handleAddComment}
                  onShare={handleShare}
                  composerOpen={composerOpen}
                  onSetComposerOpen={setComposerOpen}
                  activeTab={communityTab}
                  onSelectTab={setCommunityTab}
                />
              </motion.div>
            )}

            {activeTab === 'id-card' && (
              <motion.div
                key="tab-id-card"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <MembershipIdView
                  member={state.member}
                  onWalletAdded={handleWalletAdded}
                  onSignOut={handleSignOut}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Desktop Right Contextual Rail */}
        <aside className="hidden xl:block sticky top-0 h-screen w-[332px] shrink-0 px-6 py-6 overflow-y-auto space-y-6">
          {/* Quick Digital ID Card Teaser */}
          <div
            className="rounded-2xl p-5 text-white shadow-sm"
            style={{
              background: 'linear-gradient(135deg, #C8102E 0%, #8B0000 100%)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-code text-[10px] tracking-[0.14em] text-white/80">
                2026 DIGITAL PASS
              </span>
              <span className="font-code text-[10px] text-white/90">
                {state.member.status}
              </span>
            </div>
            <p className="font-editorial text-lg font-bold leading-snug">
              {state.member.fullName}
            </p>
            <p className="font-code text-xs text-white/85 mt-1">
              {state.member.membershipId}
            </p>
            <button
              type="button"
              onClick={() => handleTabChange('id-card')}
              className="mt-4 w-full h-10 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Open Full Pass & QR
            </button>
          </div>

          {/* Next Upcoming Mobilization */}
          {nextEvent ? (
            <section className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F5] p-5">
              <p className="font-code text-[11px] tracking-[0.12em] text-[#C8102E] font-semibold">
                NEXT MOBILIZATION · {nextEvent.monthShort} {nextEvent.dayNumber}
              </p>
              <h2 className="font-editorial text-base font-bold text-[#111111] leading-snug mt-1.5">
                {nextEvent.title}
              </h2>
              <p className="text-xs text-[#555555] mt-1.5">
                {nextEvent.location}, {nextEvent.city}
              </p>
              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleRsvp(nextEvent.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    nextEvent.attending
                      ? 'bg-[#C8102E] text-white'
                      : 'bg-[#111111] text-white hover:bg-[#C8102E]'
                  }`}
                >
                  {nextEvent.attending ? <Check className="w-3.5 h-3.5" /> : null}
                  <span>{nextEvent.attending ? 'Attending' : "I'm Attending"}</span>
                </button>
                <span className="font-code text-xs text-[#555555] tabular-nums">
                  {nextEvent.attendeeCount} going
                </span>
              </div>
            </section>
          ) : null}

          {/* Mass Fronts Quick Directory */}
          <section className="border-t border-[#E5E5E5] pt-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-editorial text-base font-bold text-[#111111]">
                Mass Organizations
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCommunityTab('Affiliated Orgs');
                  handleTabChange('community');
                }}
                className="text-xs font-semibold text-[#C8102E] hover:text-[#8B0000] cursor-pointer"
              >
                Directory
              </button>
            </div>
            <div className="space-y-2.5">
              {MASS_ORGANIZATIONS.slice(0, 4).map((org) => {
                const following = state.followedOrgs.includes(org.id);
                return (
                  <div
                    key={org.id}
                    className="flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <OrgEmblem orgId={org.id} size={32} />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#111111] leading-none">
                          {org.shortName}
                        </p>
                        <p className="text-[11px] text-[#555555] truncate mt-0.5">
                          {org.wing}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleFollowOrg(org.id)}
                      className={`h-8 px-3 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                        following
                          ? 'bg-[#111111] text-white'
                          : 'border border-[#E5E5E5] text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {following ? 'Following' : 'Follow'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </aside>
      </div>

      {/* Mobile 5-Tab Frosted-Glass Collapsible Bottom Navigation Bar (Height 64px) */}
      <motion.nav
        aria-label="Mobile bottom navigation"
        animate={{
          y: chromeHidden ? 80 : 0,
          opacity: chromeHidden ? 0 : 1,
        }}
        transition={{ duration: 0.22, ease: THEME.motion.easeOutExpo }}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 backdrop-blur-md border-t border-[#E5E5E5] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
          {NAV_TABS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                aria-current={active ? 'page' : undefined}
                aria-label={item.label}
                className={`relative flex flex-col items-center justify-center min-h-[48px] transition-colors cursor-pointer ${
                  active ? 'text-[#C8102E]' : 'text-[#555555]'
                }`}
              >
                <Icon
                  className="w-[21px] h-[21px]"
                  strokeWidth={active ? 2.4 : 1.8}
                />
                <span className="text-[10px] font-semibold tracking-tight mt-1 whitespace-nowrap">
                  {item.label}
                </span>
                {active ? (
                  <motion.div
                    layoutId="mobile-tab-top-bar"
                    transition={THEME.motion.springSnappy}
                    className="absolute top-0 left-3 right-3 h-0.5 bg-[#C8102E] rounded-full"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* Global Instant Confirmation Toast */}
      <AnimatePresence>
        {toastMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold shadow-lg flex items-center gap-2 whitespace-nowrap max-w-[90vw] truncate"
          >
            <Check className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
