import React from 'react';
import { ArrowUpRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import RichText from './RichText';
import { SketchDoodle, SketchLogoMark } from './SketchArt';
import { GithubIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';

/**
 * Shared personal profile block used at the bottom of the Home page
 * and inside the Brand page (#/page/brand), always anchored by the sketched M. emblem.
 */
export default function PersonalProfileSection({
  personal = {},
  theme,
  showBrandLink = false,
  onOpenBrand = null,
  embedded = false,
}) {
  const cardRadius = theme?.cardRadius || 'rounded-xl';
  const contacts = personal.contacts || {};
  const fullName = personal.displayName || personal.name || 'Arosha Dissanayaka';

  const handleBrandClick = (e) => {
    if (onOpenBrand) {
      e.preventDefault();
      onOpenBrand();
    }
  };

  const cardBody = (
    <div className={`relative minimal-card ${cardRadius} p-6 sm:p-8 ${embedded ? '' : 'lg:p-10'} space-y-7`}>
      <SketchDoodle
        kind="scribble-circle"
        className="hidden md:block absolute -top-4 -right-4 w-16 h-16 text-accent/70"
      />
      {/* Header Row: ONLY the sketched M. logo + "Meet the face behind MARCO" */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dashed border-white/[0.12]">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <SketchLogoMark className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-1">
              Personal Profile // Founder
            </span>
            <h2
              id="meet-face-heading"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight"
            >
              <RichText text="Meet the face behind ==MARCO==" />
            </h2>
          </div>
        </div>

        {personal.statusBadge && (
          <span className="sketch-chip inline-flex items-center gap-2 text-[11px] font-mono text-zinc-300 px-3 py-1.5 self-start sm:self-auto shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            <span>{personal.statusBadge}</span>
          </span>
        )}
      </div>

      {/* Two-Column Personal Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
              {fullName}
              <span className="text-accent">.</span>
            </h3>
            {personal.headline && (
              <p className="text-xs font-mono text-zinc-400 mt-1">
                {personal.headline}
              </p>
            )}
          </div>

          <div className="space-y-3 text-sm text-zinc-400 leading-relaxed">
            {(personal.bio || []).map((para, idx) => (
              <p key={idx}>
                <RichText text={para} />
              </p>
            ))}
          </div>

          {(personal.roles || []).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {personal.roles.map((role, idx) => (
                <span
                  key={`${role}-${idx}`}
                  className="sketch-chip text-[11px] font-mono px-2.5 py-1 text-zinc-300"
                >
                  {role}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 sm:p-5 rounded-lg bg-[#09090b] border border-dashed border-white/[0.12] space-y-3.5">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                  University &amp; Academia
                </span>
                <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  {personal.university}
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">
                  {personal.faculty} &bull; B.Sc. Applied Sciences
                </div>
              </div>
            </div>

            <div className="pt-3.5 border-t border-dashed border-white/[0.1] flex items-start gap-3">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                  Based In
                </span>
                <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  {personal.location}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {contacts.email && (
              <a
                href={`mailto:${contacts.email}`}
                className="sketch-chip inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>{contacts.email}</span>
              </a>
            )}
            {contacts.github && (
              <a
                href={contacts.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {contacts.linkedin && (
              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
            {contacts.youtube && (
              <a
                href={contacts.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            )}
            {contacts.instagram && (
              <a
                href={contacts.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          {showBrandLink && (
            <div className="pt-1">
              <a
                href="#/page/brand"
                onClick={handleBrandClick}
                className="sketch-btn sketch-btn-signal-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
              >
                <span>Explore the MARCO Brand Story</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section id="founder" aria-labelledby="meet-face-heading">
        {cardBody}
      </section>
    );
  }

  return (
    <section id="founder" aria-labelledby="meet-face-heading" className="py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {cardBody}
      </div>
    </section>
  );
}
