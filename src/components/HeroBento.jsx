import React, { lazy, Suspense, useEffect, useState } from 'react';
import TerminalWidget from './TerminalWidget';
import RichText from './RichText';
import ActionButton from './ActionButton';
import { SketchBridgeHorizon, SketchDisciplineGlyph, SketchDoodle, SketchLogoMark } from './SketchArt';

const LottieBackground = lazy(() => import('./LottieBackground'));

function RoleRotator({ roles }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;
    let id = null;

    const start = () => {
      if (id) clearInterval(id);
      id = setInterval(() => {
        setIndex((prev) => (prev + 1) % roles.length);
      }, 2800);
    };

    const onVisChange = () => {
      if (document.visibilityState === 'hidden') {
        if (id) clearInterval(id);
        id = null;
      } else {
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      if (id) clearInterval(id);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [roles.length]);

  const safeIndex = index % roles.length;

  return (
    <span className="text-zinc-200 font-medium">
      {roles[safeIndex]}
    </span>
  );
}

function formatColomboTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString();
  }
}

function LocalClock() {
  const [localTime, setLocalTime] = useState(formatColomboTime);

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        setLocalTime(formatColomboTime());
      }
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  return <span className="text-zinc-300 font-mono">{localTime} SLST</span>;
}

export default function HeroBento({
  personal,
  stats,
  heroConfig,
  lottieConfig,
  theme,
  deferAnimations = false,
}) {
  const roles = personal.roles?.length ? personal.roles : ['Developer'];
  const cardRadius = theme?.cardRadius || 'rounded-xl';
  const headline =
    heroConfig?.headline ||
    'Engineering solutions through ==Vibe Coding==, shaped by cinematic craft.';
  const rawSub = heroConfig?.subheadline;
  const isLegacyPersonalHeroSub =
    typeof rawSub === 'string' && rawSub.startsWith('Applied Science undergraduate at');
  const subheadline =
    (!rawSub || isLegacyPersonalHeroSub)
      ? '==MARCO.== — Software engineering, documentary cinema, 2D motion design, and creative leadership built with quiet resolve and 24fps restraint.'
      : rawSub;

  const displayStats = (stats || []).map((st) =>
    st?.label === 'Institution' && st?.value === 'WUSL'
      ? { label: 'Brand', value: 'MARCO.', detail: 'Built to Finish' }
      : st
  );

  const heroButtons = (heroConfig?.buttons || [
    { id: 'btn-work', label: 'Selected Work', href: '#projects', variant: 'accent', icon: 'arrow', visible: true },
    { id: 'btn-reel', label: 'Visual Reel', href: '#reel', variant: 'ghost', icon: 'none', visible: true },
    { id: 'btn-toolkit', label: 'Toolkit', href: '#arsenal', variant: 'ghost', icon: 'none', visible: true },
  ]).filter((b) => b.visible !== false);

  const bentoOrder = heroConfig?.bentoOrder?.length
    ? heroConfig.bentoOrder
    : ['profile', 'academia', 'craft', 'terminal'];

  const craftTools = heroConfig?.craftTools?.length
    ? heroConfig.craftTools
    : ['Premiere Pro', 'After Effects', 'DaVinci', 'Sony Alpha', 'Illustrator'];

  const isLegacyProfileLabel =
    !heroConfig?.profileLabel ||
    heroConfig.profileLabel === '01 / Profile' ||
    heroConfig.profileLabel === '01 / Behind MARCO';
  const profileLabel = isLegacyProfileLabel ? '01 / What We Do' : heroConfig.profileLabel;

  const isLegacyAcademiaLabel =
    !heroConfig?.academiaLabel || heroConfig.academiaLabel === '02 / Academia';
  const academiaLabel = isLegacyAcademiaLabel ? '02 / Studio Standard' : heroConfig.academiaLabel;

  const renderBentoCard = (key) => {
    switch (key) {
      case 'profile':
        return (
          <div
            key="profile"
            className={`md:col-span-2 lg:col-span-2 md:row-span-2 minimal-card ${cardRadius} p-6 sm:p-8 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                  {profileLabel}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  EST. 2026
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <SketchLogoMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
                    MARCO<span className="text-accent">.</span>
                  </h2>
                  <p className="text-[11px] font-mono text-zinc-400 mt-1">
                    What we undertake, we finish.
                  </p>
                </div>
              </div>

              <div className="mt-4 mb-5 flex items-center gap-2 font-mono text-xs sm:text-sm">
                <span className="text-accent">-&gt;</span>
                <RoleRotator roles={roles} />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p>
                  <RichText text="==MARCO.== engineers practical software through **Vibe Coding**—shipping fast, resilient React, Vite, and cloud-backed web tools tailored to real workflows." />
                </p>
                <p>
                  Alongside code, we direct documentary cinema, cut 24fps edits, craft 2D motion graphics, design visual identities, and lead multidisciplinary teams from brief to final ship.
                </p>
              </div>
            </div>

            {heroButtons.length > 0 && (
              <div className="mt-8 pt-5 border-t border-dashed border-white/[0.12] flex flex-wrap items-center gap-4">
                {heroButtons.map((btn) => (
                  <ActionButton key={btn.id || btn.label} button={btn} />
                ))}
              </div>
            )}
          </div>
        );

      case 'academia':
        return (
          <div
            key="academia"
            className={`minimal-card sketch-tilt ${cardRadius} p-6 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                  {academiaLabel}
                </span>
                <SketchDisciplineGlyph kind="atom" className="w-5 h-5 opacity-80" />
              </div>
              <h3 className="text-base font-semibold text-white leading-snug">
                Applied Rigor &amp; 24fps Restraint
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Systematic problem decomposition paired with clean minimalist craft in code, film, and design.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-dashed border-white/[0.12] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 font-mono">Practice</span>
                <span className="text-zinc-200 font-medium">Code + Cinema</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500 font-mono">Studio Time</span>
                <LocalClock />
              </div>
            </div>
          </div>
        );

      case 'craft':
        return (
          <div
            key="craft"
            className={`minimal-card sketch-tilt ${cardRadius} p-6 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                  {heroConfig?.craftLabel || '03 / Craft & Lead'}
                </span>
                <SketchDisciplineGlyph kind="lens" className="w-5 h-5 opacity-80" />
              </div>
              <h3 className="text-base font-semibold text-white leading-snug">
                {heroConfig?.craftTitle || 'Cinema, Motion & Core Leadership'}
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                {heroConfig?.craftDesc ||
                  'Video editing, photography, 2D motion graphics, and leading teams from concept to ship.'}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-dashed border-white/[0.12] flex flex-wrap gap-1.5">
              {craftTools.map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className="sketch-chip text-[10px] font-mono px-2 py-0.5 text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        );

      case 'terminal':
        return (
          <div key="terminal" className="md:col-span-2 lg:col-span-2">
            <TerminalWidget personal={personal} radiusClass={cardRadius} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="about" className="pt-28 sm:pt-32 pb-20 relative overflow-hidden">
      {!deferAnimations && lottieConfig?.enabled && lottieConfig?.scope === 'hero' && (
        <Suspense fallback={null}>
          <LottieBackground config={lottieConfig} className="absolute inset-0 -z-10" />
        </Suspense>
      )}

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Hand-Drawn Suspension-Bridge & Optical Horizon Sketch */}
        <div className="pointer-events-none absolute -top-6 right-0 sm:right-8 w-64 sm:w-[440px] opacity-25 sm:opacity-50 -z-10">
          <SketchBridgeHorizon className="w-full h-auto" />
        </div>

        {/* Minimalist Editorial Header */}
        <div className="relative mb-12 max-w-3xl">
          <SketchDoodle
            kind="sparkle"
            className="hidden md:block absolute -top-6 -left-8 w-8 h-8 text-accent"
          />

          <div className="sketch-chip inline-flex items-center gap-2 text-xs font-mono text-zinc-300 px-3 py-1 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            <span>{personal.statusBadge}</span>
            <span className="text-zinc-700">/</span>
            <span>{personal.location}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            <RichText text={headline} />
          </h1>

          <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
            <RichText text={subheadline} />
          </p>

          <div className="hidden lg:flex absolute -bottom-10 right-0 items-center gap-2 select-none pointer-events-none">
            <SketchDoodle kind="arrow-down" className="w-10 h-10 text-zinc-500" />
            <span className="text-[11px] font-mono italic text-zinc-400">
              what we build &darr;
            </span>
          </div>
        </div>

        {/* Minimalist Monotone Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {bentoOrder.map((cardKey) => renderBentoCard(cardKey))}
        </div>

        {/* Dashed Sketch Architectural Metadata Bar */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 border-y border-dashed border-white/[0.14] divide-y md:divide-y-0 md:divide-x divide-dashed divide-white/[0.12]">
          {displayStats.map((stat, idx) => (
            <div key={idx} className="py-5 px-4 first:pl-0">
              <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">
                {stat.label} <span className="text-zinc-600">—</span> {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
