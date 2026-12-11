import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SketchLogoMark, SketchWordmark } from './SketchArt';

export default function Navbar({
  navbarConfig,
  pages = [],
  isPreview = false,
  onPreviewNavigate = null,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isPreview) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isPreview]);

  const brandName = navbarConfig?.brandText?.trim() || 'Marco';
  const rawUniversityTag = String(navbarConfig?.universityTag ?? '').trim();
  const universityTag =
    rawUniversityTag === '/ WUSL' || rawUniversityTag === 'WUSL' ? '' : rawUniversityTag;
  const showUniversityTag = Boolean(navbarConfig?.showUniversityTag) && Boolean(universityTag);
  const showCta = navbarConfig?.showCta !== false;
  const ctaLabel = navbarConfig?.ctaLabel || 'Collaborate';
  const ctaHref = navbarConfig?.ctaHref || '#contact';

  const baseLinks = (navbarConfig?.links || [
    { id: 'about', label: 'Overview', href: '#about', visible: true },
    { id: 'arsenal', label: 'Arsenal', href: '#arsenal', visible: true },
    { id: 'projects', label: 'Work', href: '#projects', visible: true },
    { id: 'reel', label: 'Lens', href: '#reel', visible: true },
    { id: 'leadership', label: 'Ethos', href: '#leadership', visible: true },
  ]).filter((item) => item.visible !== false);

  const pageNavLinks = pages
    .filter((p) => p.published !== false && p.showInNav)
    .map((p) => ({
      id: `page-${p.slug}`,
      label: p.navLabel || p.title || p.slug,
      href: `#/page/${p.slug}`,
      pageSlug: p.slug,
    }));

  const navItems = [...baseLinks, ...pageNavLinks];

  const handleLinkClick = (e, item) => {
    setMobileMenuOpen(false);
    if (!isPreview || !onPreviewNavigate) return;
    const href = item.href || '';
    if (href.startsWith('#/page/')) {
      e.preventDefault();
      e.stopPropagation();
      onPreviewNavigate(href.slice(7));
    } else if (href === '#' || href.startsWith('#')) {
      e.preventDefault();
      e.stopPropagation();
      onPreviewNavigate(null);
    }
  };

  return (
    <header
      className={`${isPreview ? 'sticky' : 'fixed'} top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || isPreview
          ? 'py-3.5 bg-[#09090b]/95 md:bg-[#09090b]/90 md:backdrop-blur-md border-b border-dashed border-white/[0.14]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Hand-Drawn Logo Mark & Wordmark */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, { href: '#' })}
            className="group flex items-center gap-2.5"
          >
            <SketchLogoMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            {brandName.trim().toLowerCase() === 'marco' ? (
              <>
                <SketchWordmark className="h-5 sm:h-6 w-auto" />
                <span className="sr-only">{brandName}.</span>
              </>
            ) : (
              <span className="font-bold text-base tracking-tight text-white">
                {brandName}
                <span className="text-accent">.</span>
              </span>
            )}
            {showUniversityTag && (
              <span className="hidden sm:inline text-[11px] font-mono text-zinc-500">
                {universityTag}
              </span>
            )}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const isExternal = /^https?:\/\//i.test(item.href || '');
              return (
                <a
                  key={item.id || item.href}
                  href={item.href || '#'}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="sketch-nav-link text-xs font-medium text-zinc-400 hover:text-white"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Minimal CTA */}
          {showCta && (
            <div className="hidden sm:flex items-center">
              <a
                href={ctaHref}
                target={/^https?:\/\//i.test(ctaHref) ? '_blank' : undefined}
                rel={/^https?:\/\//i.test(ctaHref) ? 'noreferrer' : undefined}
                onClick={(e) => handleLinkClick(e, { href: ctaHref })}
                className="sketch-btn sketch-btn-accent inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sketch-icon-btn md:hidden p-1.5 text-zinc-400 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden relative mt-4 p-4 rounded-xl minimal-card flex flex-col gap-1">
            <div className="border-b border-dashed border-white/[0.12] pb-2 mb-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              Menu
            </div>
            {navItems.map((item) => (
              <a
                key={item.id || item.href}
                href={item.href || '#'}
                onClick={(e) => handleLinkClick(e, item)}
                className="px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.04] rounded-lg border-b border-dashed border-white/[0.06] last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            {showCta && (
              <a
                href={ctaHref}
                onClick={(e) => handleLinkClick(e, { href: ctaHref })}
                className="sketch-btn sketch-btn-accent mt-3 inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
