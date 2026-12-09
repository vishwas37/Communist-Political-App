import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Check,
  CheckCircle2,
  LogOut,
  RotateCw,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import type { MemberProfile } from '../types';
import { THEME } from '../constants/theme';
import {
  CpimlEmblemWatermark,
  CpimlFlagMark,
  MembershipQRCode,
  ResilientImage,
} from './BrandAssets';
import { ComradeLoader } from './ComradeLoader';

interface MembershipIdViewProps {
  member: MemberProfile;
  onWalletAdded: (provider: 'Apple Wallet' | 'Google Wallet') => void;
  onSignOut: () => void;
}

type WalletProvider = 'Apple Wallet' | 'Google Wallet';

export function MembershipIdView({
  member,
  onWalletAdded,
  onSignOut,
}: MembershipIdViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [walletSheetProvider, setWalletSheetProvider] =
    useState<WalletProvider | null>(null);
  const [walletSaving, setWalletSaving] = useState(false);
  const [addedProviders, setAddedProviders] = useState<WalletProvider[]>([]);

  // 3D spring-physics tilt on pointer movement over the pass
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 26,
  });
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 26,
  });
  const shimmerTranslateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-40, 40]), {
    stiffness: 180,
    damping: 28,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleConfirmWalletAdd = () => {
    if (!walletSheetProvider || walletSaving) return;
    setWalletSaving(true);
    const provider = walletSheetProvider;
    window.setTimeout(() => {
      setWalletSaving(false);
      setAddedProviders((prev) =>
        prev.includes(provider) ? prev : [...prev, provider],
      );
      setWalletSheetProvider(null);
      onWalletAdded(provider);
    }, 800);
  };

  return (
    <div className="w-full px-4 sm:px-6 pt-5 pb-12">
      {/* Header */}
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-code text-[11px] tracking-[0.14em] text-[#555555]">
            OFFICIAL DIGITAL CREDENTIAL · 2026
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight mt-1">
            Digital Membership ID
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setIsFlipped((v) => !v)}
          aria-label={isFlipped ? 'Show front of membership card' : 'Flip card to view Party Pledge'}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#C8102E] min-h-[44px] px-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isFlipped ? 'Front' : 'Flip Card'}</span>
        </button>
      </div>

      {/* Flagship 3D Interactive Membership Card */}
      <div className="max-w-lg mx-auto">
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="perspective-1200"
        >
          <motion.div
            style={{
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }}
            className="preserve-3d"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={THEME.motion.springCard}
              onClick={() => {
                mouseX.set(0);
                mouseY.set(0);
                setIsFlipped((v) => !v);
              }}
              role="button"
              tabIndex={0}
              aria-label="Digital CPIML Membership Card. Activate to flip between member details and Party Pledge."
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  mouseX.set(0);
                  mouseY.set(0);
                  setIsFlipped((v) => !v);
                }
              }}
              className="relative w-full min-h-[340px] sm:min-h-[330px] preserve-3d cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-3xl"
            >
            {/* FRONT FACE */}
            <div
              className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden text-white p-6 sm:p-7 flex flex-col justify-between shadow-xl shadow-[#8B0000]/20 border border-white/15"
              style={{
                background:
                  'linear-gradient(135deg, #C8102E 0%, #A50A22 52%, #8B0000 100%)',
              }}
            >
              {/* Subtle GPU-Composited Interactive Shimmer Light */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-12 opacity-20"
                style={{
                  x: shimmerTranslateX,
                  background:
                    'radial-gradient(circle at 50% 22%, rgba(255,255,255,0.6) 0%, transparent 52%)',
                }}
              />

              {/* Watermarked CPIML Emblem SVG */}
              <div className="pointer-events-none absolute -right-10 -bottom-10 text-white opacity-[0.09]">
                <CpimlEmblemWatermark className="w-56 h-56" />
              </div>

              {/* Card Top Row */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-white/12 rounded-lg border border-white/20">
                    <CpimlFlagMark className="w-8 h-5" />
                  </div>
                  <div>
                    <p className="font-editorial text-base font-bold tracking-wide leading-none">
                      CPIML LIBERATION
                    </p>
                    <p className="font-code text-[10px] tracking-[0.16em] text-white/80 mt-1">
                      OFFICIAL PARTY PASS
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 font-code text-[10px] font-semibold tracking-wider text-white bg-black/25 px-2.5 py-1 rounded-md border border-white/15">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                    {member.status} · {member.renewalYear}
                  </span>
                </div>
              </div>

              {/* Card Middle Row: Portrait + Identity */}
              <div className="relative z-10 flex items-center gap-4 my-4">
                <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden border-2 border-white/35 bg-white/10 shrink-0 shadow-md">
                  <ResilientImage
                    src={member.avatarUrl}
                    alt={`Portrait of ${member.fullName}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-tight truncate">
                    {member.fullName}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/90 font-medium mt-0.5 truncate">
                    {member.districtUnit}
                  </p>
                  <p className="font-code text-[11px] text-white/80 mt-1.5 tracking-wide">
                    CPIML · {member.affiliatedOrgs.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Card Bottom Row: Monospace ID + QR Code */}
              <div className="relative z-10 flex items-end justify-between gap-4 pt-3 border-t border-white/20">
                <div className="space-y-1.5 min-w-0">
                  <div>
                    <p className="font-code text-[10px] tracking-[0.14em] text-white/70">
                      MEMBERSHIP ID
                    </p>
                    <p className="font-code text-sm sm:text-base font-semibold tracking-wider text-white">
                      {member.membershipId}
                    </p>
                  </div>
                  <p className="font-code text-[11px] text-white/80">
                    MEMBER SINCE {member.memberSince} · TAP CARD TO FLIP
                  </p>
                </div>

                <div className="shrink-0">
                  <MembershipQRCode value={member.membershipId} size={76} />
                </div>
              </div>
            </div>

            {/* BACK FACE (180° Y-Axis Flip): Party Pledge & Emergency Contact */}
            <div
              className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl overflow-hidden text-white p-6 sm:p-7 flex flex-col justify-between shadow-xl border border-white/10"
              style={{
                background:
                  'linear-gradient(145deg, #161616 0%, #111111 65%, #24070B 100%)',
              }}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <span className="font-code text-[11px] tracking-[0.16em] text-[#C8102E] font-semibold">
                  PARTY PLEDGE & UNIT VERIFICATION
                </span>
                <span className="font-code text-[11px] text-white/65">
                  {member.membershipId}
                </span>
              </div>

              <div className="my-auto py-3">
                <p className="font-editorial italic text-base sm:text-lg text-white/95 leading-relaxed">
                  “I pledge to uphold the Constitution and Programme of the
                  Communist Party of India (Marxist-Leninist) Liberation, stand
                  resolutely with working people against exploitation and caste
                  oppression, and defend democratic rights in all circumstances.”
                </p>
              </div>

              <div className="pt-3.5 border-t border-white/15 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/60">Branch Secretariat</span>
                  <span className="text-white/95 font-medium text-right">
                    {member.branchSecretary}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white/60">Emergency Unit Contact</span>
                  <span className="font-code text-[11px] text-white/95 text-right">
                    {member.emergencyUnitContact}
                  </span>
                </div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Official-Styled Apple Wallet & Google Wallet Buttons */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setWalletSheetProvider('Apple Wallet')}
            className="h-12 px-5 rounded-full bg-[#111111] hover:bg-[#222222] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Wallet className="w-4 h-4 text-[#C8102E]" />
            <span>
              {addedProviders.includes('Apple Wallet')
                ? 'Added to Apple Wallet'
                : 'Add to Apple Wallet'}
            </span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setWalletSheetProvider('Google Wallet')}
            className="h-12 px-5 rounded-full bg-white hover:bg-[#F7F7F5] text-[#111111] border border-[#111111] text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Smartphone className="w-4 h-4 text-[#C8102E]" />
            <span>
              {addedProviders.includes('Google Wallet')
                ? 'Saved to Google Wallet'
                : 'Add to Google Wallet'}
            </span>
          </motion.button>
        </div>

        {/* Member Credentials & Settings Details */}
        <section
          aria-label="Member profile and unit settings"
          className="mt-8 rounded-2xl border border-[#E5E5E5] bg-[#F7F7F5]/65 divide-y divide-[#E5E5E5]"
        >
          <div className="p-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-code text-[11px] tracking-wider text-[#555555]">
                UNIT RECORD
              </p>
              <p className="text-sm font-semibold text-[#111111] mt-0.5">
                {member.districtUnit}, {member.state}
              </p>
            </div>
            <ShieldCheck className="w-5 h-5 text-[#C8102E] shrink-0" />
          </div>

          <div className="p-5 grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[#555555] block">Affiliated Mass Fronts</span>
              <span className="font-semibold text-[#111111] mt-1 block">
                {member.affiliatedOrgs.join(', ')}
              </span>
            </div>
            <div>
              <span className="text-[#555555] block">Session Mode</span>
              <span className="font-semibold text-[#111111] mt-1 block">
                {member.isGuest ? 'Guest Preview (Demo Pass)' : 'Verified Member'}
              </span>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <span className="text-xs text-[#555555]">
              Switch account or register a new unit member
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-[#E5E5E5] bg-white hover:border-[#C8102E] hover:text-[#C8102E] text-xs font-semibold text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </section>
      </div>

      {/* Velocity-Sensitive Wallet Pass Preview Bottom Sheet */}
      <AnimatePresence>
        {walletSheetProvider ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget && !walletSaving) {
                setWalletSheetProvider(null);
              }
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={THEME.motion.springGentle}
              role="dialog"
              aria-modal="true"
              aria-label={`${walletSheetProvider} Pass Preview`}
              className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl border border-[#E5E5E5] overflow-hidden shadow-2xl"
            >
              <div className="sm:hidden w-10 h-1.5 bg-[#E5E5E5] rounded-full mx-auto mt-3" />

              <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
                <div>
                  <p className="font-code text-[10px] tracking-wider text-[#555555]">
                    PASS PREVIEW
                  </p>
                  <h2 className="text-base font-bold text-[#111111]">
                    {walletSheetProvider}
                  </h2>
                </div>
                <button
                  type="button"
                  disabled={walletSaving}
                  onClick={() => setWalletSheetProvider(null)}
                  aria-label="Close wallet preview"
                  className="w-10 h-10 rounded-full hover:bg-[#F7F7F5] flex items-center justify-center text-[#555555] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5">
                {walletSaving ? (
                  <div className="py-12 flex flex-col items-center">
                    <ComradeLoader
                      size={48}
                      variant="red"
                      label={`Generating ${walletSheetProvider} pass...`}
                    />
                  </div>
                ) : (
                  <>
                    {/* Compact Wallet Pass Preview Card */}
                    <div
                      className="rounded-2xl p-5 text-white shadow-md"
                      style={{
                        background:
                          'linear-gradient(135deg, #C8102E 0%, #8B0000 100%)',
                      }}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/20">
                        <div className="flex items-center gap-2">
                          <CpimlFlagMark className="w-6 h-4" />
                          <span className="font-editorial text-sm font-bold">
                            CPIML Liberation
                          </span>
                        </div>
                        <span className="font-code text-[10px] text-white/85">
                          {member.renewalYear}
                        </span>
                      </div>

                      <div className="py-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-code text-white/70">
                            COMRADE
                          </p>
                          <p className="text-base font-bold">{member.fullName}</p>
                          <p className="text-xs text-white/85 mt-0.5">
                            {member.districtUnit}
                          </p>
                        </div>
                        <MembershipQRCode value={member.membershipId} size={64} />
                      </div>

                      <p className="font-code text-[11px] text-white/80 pt-2 border-t border-white/20">
                        ID: {member.membershipId}
                      </p>
                    </div>

                    <p className="text-xs text-[#555555] leading-relaxed mt-4">
                      Carry your verified membership pass offline for rapid QR
                      check-in at conferences, rallies, and branch meetings.
                    </p>

                    <div className="mt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setWalletSheetProvider(null)}
                        className="h-11 px-4 rounded-xl border border-[#E5E5E5] text-xs font-semibold text-[#555555] hover:text-[#111111] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={handleConfirmWalletAdd}
                        className="flex-1 h-11 px-4 rounded-xl bg-[#111111] hover:bg-[#C8102E] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        <span>Confirm & Add Pass</span>
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
