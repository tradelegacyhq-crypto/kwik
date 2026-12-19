import { useState } from 'react';
import { ArrowUpRight, User } from 'lucide-react';
import { MEMOJI_AVATAR_URL, REFERRAL_URL } from './constants/referral';

export default function App() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#0B0F17] text-[#F1F5F9]">
      {/* Subtle cool-blue studio backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0064E0]/15 blur-[110px]"
      />

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex w-full max-w-sm flex-col items-center gap-7">
          {/* 3D Memoji avatar */}
          <div className="rounded-full bg-gradient-to-b from-[#3B82F6]/50 via-[#0064E0]/30 to-slate-800/40 p-[2px]">
            <div className="h-28 w-28 overflow-hidden rounded-full bg-[#0E1420] sm:h-32 sm:w-32">
              {!avatarFailed ? (
                <img
                  src={MEMOJI_AVATAR_URL}
                  alt="Metaiske 3D memoji avatar"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-slate-400">
                  <User className="h-12 w-12" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-[clamp(2rem,5vw,2.65rem)] font-bold leading-tight tracking-tight text-white">
              Kwik
            </h1>
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-slate-400">
              Click below to learn more and visit the platform.
            </p>
          </div>

          <a
            href={REFERRAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full max-w-[240px] items-center justify-center gap-2 rounded-full bg-[#0064E0] px-8 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0052B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] whitespace-nowrap"
          >
            <span>Learn More</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-800/70 px-6 py-6">
        <p className="mx-auto max-w-3xl text-center text-[11px] leading-relaxed text-slate-500">
          This site is not part of and/or endorsed by Facebook™. Facebook™ is a
          trademark of Facebook™, Inc. At the end of the training, I’ll be making
          an offer for people who want to have access to a platform that will help
          implement what they learn on the training and more. This is completely
          optional. The training lasts about 90 minutes and if you don’t want the
          platform, you can leave without buying anything. The training will be
          holding nothing back and you’ll be able to implement what you learn right
          away on your own.
        </p>
      </footer>
    </div>
  );
}
