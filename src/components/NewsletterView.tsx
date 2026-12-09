import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Mail,
  Share2,
  Type,
} from 'lucide-react';
import type { NewsletterIssue, PublicationKind } from '../types';
import { THEME } from '../constants/theme';
import { ResilientImage } from './BrandAssets';

interface NewsletterViewProps {
  issues: NewsletterIssue[];
  digestSubscribed: boolean;
  onToggleDigest: () => void;
  onShare: (title: string) => void;
}

export function NewsletterView({
  issues,
  digestSubscribed,
  onToggleDigest,
  onShare,
}: NewsletterViewProps) {
  const [publication, setPublication] = useState<PublicationKind>('ml-update');
  const [readingIssue, setReadingIssue] = useState<NewsletterIssue | null>(null);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  const filteredIssues = issues.filter((i) => i.publication === publication);
  const featuredIssue = filteredIssues.find((i) => i.featured) ?? filteredIssues[0];
  const archiveIssues = filteredIssues.filter((i) => i.id !== featuredIssue?.id);

  useEffect(() => {
    if (!readingIssue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadingIssue(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingIssue]);

  const readerProseClass =
    fontSize === 'sm'
      ? 'text-[15px] leading-[1.75]'
      : fontSize === 'lg'
        ? 'text-[19px] leading-[1.85]'
        : 'text-[17px] leading-[1.8]';

  return (
    <div className="w-full">
      {/* Header & Swipeable Segmented Publication Toggle */}
      <div className="px-4 sm:px-6 pt-5 pb-1">
        <p className="font-code text-[11px] tracking-[0.14em] text-[#555555]">
          PARTY PUBLICATIONS · READING ROOM
        </p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
          Party Newsletter
        </h1>
      </div>

      <div
        className="grid grid-cols-2 border-b border-[#E5E5E5] mt-2 px-4 sm:px-6"
        role="tablist"
        aria-label="Select publication"
      >
        <button
          type="button"
          role="tab"
          aria-selected={publication === 'ml-update'}
          onClick={() => setPublication('ml-update')}
          className={`relative py-3.5 text-sm transition-colors whitespace-nowrap cursor-pointer ${
            publication === 'ml-update'
              ? 'font-semibold text-[#111111]'
              : 'font-medium text-[#555555] hover:text-[#111111]'
          }`}
        >
          ML Update (Weekly)
          {publication === 'ml-update' ? (
            <motion.div
              layoutId="newsletter-pub-indicator"
              transition={THEME.motion.springSnappy}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
            />
          ) : null}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={publication === 'liberation'}
          onClick={() => setPublication('liberation')}
          className={`relative py-3.5 text-sm transition-colors whitespace-nowrap cursor-pointer ${
            publication === 'liberation'
              ? 'font-semibold text-[#111111]'
              : 'font-medium text-[#555555] hover:text-[#111111]'
          }`}
        >
          Liberation (Monthly)
          {publication === 'liberation' ? (
            <motion.div
              layoutId="newsletter-pub-indicator"
              transition={THEME.motion.springSnappy}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
            />
          ) : null}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={publication}
          initial={{ opacity: 0, x: publication === 'ml-update' ? -14 : 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: publication === 'ml-update' ? 14 : -14 }}
          transition={{ duration: 0.22, ease: THEME.motion.easeOutExpo }}
          className="px-4 sm:px-6 py-6 space-y-8"
        >
          {/* Publication Masthead */}
          <div className="border-y border-[#111111] py-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              {publication === 'ml-update' ? (
                <div className="inline-flex items-center gap-2.5">
                  <span className="bg-[#C8102E] text-white font-ui font-bold text-lg tracking-[0.12em] px-2.5 py-0.5">
                    ML UPDATE
                  </span>
                  <span className="font-code text-[11px] text-[#555555]">
                    WEEKLY NEWSLETTER
                  </span>
                </div>
              ) : (
                <div>
                  <span className="font-editorial text-3xl sm:text-4xl font-bold tracking-[0.06em] text-[#111111] block leading-none">
                    LIBERATION
                  </span>
                  <span className="font-code text-[11px] text-[#C8102E] tracking-[0.14em] mt-1 block">
                    CENTRAL ORGAN OF CPIML · MONTHLY
                  </span>
                </div>
              )}
            </div>
            {featuredIssue ? (
              <p className="font-code text-xs text-[#555555]">
                {featuredIssue.issueNumber} · {featuredIssue.dateLabel}
              </p>
            ) : null}
          </div>

          {/* Featured Current Issue Card */}
          {featuredIssue ? (
            <section
              aria-label="Featured current issue"
              className="rounded-2xl bg-[#F7F7F5] border border-[#E5E5E5] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                {featuredIssue.coverImage ? (
                  <div
                    className={`${
                      publication === 'liberation'
                        ? 'md:col-span-5'
                        : 'md:col-span-6'
                    } bg-white border-b md:border-b-0 md:border-r border-[#E5E5E5]`}
                  >
                    <ResilientImage
                      src={featuredIssue.coverImage}
                      alt={`${featuredIssue.title} cover artwork`}
                      className={`w-full h-full object-cover ${
                        publication === 'liberation'
                          ? 'aspect-[3/4] md:aspect-auto'
                          : 'aspect-[4/3] md:aspect-auto'
                      }`}
                    />
                  </div>
                ) : null}

                <div
                  className={`${
                    publication === 'liberation'
                      ? 'md:col-span-7'
                      : 'md:col-span-6'
                  } p-5 sm:p-6 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-code text-[#C8102E] font-semibold">
                      <span>CURRENT EDITION</span>
                      <span className="text-[#555555]">·</span>
                      <span className="text-[#555555] tabular-nums">
                        {featuredIssue.readTimeMinutes} min read
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl sm:text-[26px] font-bold text-[#111111] leading-snug mt-2.5">
                      {featuredIssue.title}
                    </h2>
                    <p className="text-sm text-[#555555] leading-relaxed mt-2">
                      {featuredIssue.subtitle}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E5E5E5]">
                      <p className="font-code text-[11px] tracking-wider text-[#555555] mb-2.5">
                        IN THIS ISSUE
                      </p>
                      <ul className="space-y-2">
                        {featuredIssue.highlights.map((line, i) => (
                          <li
                            key={i}
                            className="text-xs sm:text-[13px] text-[#111111] flex items-start gap-2.5 leading-snug"
                          >
                            <span className="font-code text-[#C8102E] shrink-0">
                              0{i + 1}.
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => setReadingIssue(featuredIssue)}
                      className="flex-1 h-11 px-5 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Read Issue</span>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={() =>
                        onShare(`${featuredIssue.issueNumber}: ${featuredIssue.title}`)
                      }
                      aria-label={`Share ${featuredIssue.title}`}
                      className="h-11 w-11 rounded-xl border border-[#E5E5E5] bg-white hover:border-[#111111] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Share2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {/* Email Digest Optimistic Toggle Card */}
          <section
            aria-label="Email Digest Subscription"
            className="rounded-2xl border border-[#E5E5E5] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F7F7F5] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#C8102E]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#111111]">
                  Subscribe to Email Digest
                </h3>
                <p className="text-xs text-[#555555] mt-0.5 leading-relaxed">
                  {digestSubscribed
                    ? 'Active: You receive weekly ML Update summaries and monthly Liberation PDFs.'
                    : 'Receive weekly ML Update briefings and Liberation print-edition highlights every Friday.'}
                </p>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              role="switch"
              aria-checked={digestSubscribed}
              onClick={onToggleDigest}
              className={`h-11 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                digestSubscribed
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F7F7F5] border border-[#E5E5E5] text-[#111111] hover:border-[#111111]'
              }`}
            >
              {digestSubscribed ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>Subscribed</span>
                </>
              ) : (
                <span>Enable Digest</span>
              )}
            </motion.button>
          </section>

          {/* Past Editions Archive */}
          <section aria-label="Archive of past editions">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <h3 className="font-editorial text-lg font-bold text-[#111111]">
                Archive Editions
              </h3>
              <span className="font-code text-xs text-[#555555] tabular-nums">
                {archiveIssues.length} {archiveIssues.length === 1 ? 'ISSUE' : 'ISSUES'}
              </span>
            </div>

            <div className="divide-y divide-[#E5E5E5]">
              {archiveIssues.map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setReadingIssue(issue)}
                  className="w-full py-5 text-left flex items-start justify-between gap-4 hover:bg-[#F7F7F5]/60 -mx-2 px-2 rounded-lg transition-colors group cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs">
                      <span className="font-code font-semibold text-[#C8102E]">
                        {issue.issueNumber}
                      </span>
                      <span className="text-[#555555]">·</span>
                      <span className="text-[#555555]">{issue.dateLabel}</span>
                      <span className="text-[#555555]">·</span>
                      <span className="text-[#555555] tabular-nums">
                        {issue.readTimeMinutes} min
                      </span>
                    </div>
                    <h4 className="font-editorial text-lg font-bold text-[#111111] group-hover:text-[#C8102E] transition-colors mt-1.5">
                      {issue.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#555555] mt-1 line-clamp-2">
                      {issue.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#555555] group-hover:text-[#C8102E] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </button>
              ))}
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* Full-Screen Issue Reading Room */}
      <AnimatePresence>
        {readingIssue ? (
          <motion.div
            key={readingIssue.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.26, ease: THEME.motion.easeOutExpo }}
            role="dialog"
            aria-modal="true"
            aria-label={readingIssue.title}
            className="fixed inset-0 z-50 bg-[#F7F7F5] overflow-y-auto"
          >
            <header className="sticky top-0 z-20 bg-[#F7F7F5]/92 backdrop-blur-md border-b border-[#E5E5E5]">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setReadingIssue(null)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#C8102E] min-h-[44px] pr-3 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{readingIssue.publication === 'liberation' ? 'Liberation' : 'ML Update'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center bg-white border border-[#E5E5E5] rounded-lg p-0.5"
                    role="group"
                    aria-label="Issue text size"
                  >
                    <span className="px-1.5 text-[#555555]" aria-hidden="true">
                      <Type className="w-3.5 h-3.5" />
                    </span>
                    {(['sm', 'md', 'lg'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFontSize(sz)}
                        className={`px-2 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                          fontSize === sz
                            ? 'bg-[#111111] text-white'
                            : 'text-[#555555] hover:text-[#111111]'
                        }`}
                      >
                        {sz === 'sm' ? 'S' : sz === 'md' ? 'M' : 'L'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onShare(readingIssue.title)}
                    aria-label="Share issue"
                    className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#111111] hover:bg-white cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </header>

            <article className="max-w-2xl mx-auto px-5 sm:px-6 pt-8 pb-20">
              <div className="text-center border-b border-[#111111] pb-6 mb-8">
                <p className="font-code text-xs tracking-[0.16em] text-[#C8102E]">
                  {readingIssue.issueNumber} · {readingIssue.dateLabel}
                </p>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#111111] mt-3 leading-tight">
                  {readingIssue.leadArticle.heading}
                </h1>
                <p className="text-sm text-[#555555] mt-3">
                  By <span className="font-semibold text-[#111111]">{readingIssue.leadArticle.author}</span>
                </p>
              </div>

              {readingIssue.coverImage ? (
                <div className="mb-8 rounded-xl overflow-hidden border border-[#E5E5E5] bg-white">
                  <ResilientImage
                    src={readingIssue.coverImage}
                    alt={readingIssue.title}
                    className="w-full max-h-[420px] object-cover"
                  />
                </div>
              ) : null}

              <div className={`space-y-5 text-[#111111] ${readerProseClass}`}>
                {readingIssue.leadArticle.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#C8102E]'
                        : ''
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              {readingIssue.leadArticle.pullQuote ? (
                <blockquote className="my-9 py-6 border-y border-[#E5E5E5] text-center">
                  <p className="font-editorial italic text-2xl text-[#111111] leading-snug">
                    “{readingIssue.leadArticle.pullQuote}”
                  </p>
                </blockquote>
              ) : null}

              <div className="mt-10 p-5 rounded-xl bg-white border border-[#E5E5E5]">
                <p className="font-code text-[11px] tracking-wider text-[#555555] mb-3">
                  ALSO IN {readingIssue.issueNumber}
                </p>
                <ul className="space-y-2.5">
                  {readingIssue.highlights.map((item, idx) => (
                    <li key={idx} className="text-sm text-[#111111] flex gap-2.5">
                      <span className="font-code text-[#C8102E]">0{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
