import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';
import SketchSectionHeader from './SketchSectionHeader';
import ActionButton from './ActionButton';
import { SketchDoodle, SketchLogoMark, SketchWordmark } from './SketchArt';

const CURRENT_YEAR = new Date().getFullYear();

export default function FooterAndContact({
  personal,
  footerConfig,
  brandName = 'Marco',
  isPreview = false,
  onOpenBrand = null,
}) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (!personal.contacts?.email) return;
    navigator.clipboard.writeText(personal.contacts.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buttons = (footerConfig?.buttons || [
    { id: 'btn-email', label: 'Send Email', action: 'mailto', href: '', variant: 'accent', icon: 'mail', visible: true },
    { id: 'btn-copy', label: '', action: 'copy', href: '', variant: 'outline', icon: 'none', visible: true },
  ]).filter((b) => b.visible !== false);

  const brandLabel = String(brandName || 'Marco').trim();
  const founderName = personal.displayName || personal.name || 'Arosha Dissanayaka';

  return (
    <footer id="contact" className="pt-20 pb-12 border-t border-dashed border-white/[0.14] bg-[#09090b]/95 relative z-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Hand-Sketched Contact Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 border-b border-dashed border-white/[0.12]">
          <SketchSectionHeader
            eyebrow={footerConfig?.eyebrow || '06 / Contact'}
            title={footerConfig?.heading || 'Have a project, film, or problem worth solving==?=='}
            subtitle={footerConfig?.subheading || 'Open for software builds, video direction, motion design, and student collaborations.'}
            annotation="say hello"
            doodle="arrow-down"
            className="max-w-xl"
            titleClassName="text-3xl sm:text-4xl leading-tight"
          />

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            {buttons.map((btn) => {
              if (btn.action === 'copy') {
                return (
                  <button
                    key={btn.id || 'copy'}
                    type="button"
                    onClick={copyEmail}
                    className="sketch-btn sketch-btn-outline inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-accent" />
                        <span className="font-mono text-white">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{btn.label?.trim() || personal.contacts.email}</span>
                      </>
                    )}
                  </button>
                );
              }

              if (btn.action === 'mailto') {
                const resolvedBtn = {
                  ...btn,
                  href: `mailto:${personal.contacts.email}`,
                  icon: btn.icon || 'mail',
                };
                return (
                  <a
                    key={btn.id || 'mailto'}
                    href={resolvedBtn.href}
                    className={`sketch-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium ${
                      btn.variant === 'outline'
                        ? 'sketch-btn-outline'
                        : 'sketch-btn-accent'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{btn.label || 'Send Email'}</span>
                  </a>
                );
              }

              return <ActionButton key={btn.id || btn.label} button={btn} />;
            })}
          </div>
        </div>

        {/* Large Hand-Drawn Sign-Off Mark */}
        <div className="py-12 flex flex-col items-center gap-3 border-b border-dashed border-white/[0.08]">
          <SketchWordmark className="h-14 sm:h-20 w-auto" />
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-zinc-500">
            <SketchDoodle kind="sparkle" className="w-5 h-5 text-accent" />
            <span>What we undertake, we finish.</span>
          </div>
        </div>

        {/* Bottom Metadata & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 text-xs text-zinc-500 font-mono">
            <SketchLogoMark className="w-6 h-6 shrink-0" />
            {brandLabel.trim().toLowerCase() === 'marco' ? (
              <SketchWordmark className="h-4 w-auto" />
            ) : (
              <span className="text-zinc-300 font-semibold">{brandLabel}</span>
            )}
            <span className="text-zinc-700">/</span>
            <span>&copy; {CURRENT_YEAR} {founderName}</span>
            <span className="text-zinc-700">/</span>
            <a
              href="#/page/brand"
              onClick={(e) => {
                if (onOpenBrand) {
                  e.preventDefault();
                  onOpenBrand();
                }
              }}
              className="text-zinc-400 hover:text-accent transition-colors"
            >
              Brand
            </a>
            {!isPreview && (
              <>
                <span className="text-zinc-700">/</span>
                <a href="#/admin" className="text-zinc-500 hover:text-accent transition-colors">
                  CMS
                </a>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {personal.contacts.github && (
              <a
                href={personal.contacts.github}
                target="_blank"
                rel="noreferrer"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {personal.contacts.linkedin && (
              <a
                href={personal.contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
            {personal.contacts.youtube && (
              <a
                href={personal.contacts.youtube}
                target="_blank"
                rel="noreferrer"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            )}
            {personal.contacts.instagram && (
              <a
                href={personal.contacts.instagram}
                target="_blank"
                rel="noreferrer"
                className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={scrollToTop}
              className="sketch-icon-btn w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
