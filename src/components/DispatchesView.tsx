import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  RefreshCw,
  Share2,
  Type,
} from 'lucide-react';
import type { Dispatch, DispatchCategory } from '../types';
import { filterDispatches } from '../utils/appLogic';
import { THEME } from '../constants/theme';
import { ResilientImage } from './BrandAssets';
import { ComradeLoader } from './ComradeLoader';

interface DispatchesViewProps {
  dispatches: Dispatch[];
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onShare: (title: string) => void;
  selectedDispatchId: string | null;
  onSelectDispatch: (id: string | null) => void;
}

const FILTER_OPTIONS: { id: DispatchCategory | 'ALL' | 'BOOKMARKED'; label: string }[] = [
  { id: 'ALL', label: 'All Dispatches' },
  { id: 'STATEMENT', label: 'Statements' },
  { id: 'PRESS RELEASE', label: 'Press Releases' },
  { id: 'FACT-FINDING', label: 'Fact-Finding' },
  { id: 'SOLIDARITY', label: 'Solidarity' },
  { id: 'BOOKMARKED', label: 'Saved' },
];

type ReaderFontSize = 'sm' | 'md' | 'lg';

export function DispatchesView({
  dispatches,
  bookmarkedIds,
  onToggleBookmark,
  onShare,
  selectedDispatchId,
  onSelectDispatch,
}: DispatchesViewProps) {
  const [activeCategory, setActiveCategory] = useState<
    DispatchCategory | 'ALL' | 'BOOKMARKED'
  >('ALL');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [fontSize, setFontSize] = useState<ReaderFontSize>('md');

  const urgentDispatch = dispatches.find((d) => d.urgent) ?? dispatches[0];
  const filteredDispatches = filterDispatches(
    dispatches,
    activeCategory,
    bookmarkedIds,
  );
  const activeDispatch =
    dispatches.find((d) => d.id === selectedDispatchId) ?? null;

  useEffect(() => {
    if (!activeDispatch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectDispatch(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDispatch, onSelectDispatch]);

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    window.setTimeout(() => {
      setIsRefreshing(false);
    }, 850);
  };

  const readerProseClass =
    fontSize === 'sm'
      ? 'text-[15px] leading-[1.75]'
      : fontSize === 'lg'
        ? 'text-[19px] leading-[1.85]'
        : 'text-[17px] leading-[1.8]';

  return (
    <div className="w-full">
      {/* Pinned Urgent Dispatch Banner */}
      {urgentDispatch ? (
        <section aria-label="Urgent Central Committee Dispatch" className="border-b border-[#E5E5E5]">
          <button
            type="button"
            onClick={() => onSelectDispatch(urgentDispatch.id)}
            className="w-full text-left bg-[#111111] hover:bg-[#1C1C1C] text-white px-4 sm:px-6 py-3.5 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
          >
            <div className="min-w-0 flex items-center gap-3">
              <span className="font-code text-[11px] font-semibold tracking-wider text-white bg-[#C8102E] px-2 py-0.5 rounded shrink-0">
                URGENT DISPATCH
              </span>
              <span className="text-xs sm:text-sm font-medium text-white/95 truncate">
                {urgentDispatch.title}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </button>
        </section>
      ) : null}

      {/* Editorial Section Header + Refresh */}
      <div className="px-4 sm:px-6 pt-5 pb-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-code text-[11px] tracking-[0.14em] text-[#555555]">
            CENTRAL COMMITTEE WIRE · DEC 2026
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
            Political Dispatches
          </h1>
        </div>
        <button
          type="button"
          onClick={handleRefresh}
          aria-label="Refresh political dispatches"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555555] hover:text-[#111111] min-h-[44px] px-2.5 rounded-lg hover:bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#C8102E]' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Swipeable / Scrollable Category Filter Tabs */}
      <div
        className="border-b border-[#E5E5E5] px-4 sm:px-6 overflow-x-auto no-scrollbar"
        role="tablist"
        aria-label="Filter dispatches by category"
      >
        <div className="flex items-center gap-5 min-w-max">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeCategory === opt.id;
            const count =
              opt.id === 'BOOKMARKED' ? bookmarkedIds.length : undefined;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(opt.id)}
                className={`relative py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                <span>
                  {opt.label}
                  {count !== undefined && count > 0 ? ` (${count})` : ''}
                </span>
                {isActive ? (
                  <motion.div
                    layoutId="dispatch-filter-underline"
                    transition={THEME.motion.springSnappy}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Elastic Pull-to-Refresh Grok Loader Reveal */}
      <AnimatePresence>
        {isRefreshing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 84 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden flex items-center justify-center border-b border-[#E5E5E5] bg-[#F7F7F5]/60"
          >
            <ComradeLoader size={34} variant="red" label="Fetching latest Central Committee wire..." />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editorial Dispatches Feed */}
      {filteredDispatches.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-editorial text-xl font-semibold text-[#111111]">
            {activeCategory === 'BOOKMARKED'
              ? 'No saved dispatches yet'
              : 'No dispatches in this category'}
          </p>
          <p className="text-sm text-[#555555] mt-2 max-w-sm mx-auto">
            {activeCategory === 'BOOKMARKED'
              ? 'Bookmark statements and fact-finding reports to keep them handy for branch study and reference.'
              : 'Switch back to All Dispatches to browse recent statements and press releases.'}
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-[#C8102E] transition-colors cursor-pointer"
          >
            View All Dispatches
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E5E5E5]">
          {filteredDispatches.map((dispatch, index) => {
            const isLead = index === 0 && activeCategory === 'ALL' && Boolean(dispatch.imageUrl);
            const isBookmarked = bookmarkedIds.includes(dispatch.id);

            return (
              <article
                key={dispatch.id}
                className="px-4 sm:px-6 py-6 hover:bg-[#F7F7F5]/55 transition-colors"
              >
                {/* Clean Unboxed Metadata Line (Zero Static Pills) */}
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className="font-code font-semibold tracking-wider text-[#C8102E]">
                      {dispatch.category}
                    </span>
                    <span className="text-[#555555]" aria-hidden="true">·</span>
                    <span className="font-code text-[#555555]">{dispatch.code}</span>
                    <span className="text-[#555555]" aria-hidden="true">·</span>
                    <span className="text-[#555555]">{dispatch.publishedAt}</span>
                    <span className="text-[#555555]" aria-hidden="true">·</span>
                    <span className="text-[#555555] tabular-nums">
                      {dispatch.readTimeMinutes} min read
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <motion.button
                      whileTap={{ scale: 0.86 }}
                      type="button"
                      onClick={() => onToggleBookmark(dispatch.id)}
                      aria-label={
                        isBookmarked
                          ? `Remove bookmark for ${dispatch.title}`
                          : `Bookmark ${dispatch.title}`
                      }
                      aria-pressed={isBookmarked}
                      className={`min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'text-[#C8102E] bg-[#C8102E]/8'
                          : 'text-[#555555] hover:text-[#111111] hover:bg-[#F7F7F5]'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                      />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.86 }}
                      type="button"
                      onClick={() => onShare(dispatch.title)}
                      aria-label={`Share ${dispatch.title}`}
                      className="min-h-[40px] min-w-[40px] rounded-full flex items-center justify-center text-[#555555] hover:text-[#111111] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Clickable Story Body */}
                <button
                  type="button"
                  onClick={() => onSelectDispatch(dispatch.id)}
                  className="block w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-lg"
                >
                  {isLead && dispatch.imageUrl ? (
                    <div className="mb-4 overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F5]">
                      <ResilientImage
                        src={dispatch.imageUrl}
                        alt={dispatch.title}
                        fallbackTitle={dispatch.category}
                        className="w-full aspect-[16/9] object-cover group-hover:scale-[1.015] transition-transform duration-500"
                      />
                    </div>
                  ) : null}

                  <h2
                    className={`font-editorial font-bold text-[#111111] group-hover:text-[#C8102E] transition-colors tracking-tight ${
                      isLead
                        ? 'text-2xl sm:text-[30px] leading-[1.2]'
                        : 'text-xl sm:text-[22px] leading-[1.28]'
                    }`}
                  >
                    {dispatch.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#555555] leading-relaxed mt-2.5 line-clamp-2">
                    {dispatch.excerpt}
                  </p>

                  <p className="text-xs font-medium text-[#111111] mt-3">
                    {dispatch.author}{' '}
                    <span className="text-[#555555] font-normal">
                      — {dispatch.unit}
                    </span>
                  </p>
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Distraction-Free Full-Screen Article Reader Drawer / Modal */}
      <AnimatePresence>
        {activeDispatch ? (
          <motion.div
            key={activeDispatch.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.26, ease: THEME.motion.easeOutExpo }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 110 || info.velocity.x > 500) {
                onSelectDispatch(null);
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeDispatch.title}
            className="fixed inset-0 z-50 bg-white overflow-y-auto"
          >
            {/* Reader Sticky Frosted Bar */}
            <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-[#E5E5E5]">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectDispatch(null)}
                  aria-label="Back to Dispatches"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#C8102E] min-h-[44px] pr-3 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Dispatches</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {/* Font Size Segmented Control */}
                  <div
                    className="flex items-center bg-[#F7F7F5] border border-[#E5E5E5] rounded-lg p-0.5 mr-1"
                    role="group"
                    aria-label="Reader text size"
                  >
                    <span className="px-1.5 text-[#555555]" aria-hidden="true">
                      <Type className="w-3.5 h-3.5" />
                    </span>
                    {(['sm', 'md', 'lg'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFontSize(sz)}
                        aria-label={`Set text size ${sz}`}
                        aria-pressed={fontSize === sz}
                        className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          fontSize === sz
                            ? 'bg-[#111111] text-white'
                            : 'text-[#555555] hover:text-[#111111]'
                        }`}
                      >
                        {sz === 'sm' ? 'S' : sz === 'md' ? 'M' : 'L'}
                      </button>
                    ))}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    type="button"
                    onClick={() => onToggleBookmark(activeDispatch.id)}
                    aria-label={
                      bookmarkedIds.includes(activeDispatch.id)
                        ? 'Remove bookmark'
                        : 'Bookmark dispatch'
                    }
                    className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      bookmarkedIds.includes(activeDispatch.id)
                        ? 'text-[#C8102E] bg-[#C8102E]/10'
                        : 'text-[#555555] hover:text-[#111111] hover:bg-[#F7F7F5]'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={
                        bookmarkedIds.includes(activeDispatch.id)
                          ? 'currentColor'
                          : 'none'
                      }
                    />
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.88 }}
                    type="button"
                    onClick={() => onShare(activeDispatch.title)}
                    aria-label="Share dispatch"
                    className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#555555] hover:text-[#111111] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </header>

            {/* Editorial Reading Canvas (Optimal 65-75ch Measure) */}
            <article className="max-w-2xl mx-auto px-5 sm:px-6 pt-8 pb-20">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-4">
                <span className="font-code font-semibold tracking-wider text-[#C8102E]">
                  {activeDispatch.category}
                </span>
                <span className="text-[#555555]">·</span>
                <span className="font-code text-[#555555]">{activeDispatch.code}</span>
                <span className="text-[#555555]">·</span>
                <span className="text-[#555555]">{activeDispatch.publishedAt}</span>
                <span className="text-[#555555]">·</span>
                <span className="text-[#555555] tabular-nums">
                  {activeDispatch.readTimeMinutes} min read
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-[40px] font-bold text-[#111111] leading-[1.16] tracking-tight">
                {activeDispatch.title}
              </h1>

              <p className="text-base sm:text-lg text-[#555555] leading-relaxed mt-4">
                {activeDispatch.excerpt}
              </p>

              <div className="mt-6 py-4 border-y border-[#E5E5E5] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#111111] block">
                    {activeDispatch.author}
                  </span>
                  <span className="text-[#555555]">{activeDispatch.unit}</span>
                </div>
                <span className="font-code text-[#555555]">OFFICIAL RELEASE</span>
              </div>

              {activeDispatch.imageUrl ? (
                <figure className="my-7">
                  <div className="overflow-hidden rounded-xl border border-[#E5E5E5]">
                    <ResilientImage
                      src={activeDispatch.imageUrl}
                      alt={activeDispatch.title}
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </div>
                  {activeDispatch.imageCaption ? (
                    <figcaption className="font-editorial italic text-xs text-[#555555] mt-2.5">
                      {activeDispatch.imageCaption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              <div className={`mt-7 space-y-5 text-[#111111] ${readerProseClass}`}>
                {activeDispatch.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#C8102E]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {activeDispatch.pullQuote ? (
                <blockquote className="my-9 py-6 border-y border-[#E5E5E5] text-center">
                  <p className="font-editorial italic text-2xl sm:text-[26px] text-[#111111] leading-snug">
                    “{activeDispatch.pullQuote}”
                  </p>
                </blockquote>
              ) : null}

              <div className="mt-10 pt-6 border-t border-[#E5E5E5] flex items-center justify-between">
                <span className="font-code text-xs text-[#555555]">
                  END OF DISPATCH · {activeDispatch.code}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDispatch(null)}
                  className="text-xs font-semibold text-[#C8102E] hover:text-[#8B0000] min-h-[44px] px-2 cursor-pointer"
                >
                  Return to Feed
                </button>
              </div>
            </article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
