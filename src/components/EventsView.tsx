import { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarCheck, Check, MapPin, Share2, Users } from 'lucide-react';
import type { EventCategory, MobilizationEvent, OrgId } from '../types';
import { filterEvents } from '../utils/appLogic';
import { THEME } from '../constants/theme';

interface EventsViewProps {
  events: MobilizationEvent[];
  onToggleRsvp: (eventId: string) => void;
  onShare: (title: string) => void;
}

const EVENT_CATEGORIES: (EventCategory | 'All')[] = [
  'All',
  'Rallies',
  'Study Circles',
  'Conventions',
  'Local Unit',
];

const ORG_FILTERS: (OrgId | 'ALL')[] = ['ALL', 'AICCTU', 'AISA', 'AIPWA', 'RYA', 'JSM'];

export function EventsView({ events, onToggleRsvp, onShare }: EventsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'All'>('All');
  const [selectedOrg, setSelectedOrg] = useState<OrgId | 'ALL'>('ALL');

  const visibleEvents = filterEvents(events, selectedCategory, selectedOrg);
  const attendingCount = events.filter((e) => e.attending).length;

  return (
    <div className="w-full">
      <div className="px-4 sm:px-6 pt-5 pb-3 flex items-end justify-between gap-4">
        <div>
          <p className="font-code text-[11px] tracking-[0.14em] text-[#555555]">
            ACTION CALENDAR · ALL INDIA & LOCAL UNITS
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
            Events & Mobilizations
          </h1>
        </div>
        <span className="font-code text-xs text-[#C8102E] font-semibold whitespace-nowrap shrink-0 tabular-nums">
          {attendingCount} RSVP’D
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="border-b border-[#E5E5E5] px-4 sm:px-6 overflow-x-auto no-scrollbar"
        role="tablist"
        aria-label="Filter events by type"
      >
        <div className="flex items-center gap-5 min-w-max">
          {EVENT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative py-3 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'font-semibold text-[#111111]'
                    : 'font-medium text-[#555555] hover:text-[#111111]'
                }`}
              >
                {cat}
                {active ? (
                  <motion.div
                    layoutId="events-category-underline"
                    transition={THEME.motion.springSnappy}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Organization Filter Controls */}
      <div className="px-4 sm:px-6 py-3 bg-[#F7F7F5]/75 border-b border-[#E5E5E5] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max" role="group" aria-label="Filter events by mass organization">
          <span className="font-code text-[11px] text-[#555555] mr-1">FRONT:</span>
          {ORG_FILTERS.map((org) => {
            const active = selectedOrg === org;
            return (
              <button
                key={org}
                type="button"
                onClick={() => setSelectedOrg(org)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'bg-white border border-[#E5E5E5] text-[#555555] hover:text-[#111111] hover:border-[#111111]'
                }`}
              >
                {org === 'ALL' ? 'All Fronts' : org}
              </button>
            );
          })}
        </div>
      </div>

      {/* Events List */}
      {visibleEvents.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <CalendarCheck className="w-8 h-8 text-[#555555] mx-auto mb-3" />
          <p className="font-editorial text-xl font-bold text-[#111111]">
            No matching mobilizations
          </p>
          <p className="text-sm text-[#555555] mt-1.5">
            No upcoming events match both “{selectedCategory}” and “{selectedOrg}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedOrg('ALL');
            }}
            className="mt-5 px-5 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-[#C8102E] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E5E5E5]">
          {visibleEvents.map((event) => (
            <article
              key={event.id}
              className="px-4 sm:px-6 py-6 flex gap-4 sm:gap-5 hover:bg-[#F7F7F5]/45 transition-colors"
            >
              {/* Swiss-Grid Date Block */}
              <div className="w-16 sm:w-[70px] shrink-0 flex flex-col items-center justify-start pt-0.5">
                <div className="w-full rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] overflow-hidden text-center">
                  <div className="bg-[#C8102E] text-white font-code text-[11px] font-semibold tracking-wider py-1">
                    {event.monthShort}
                  </div>
                  <div className="font-code text-2xl font-semibold text-[#111111] py-2 tabular-nums leading-none">
                    {event.dayNumber}
                  </div>
                </div>
              </div>

              {/* Event Content */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                  <span className="font-code font-semibold text-[#C8102E]">
                    {event.category.toUpperCase()}
                  </span>
                  {event.orgId ? (
                    <>
                      <span className="text-[#555555]">·</span>
                      <span className="font-code font-semibold text-[#111111]">
                        {event.orgId}
                      </span>
                    </>
                  ) : null}
                  <span className="text-[#555555]">·</span>
                  <span className="text-[#555555]">{event.dateTimeLabel}</span>
                </div>

                <h2 className="font-editorial text-xl font-bold text-[#111111] leading-snug mt-1.5">
                  {event.title}
                </h2>

                <p className="text-sm text-[#555555] leading-relaxed mt-2">
                  {event.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#555555]">
                  <span className="inline-flex items-center gap-1.5 text-[#111111] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                    {event.location}, {event.city}
                  </span>
                  <span>Organized by {event.organizerUnit}</span>
                </div>

                {/* Interactive Optimistic RSVP + Attendee Count + Share */}
                <div className="mt-4 pt-3.5 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      type="button"
                      onClick={() => onToggleRsvp(event.id)}
                      aria-pressed={event.attending}
                      aria-label={
                        event.attending
                          ? `Cancel RSVP for ${event.title}`
                          : `RSVP I'm Attending for ${event.title}`
                      }
                      className={`h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                        event.attending
                          ? 'bg-[#C8102E] text-white'
                          : 'bg-[#111111] hover:bg-[#C8102E] text-white'
                      }`}
                    >
                      {event.attending ? (
                        <motion.span
                          initial={{ scale: 0.5 }}
                          animate={{ scale: 1 }}
                          transition={THEME.motion.springSnappy}
                          className="inline-flex items-center"
                        >
                          <Check className="w-4 h-4" />
                        </motion.span>
                      ) : null}
                      <span>{event.attending ? 'Attending' : "I'm Attending"}</span>
                    </motion.button>

                    <span className="inline-flex items-center gap-1.5 text-xs text-[#555555] tabular-nums">
                      <Users className="w-3.5 h-3.5" />
                      <strong className="font-semibold text-[#111111]">
                        {event.attendeeCount.toLocaleString()}
                      </strong>{' '}
                      comrades
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() =>
                      onShare(`${event.title} (${event.monthShort} ${event.dayNumber}, ${event.location})`)
                    }
                    aria-label={`Share ${event.title}`}
                    className="h-10 px-3 rounded-xl border border-[#E5E5E5] hover:border-[#111111] text-xs font-medium text-[#111111] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </motion.button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
