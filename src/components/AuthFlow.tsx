import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import type { MemberProfile, OrgId } from '../types';
import { DEMO_MEMBER, MASS_ORGANIZATIONS, STATE_UNITS } from '../data/mockData';
import {
  createMemberFromSignUp,
  validateLoginForm,
  validateSignUpStep,
} from '../utils/appLogic';
import { THEME } from '../constants/theme';
import { CpimlFlagMark } from './BrandAssets';
import { ComradeLoader } from './ComradeLoader';

interface AuthFlowProps {
  onAuthenticated: (profile: MemberProfile) => void;
  skipSplash?: boolean;
}

type AuthScreen = 'splash' | 'login' | 'signup' | 'submitting';

export function AuthFlow({ onAuthenticated, skipSplash = false }: AuthFlowProps) {
  const [screen, setScreen] = useState<AuthScreen>(skipSplash ? 'login' : 'splash');
  const [submittingMessage, setSubmittingMessage] = useState('Verifying credentials...');

  // Login form state
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpMode, setOtpMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Sign up multi-step form state
  const [signUpStep, setSignUpStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [stateName, setStateName] = useState('Karnataka');
  const [districtUnit, setDistrictUnit] = useState(STATE_UNITS.Karnataka.districts[0]);
  const [selectedOrgs, setSelectedOrgs] = useState<OrgId[]>(['AISA']);
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpError, setSignUpError] = useState<string | null>(null);

  // Splash auto-transition (brief 1.15s kinetic Grok-style reveal)
  useEffect(() => {
    if (screen !== 'splash') return;
    const timer = window.setTimeout(() => {
      setScreen('login');
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [screen]);

  const handleStateChange = (nextState: string) => {
    setStateName(nextState);
    const districts = STATE_UNITS[nextState]?.districts ?? [];
    setDistrictUnit(districts[0] ?? '');
  };

  const toggleOrg = (orgId: OrgId) => {
    setSelectedOrgs((prev) =>
      prev.includes(orgId) ? prev.filter((item) => item !== orgId) : [...prev, orgId],
    );
  };

  const completeWithLoader = (message: string, profile: MemberProfile) => {
    setSubmittingMessage(message);
    setScreen('submitting');
    window.setTimeout(() => {
      onAuthenticated(profile);
    }, 1400);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    const result = validateLoginForm(identifier, password, otpMode);
    if (!result.valid) {
      setLoginError(result.error ?? 'Please check your credentials.');
      return;
    }

    if (otpMode && !otpSent) {
      setOtpSent(true);
      return;
    }

    completeWithLoader('Authenticating Comrade Pass...', {
      ...DEMO_MEMBER,
      isGuest: false,
    });
  };

  const handleDemoFill = () => {
    setIdentifier(DEMO_MEMBER.membershipId);
    setPassword('Liberation2026');
    setOtpMode(false);
    setLoginError(null);
  };

  const handleGuestPreview = () => {
    completeWithLoader('Opening Guest Preview...', {
      ...DEMO_MEMBER,
      isGuest: true,
    });
  };

  const handleSignUpNext = (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError(null);

    if (signUpStep === 1) {
      const check = validateSignUpStep(1, {
        fullName,
        phone,
        state: stateName,
        districtUnit,
        affiliatedOrgs: selectedOrgs,
        password: signUpPassword,
      });
      if (!check.valid) {
        setSignUpError(check.error ?? 'Please complete all required fields.');
        return;
      }
      setSignUpStep(2);
      return;
    }

    const check = validateSignUpStep(2, {
      fullName,
      phone,
      state: stateName,
      districtUnit,
      affiliatedOrgs: selectedOrgs,
      password: signUpPassword,
    });
    if (!check.valid) {
      setSignUpError(check.error ?? 'Please set a valid password.');
      return;
    }

    const newProfile = createMemberFromSignUp({
      fullName,
      phone,
      state: stateName,
      districtUnit,
      affiliatedOrgs: selectedOrgs,
      password: signUpPassword,
    });

    completeWithLoader('Issuing Digital Membership ID...', newProfile);
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col lg:flex-row">
      {/* Desktop Editorial Manifesto Column */}
      <aside className="hidden lg:flex lg:w-[46%] xl:w-[48%] bg-[#C8102E] text-white p-12 xl:p-16 flex-col justify-between relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            background:
              'radial-gradient(circle at 85% 15%, #8B0000 0%, transparent 55%), radial-gradient(circle at 15% 90%, #6D0012 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="p-1.5 bg-white/10 rounded-lg border border-white/15">
            <CpimlFlagMark className="w-9 h-6" />
          </div>
          <div>
            <p className="font-ui text-sm font-semibold tracking-wide text-white">
              CPIML Liberation
            </p>
            <p className="font-code text-[11px] text-white/75 tracking-wider">
              CENTRAL COMMITTEE DIGITAL PLATFORM
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-lg my-auto py-12">
          <p className="font-code text-xs tracking-[0.2em] text-white/80 mb-5">
            ORGANIZE · EDUCATE · AGITATE
          </p>
          <h1 className="font-editorial text-5xl xl:text-[56px] font-bold leading-[1.08] tracking-tight text-white mb-6">
            Dispatches, Solidarity, and Your Digital Party Pass.
          </h1>
          <p className="text-base text-white/85 leading-relaxed max-w-md">
            Read rapid-response Central Committee statements, weekly ML Update and
            monthly Liberation editions, coordinate local unit mobilizations, and
            carry your verified 2026 membership pass.
          </p>
        </div>

        <div className="relative z-10 border-t border-white/20 pt-6 flex items-center justify-between text-xs text-white/75">
          <span>Communist Party of India (Marxist-Leninist) Liberation</span>
          <span className="font-code">EST. 1974 · NEW DELHI</span>
        </div>
      </aside>

      {/* Main Auth / Splash Column */}
      <main className="flex-1 flex flex-col justify-center items-center px-6 py-10 sm:px-10 bg-white relative min-h-screen">
        <AnimatePresence mode="wait">
          {screen === 'splash' && (
            <motion.div
              key="splash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: THEME.motion.easeOutExpo }}
              className="flex flex-col items-center text-center max-w-sm"
            >
              <ComradeLoader size={56} variant="red" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="mt-8 flex flex-col items-center"
              >
                <CpimlFlagMark className="w-12 h-8 mb-4 shadow-sm" />
                <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#111111]">
                  CPIML Liberation
                </h1>
                <p className="font-code text-xs tracking-[0.18em] text-[#555555] mt-2.5">
                  ORGANIZE. EDUCATE. AGITATE.
                </p>
              </motion.div>
              <button
                type="button"
                onClick={() => setScreen('login')}
                className="mt-10 text-xs font-medium text-[#555555] hover:text-[#111111] underline underline-offset-4 min-h-[44px] px-4"
              >
                Continue immediately
              </button>
            </motion.div>
          )}

          {screen === 'submitting' && (
            <motion.div
              key="submitting"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center text-center py-16"
            >
              <ComradeLoader size={54} variant="red" label={submittingMessage} />
              <p className="font-editorial text-lg font-semibold text-[#111111] mt-6">
                Lal Salaam, Comrade
              </p>
              <p className="text-xs text-[#555555] mt-1">
                Synchronizing dispatches, unit calendar, and digital card...
              </p>
            </motion.div>
          )}

          {screen === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: THEME.motion.easeOutExpo }}
              className="w-full max-w-md"
            >
              {/* Mobile Brand Lockup */}
              <div className="flex items-center gap-3 mb-8 lg:hidden">
                <CpimlFlagMark className="w-10 h-7" />
                <div>
                  <span className="font-editorial text-xl font-bold text-[#111111] block leading-none">
                    CPIML Liberation
                  </span>
                  <span className="font-code text-[10px] tracking-[0.16em] text-[#555555]">
                    ORGANIZE. EDUCATE. AGITATE.
                  </span>
                </div>
              </div>

              {/* Clean Segmented Mode Switcher */}
              <div
                className="grid grid-cols-2 border-b border-[#E5E5E5] mb-7"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  className="relative py-3.5 text-sm font-semibold text-[#111111] whitespace-nowrap"
                >
                  Member Sign In
                  <motion.div
                    layoutId="auth-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
                  />
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  onClick={() => {
                    setLoginError(null);
                    setSignUpStep(1);
                    setScreen('signup');
                  }}
                  className="py-3.5 text-sm font-medium text-[#555555] hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  Join the Party
                </button>
              </div>

              <div className="mb-6">
                <h2 className="font-editorial text-3xl font-bold text-[#111111] tracking-tight">
                  Welcome back, Comrade
                </h2>
                <p className="text-sm text-[#555555] mt-1.5">
                  Sign in with your Membership ID, registered phone, or email.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Membership ID, Phone, or Email
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setLoginError(null);
                    }}
                    placeholder="CPIML-KA-2026-04829 or +91 98450..."
                    autoComplete="username"
                    className="w-full h-12 px-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm font-ui text-[#111111] transition-colors"
                  />
                </div>

                {!otpMode ? (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold text-[#111111]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={handleDemoFill}
                        className="text-xs font-medium text-[#C8102E] hover:text-[#8B0000] transition-colors"
                      >
                        Fill demo member
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setLoginError(null);
                        }}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className="w-full h-12 pl-3.5 pr-12 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm text-[#111111] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-1 top-1 h-10 w-10 flex items-center justify-center text-[#555555] hover:text-[#111111]"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5E5] text-xs text-[#555555] leading-relaxed">
                    {otpSent ? (
                      <div className="space-y-2.5">
                        <p className="text-[#111111] font-medium">
                          One-time verification code sent to {identifier}.
                        </p>
                        <input
                          type="text"
                          defaultValue="482910"
                          aria-label="6-digit OTP code"
                          className="w-full h-11 px-3 rounded-lg border border-[#E5E5E5] bg-white font-code text-center text-base tracking-[0.35em] text-[#111111]"
                        />
                      </div>
                    ) : (
                      <span>
                        We will send a 6-digit verification code to your registered mobile
                        number or branch email.
                      </span>
                    )}
                  </div>
                )}

                {loginError ? (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-[#C8102E]/8 border border-[#C8102E]/25 text-xs font-medium text-[#C8102E]"
                  >
                    {loginError}
                  </div>
                ) : null}

                <motion.button
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {otpMode
                      ? otpSent
                        ? 'Verify OTP & Sign In'
                        : 'Send Verification Code'
                      : 'Sign In to Liberation'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={() => {
                    setOtpMode((v) => !v);
                    setOtpSent(false);
                    setLoginError(null);
                  }}
                  className="w-full h-11 rounded-xl border border-[#E5E5E5] hover:border-[#111111] text-sm font-medium text-[#111111] transition-colors cursor-pointer"
                >
                  {otpMode ? 'Sign in with Password instead' : 'Continue with OTP'}
                </button>
              </form>

              <div className="mt-7 pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleGuestPreview}
                  className="text-sm font-medium text-[#555555] hover:text-[#111111] underline underline-offset-4 min-h-[44px] px-2 cursor-pointer"
                >
                  Skip to App (Guest Preview)
                </button>
                <span className="text-xs text-[#555555] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8102E]" />
                  2026 Digital Pass Ready
                </span>
              </div>
            </motion.div>
          )}

          {screen === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: THEME.motion.easeOutExpo }}
              className="w-full max-w-md"
            >
              <div className="flex items-center gap-3 mb-6 lg:hidden">
                <CpimlFlagMark className="w-9 h-6" />
                <span className="font-editorial text-lg font-bold text-[#111111]">
                  CPIML Liberation
                </span>
              </div>

              <div
                className="grid grid-cols-2 border-b border-[#E5E5E5] mb-6"
                role="tablist"
                aria-label="Authentication mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  onClick={() => {
                    setSignUpError(null);
                    setScreen('login');
                  }}
                  className="py-3.5 text-sm font-medium text-[#555555] hover:text-[#111111] transition-colors whitespace-nowrap"
                >
                  Member Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={true}
                  className="relative py-3.5 text-sm font-semibold text-[#111111] whitespace-nowrap"
                >
                  Join the Party
                  <motion.div
                    layoutId="auth-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E]"
                  />
                </button>
              </div>

              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-editorial text-2xl font-bold text-[#111111]">
                    {signUpStep === 1 ? 'Your Unit & Details' : 'Mass Fronts & Security'}
                  </h2>
                  <p className="text-xs text-[#555555] mt-1 font-code">
                    STEP {signUpStep} OF 2
                  </p>
                </div>
                {signUpStep === 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSignUpStep(1);
                      setSignUpError(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] hover:text-[#111111] min-h-[44px] px-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                )}
              </div>

              <form onSubmit={handleSignUpNext} className="space-y-4" noValidate>
                {signUpStep === 1 ? (
                  <>
                    <div>
                      <label
                        htmlFor="signup-name"
                        className="block text-xs font-semibold text-[#111111] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="signup-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setSignUpError(null);
                        }}
                        placeholder="e.g. Meera Krishnan"
                        className="w-full h-12 px-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="signup-phone"
                        className="block text-xs font-semibold text-[#111111] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="signup-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setSignUpError(null);
                        }}
                        placeholder="+91 98450 12345"
                        className="w-full h-12 px-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm font-code"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="signup-state"
                          className="block text-xs font-semibold text-[#111111] mb-1.5"
                        >
                          State Committee
                        </label>
                        <select
                          id="signup-state"
                          value={stateName}
                          onChange={(e) => handleStateChange(e.target.value)}
                          className="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm"
                        >
                          {Object.keys(STATE_UNITS).map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="signup-district"
                          className="block text-xs font-semibold text-[#111111] mb-1.5"
                        >
                          District / Local Unit
                        </label>
                        <select
                          id="signup-district"
                          value={districtUnit}
                          onChange={(e) => setDistrictUnit(e.target.value)}
                          className="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm"
                        >
                          {(STATE_UNITS[stateName]?.districts ?? []).map((dist) => (
                            <option key={dist} value={dist}>
                              {dist}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-[#111111] mb-2">
                        Affiliated Mass Organizations (Optional)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {MASS_ORGANIZATIONS.map((org) => {
                          const active = selectedOrgs.includes(org.id);
                          return (
                            <button
                              key={org.id}
                              type="button"
                              onClick={() => toggleOrg(org.id)}
                              aria-pressed={active}
                              className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition-colors min-h-[44px] cursor-pointer ${
                                active
                                  ? 'border-[#C8102E] bg-[#C8102E]/6 text-[#111111]'
                                  : 'border-[#E5E5E5] bg-[#F7F7F5] text-[#555555] hover:border-[#111111]'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="block text-xs font-semibold text-[#111111]">
                                  {org.shortName}
                                </span>
                                <span className="block text-[11px] text-[#555555] truncate">
                                  {org.wing}
                                </span>
                              </div>
                              {active ? (
                                <Check className="w-4 h-4 text-[#C8102E] shrink-0" />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="signup-password"
                        className="block text-xs font-semibold text-[#111111] mb-1.5"
                      >
                        Create Password
                      </label>
                      <input
                        id="signup-password"
                        type="password"
                        value={signUpPassword}
                        onChange={(e) => {
                          setSignUpPassword(e.target.value);
                          setSignUpError(null);
                        }}
                        placeholder="Minimum 6 characters"
                        className="w-full h-12 px-3.5 rounded-xl border border-[#E5E5E5] bg-[#F7F7F5] focus:bg-white focus:border-[#111111] focus:outline-none text-sm"
                      />
                    </div>
                  </>
                )}

                {signUpError ? (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-[#C8102E]/8 border border-[#C8102E]/25 text-xs font-medium text-[#C8102E]"
                  >
                    {signUpError}
                  </div>
                ) : null}

                <motion.button
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#8B0000] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {signUpStep === 1 ? 'Continue to Mass Fronts' : 'Complete Membership Registration'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>

              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={handleGuestPreview}
                  className="text-xs font-medium text-[#555555] hover:text-[#111111] underline underline-offset-4 min-h-[44px] px-3 cursor-pointer"
                >
                  Skip to App (Guest Preview)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
