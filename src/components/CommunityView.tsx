import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Flame,
  MessageCircle,
  Plus,
  Send,
  Share2,
  X,
} from 'lucide-react';
import type {
  CommunityPost,
  CommunityTab,
  MassOrganization,
  MemberProfile,
  OrgId,
} from '../types';
import { filterCommunityPosts } from '../utils/appLogic';
import { THEME } from '../constants/theme';
import { OrgEmblem, ResilientImage } from './BrandAssets';

interface CommunityViewProps {
  posts: CommunityPost[];
  organizations: MassOrganization[];
  followedOrgs: OrgId[];
  member: MemberProfile;
  onToggleSolidarity: (postId: string) => void;
  onToggleFollowOrg: (orgId: OrgId) => void;
  onCreatePost: (params: {
    content: string;
    stream: Exclude<CommunityTab, 'Affiliated Orgs'>;
    orgId?: OrgId;
  }) => void;
  onAddComment: (postId: string, content: string) => void;
  onShare: (text: string) => void;
  composerOpen: boolean;
  onSetComposerOpen: (open: boolean) => void;
  activeTab: CommunityTab;
  onSelectTab: (tab: CommunityTab) => void;
}

const COMMUNITY_TABS: CommunityTab[] = [
  'All India',
  'My State',
  'Study Groups',
  'Affiliated Orgs',
];

export function CommunityView({
  posts,
  organizations,
  followedOrgs,
  member,
  onToggleSolidarity,
  onToggleFollowOrg,
  onCreatePost,
  onAddComment,
  onShare,
  composerOpen,
  onSetComposerOpen,
  activeTab,
  onSelectTab,
}: CommunityViewProps) {
  const [selectedOrgFilter, setSelectedOrgFilter] = useState<OrgId | null>(null);
  const [activeThreadPostId, setActiveThreadPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Composer state
  const [draftContent, setDraftContent] = useState('');
  const [draftStream, setDraftStream] =
    useState<Exclude<CommunityTab, 'Affiliated Orgs'>>('My State');
  const [draftOrg, setDraftOrg] = useState<OrgId | ''>(member.affiliatedOrgs[0] ?? '');
  const [draftError, setDraftError] = useState<string | null>(null);

  const visiblePosts = filterCommunityPosts(
    posts,
    activeTab,
    member.state,
    selectedOrgFilter,
  );

  const activeThreadPost =
    posts.find((p) => p.id === activeThreadPostId) ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (composerOpen) onSetComposerOpen(false);
        if (activeThreadPostId) setActiveThreadPostId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [composerOpen, activeThreadPostId, onSetComposerOpen]);

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftContent.trim().length < 6) {
      setDraftError('Write at least 6 characters for your ground report.');
      return;
    }
    onCreatePost({
      content: draftContent.trim(),
      stream: draftStream,
      orgId: draftOrg || undefined,
    });
    setDraftContent('');
    setDraftError(null);
    onSetComposerOpen(false);
    setSelectedOrgFilter(null);
    if (activeTab === 'Affiliated Orgs') {
      onSelectTab('All India');
    }
  };

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThreadPost || !replyText.trim()) return;
    onAddComment(activeThreadPost.id, replyText.trim());
    setReplyText('');
  };

  const handleFilterByOrg = (orgId: OrgId) => {
    setSelectedOrgFilter(orgId);
    onSelectTab('All India');
  };

  return (
    <div className="w-full relative">
      {/* Header */}
      <div className="px-4 sm:px-6 pt-5 pb-2 flex items-end justify-between gap-4">
        <div>
          <p className="font-code text-[11px] tracking-[0.14em] text-[#555555]">
            COMRADES · SOLIDARITY & MASS FRONTS
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
            Community
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onSetComposerOpen(true)}
          className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Ground Report</span>
        </button>
      </div>

      {/* 4 Swipeable / Clickable Tabs with Live Red Underline */}
      <div
        className="border-b border-[#E5E5E5] px-4 sm:px-6 overflow-x-auto no-scrollbar"
        role="tablist"
        aria-label="Community streams"
      >
        <div className="flex items-center gap-5 min-w-max">
          {COMMUNITY_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onSelectTab(tab);
                  if (tab === 'Affiliated Orgs') setSelectedOrgFilter(null);
                }}
                className={`relative py-3 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'font-semibold text-[#111111]'
                    : 'font-medium text-[#555555] hover:text-[#111111]'
                }`}
              >
                {tab === 'My State' ? `My State (${member.state})` : tab}
                {isActive ? (
                  <motion.div
                    layoutId="community-tab-underline"
                    transition={THEME.motion.springSnappy}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Mass Organization Feed Filter Banner */}
      {selectedOrgFilter && activeTab !== 'Affiliated Orgs' ? (
        <div className="px-4 sm:px-6 py-2.5 bg-[#F7F7F5] border-b border-[#E5E5E5] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs">
            <OrgEmblem orgId={selectedOrgFilter} size={24} />
            <span className="text-[#111111] font-medium">
              Showing ground reports tagged{' '}
              <strong className="font-code text-[#C8102E]">
                {selectedOrgFilter}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedOrgFilter(null)}
            className="text-xs font-semibold text-[#111111] hover:text-[#C8102E] min-h-[36px] px-2 cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        {activeTab === 'Affiliated Orgs' ? (
          /* Affiliated Mass Organizations Hub (8 Fronts Grid) */
          <motion.section
            key="affiliated-orgs"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Affiliated Mass Organizations Directory"
            className="px-4 sm:px-6 py-6"
          >
            <div className="mb-5">
              <h2 className="font-editorial text-xl font-bold text-[#111111]">
                Affiliated Mass Organizations
              </h2>
              <p className="text-sm text-[#555555] mt-1">
                Follow CPIML’s eight mass fronts across campuses, workplaces, rural
                blocks, courts, and cultural forums.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {organizations.map((org) => {
                const isFollowing = followedOrgs.includes(org.id);
                return (
                  <article
                    key={org.id}
                    className="rounded-2xl border border-[#E5E5E5] bg-white p-4 sm:p-5 flex flex-col justify-between hover:border-[#111111]/30 transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <OrgEmblem orgId={org.id} size={42} />
                          <div className="min-w-0">
                            <h3 className="text-base font-bold text-[#111111] leading-tight">
                              {org.shortName}
                            </h3>
                            <p className="text-xs text-[#C8102E] font-medium truncate">
                              {org.wing}
                            </p>
                          </div>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.93 }}
                          type="button"
                          onClick={() => onToggleFollowOrg(org.id)}
                          aria-pressed={isFollowing}
                          aria-label={
                            isFollowing
                              ? `Unfollow ${org.shortName}`
                              : `Follow ${org.shortName}`
                          }
                          className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isFollowing
                              ? 'bg-[#111111] text-white'
                              : 'bg-[#F7F7F5] border border-[#E5E5E5] text-[#111111] hover:border-[#C8102E] hover:text-[#C8102E]'
                          }`}
                        >
                          {isFollowing ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#C8102E]" />
                              <span>Following</span>
                            </>
                          ) : (
                            <span>Follow</span>
                          )}
                        </motion.button>
                      </div>

                      <p className="text-xs font-semibold text-[#111111] mt-3">
                        {org.fullName}
                      </p>
                      <p className="text-xs text-[#555555] leading-relaxed mt-1">
                        {org.description}
                      </p>

                      <div className="mt-3 pt-3 border-t border-[#E5E5E5]">
                        <p className="text-[11px] font-code text-[#555555] mb-1">
                          RECENT UPDATE · EST. {org.founded} · {org.membersCount}
                        </p>
                        <p className="text-xs text-[#111111] leading-snug">
                          {org.recentUpdate}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleFilterByOrg(org.id)}
                      className="mt-4 w-full h-10 rounded-xl bg-[#F7F7F5] hover:bg-[#111111] hover:text-white text-xs font-semibold text-[#111111] transition-colors cursor-pointer"
                    >
                      Filter Community Posts by {org.shortName}
                    </button>
                  </article>
                );
              })}
            </div>
          </motion.section>
        ) : (
          /* X-App Style Micro-Blogging Ground Reports Feed */
          <motion.section
            key={`${activeTab}-${selectedOrgFilter ?? 'all'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Community ground reports feed"
          >
            {visiblePosts.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="font-editorial text-xl font-bold text-[#111111]">
                  No ground reports here yet
                </p>
                <p className="text-sm text-[#555555] mt-1.5 max-w-sm mx-auto">
                  Share an update from your branch, campus, workplace, or study
                  circle to kick off discussion.
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  {selectedOrgFilter ? (
                    <button
                      type="button"
                      onClick={() => setSelectedOrgFilter(null)}
                      className="px-4 py-2.5 rounded-xl border border-[#E5E5E5] text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer"
                    >
                      Show All Posts
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => onSetComposerOpen(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#C8102E] text-white text-xs font-semibold hover:bg-[#8B0000] cursor-pointer"
                  >
                    Post Ground Report
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#E5E5E5]">
                {visiblePosts.map((post) => (
                  <article
                    key={post.id}
                    className="px-4 sm:px-6 py-5 hover:bg-[#F7F7F5]/45 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Comrade Avatar Monogram */}
                      <div className="w-10 h-10 rounded-full bg-[#111111] text-white font-code text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                        {post.authorInitials}
                      </div>

                      <div className="min-w-0 flex-1">
                        {/* Unboxed Metadata Header (Zero Static Pills) */}
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-[#111111]">
                            {post.authorName}
                          </span>
                          <span className="text-xs font-medium text-[#C8102E]">
                            {post.unitBadge}
                          </span>
                          <span className="text-xs text-[#555555]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-[#555555]">
                            {post.timestamp}
                          </span>
                        </div>

                        <p className="text-[15px] text-[#111111] leading-relaxed mt-2 whitespace-pre-line">
                          {post.content}
                        </p>

                        {post.imageUrl ? (
                          <div className="mt-3.5 overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F5]">
                            <ResilientImage
                              src={post.imageUrl}
                              alt={post.imageAlt ?? `Ground report photo by ${post.authorName}`}
                              className="w-full aspect-[16/9] object-cover"
                            />
                          </div>
                        ) : null}

                        {/* Clean Action Bar: Solidarity, Discuss, Share */}
                        <div className="mt-3.5 flex items-center gap-6">
                          <motion.button
                            whileTap={{ scale: 0.84 }}
                            type="button"
                            onClick={() => onToggleSolidarity(post.id)}
                            aria-pressed={post.hasSolidarity}
                            aria-label={`Solidarity with ${post.authorName}'s post (${post.solidarityCount})`}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold min-h-[40px] pr-2 transition-colors cursor-pointer ${
                              post.hasSolidarity
                                ? 'text-[#C8102E]'
                                : 'text-[#555555] hover:text-[#C8102E]'
                            }`}
                          >
                            <motion.span
                              key={post.hasSolidarity ? 'active' : 'idle'}
                              initial={{ scale: 0.7 }}
                              animate={{ scale: 1 }}
                              transition={THEME.motion.springSnappy}
                            >
                              <Flame
                                className="w-4 h-4"
                                fill={post.hasSolidarity ? 'currentColor' : 'none'}
                              />
                            </motion.span>
                            <span className="tabular-nums">
                              Solidarity · {post.solidarityCount}
                            </span>
                          </motion.button>

                          <button
                            type="button"
                            onClick={() => setActiveThreadPostId(post.id)}
                            aria-label={`Discuss ${post.authorName}'s post (${post.comments.length} replies)`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] min-h-[40px] px-1 transition-colors cursor-pointer"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span className="tabular-nums">
                              Discuss · {post.comments.length}
                            </span>
                          </button>

                          <motion.button
                            whileTap={{ scale: 0.88 }}
                            type="button"
                            onClick={() =>
                              onShare(`Ground report by ${post.authorName}: ${post.content.slice(0, 72)}...`)
                            }
                            aria-label={`Share ${post.authorName}'s post`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] min-h-[40px] px-1 transition-colors cursor-pointer"
                          >
                            <Share2 className="w-4 h-4" />
                            <span>Share</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Mobile Floating Action Button (+) in Communist Red */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        type="button"
        onClick={() => onSetComposerOpen(true)}
        aria-label="New Ground Report"
        className="sm:hidden fixed right-4 bottom-20 z-30 w-14 h-14 rounded-full bg-[#C8102E] text-white shadow-lg shadow-[#C8102E]/30 flex items-center justify-center cursor-pointer"
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      {/* Velocity-Sensitive Bottom Sheet: New Ground Report Composer */}
      <AnimatePresence>
        {composerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) onSetComposerOpen(false);
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={THEME.motion.springGentle}
              role="dialog"
              aria-modal="true"
              aria-label="New Ground Report Composer"
              className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-[#E5E5E5] overflow-hidden shadow-2xl"
            >
              {/* Drag Handle */}
              <div className="sm:hidden w-10 h-1.5 bg-[#E5E5E5] rounded-full mx-auto mt-3" />

              <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-lg font-bold text-[#111111]">
                    New Ground Report
                  </h2>
                  <p className="text-xs text-[#555555]">
                    Posting as {member.fullName} · {member.districtUnit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSetComposerOpen(false)}
                  aria-label="Close composer"
                  className="w-10 h-10 rounded-full hover:bg-[#F7F7F5] flex items-center justify-center text-[#555555] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitPost} className="p-5 space-y-4">
                <div>
                  <label
                    htmlFor="ground-report-body"
                    className="sr-only"
                  >
                    Ground report update
                  </label>
                  <textarea
                    id="ground-report-body"
                    rows={4}
                    value={draftContent}
                    onChange={(e) => {
                      setDraftContent(e.target.value);
                      setDraftError(null);
                    }}
                    placeholder="Share a rally update, campus study circle note, or local unit ground report..."
                    className="w-full p-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm text-[#111111] resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="composer-stream"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Stream
                    </label>
                    <select
                      id="composer-stream"
                      value={draftStream}
                      onChange={(e) =>
                        setDraftStream(
                          e.target.value as Exclude<CommunityTab, 'Affiliated Orgs'>,
                        )
                      }
                      className="w-full h-11 px-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] text-xs font-medium text-[#111111]"
                    >
                      <option value="My State">My State ({member.state})</option>
                      <option value="All India">All India</option>
                      <option value="Study Groups">Study Groups</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="composer-org"
                      className="block text-xs font-semibold text-[#111111] mb-1"
                    >
                      Mass Front (Optional)
                    </label>
                    <select
                      id="composer-org"
                      value={draftOrg}
                      onChange={(e) => setDraftOrg(e.target.value as OrgId | '')}
                      className="w-full h-11 px-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] text-xs font-medium text-[#111111]"
                    >
                      <option value="">Party Unit Only</option>
                      {organizations.map((org) => (
                        <option key={org.id} value={org.id}>
                          {org.shortName} — {org.wing}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {draftError ? (
                  <p role="alert" className="text-xs font-medium text-[#C8102E]">
                    {draftError}
                  </p>
                ) : null}

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSetComposerOpen(false)}
                    className="h-11 px-4 rounded-xl border border-[#E5E5E5] text-xs font-semibold text-[#555555] hover:text-[#111111] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publish Report</span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Discussion Thread Bottom Sheet */}
      <AnimatePresence>
        {activeThreadPost ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveThreadPostId(null);
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={THEME.motion.springGentle}
              role="dialog"
              aria-modal="true"
              aria-label="Discussion thread"
              className="w-full sm:max-w-lg max-h-[85vh] bg-white rounded-t-3xl sm:rounded-2xl border border-[#E5E5E5] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="sm:hidden w-10 h-1.5 bg-[#E5E5E5] rounded-full mx-auto mt-3" />
              <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
                <h2 className="font-editorial text-lg font-bold text-[#111111]">
                  Solidarity Discussion ({activeThreadPost.comments.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveThreadPostId(null)}
                  aria-label="Close discussion"
                  className="w-10 h-10 rounded-full hover:bg-[#F7F7F5] flex items-center justify-center text-[#555555] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-4 flex-1">
                <div className="pb-4 border-b border-[#E5E5E5]">
                  <p className="text-xs font-bold text-[#111111]">
                    {activeThreadPost.authorName}{' '}
                    <span className="font-normal text-[#C8102E]">
                      · {activeThreadPost.unitBadge}
                    </span>
                  </p>
                  <p className="text-sm text-[#111111] leading-relaxed mt-1.5">
                    {activeThreadPost.content}
                  </p>
                </div>

                {activeThreadPost.comments.length === 0 ? (
                  <p className="text-xs text-[#555555] py-4 text-center">
                    No replies yet. Be the first comrade to respond.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {activeThreadPost.comments.map((c) => (
                      <div key={c.id} className="p-3.5 rounded-xl bg-[#F7F7F5]">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#111111]">
                            {c.authorName}
                          </span>
                          <span className="text-[#555555]">{c.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-[#555555]">{c.unit}</p>
                        <p className="text-sm text-[#111111] mt-1.5 leading-snug">
                          {c.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmitReply}
                className="p-4 border-t border-[#E5E5E5] bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a solidarity reply..."
                  aria-label="Write a solidarity reply"
                  className="flex-1 h-11 px-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="h-11 px-4 rounded-xl bg-[#C8102E] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                >
                  Reply
                </button>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
