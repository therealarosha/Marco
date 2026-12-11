import React, { lazy, Suspense, useEffect } from 'react';
import Navbar from './Navbar';
import HeroBento from './HeroBento';
import CreativeArsenal from './CreativeArsenal';
import ProjectShowcase from './ProjectShowcase';
import FilmStripGallery from './FilmStripGallery';
import LeadershipSection from './LeadershipSection';
import FooterAndContact from './FooterAndContact';
import CustomPageView from './CustomPageView';
import PersonalProfileSection from './PersonalProfileSection';
import SketchScrollProgress from './SketchScrollProgress';
import { SketchDivider } from './SketchArt';
import { defaultBrandPage } from '../data/portfolioData';
import { applyThemeToRoot } from '../lib/themeUtils';

const LottieBackground = lazy(() => import('./LottieBackground'));

function PreviewSelectableBlock({
  blockId,
  label,
  isPreview,
  selectedBlock,
  onSelectBlock,
  hidden = false,
  offscreenOptimize = false,
  children,
}) {
  if (!isPreview) {
    if (hidden) return null;
    return offscreenOptimize ? <div className="cv-auto">{children}</div> : children;
  }

  const isSelected = selectedBlock === blockId;

  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelectBlock?.(blockId);
      }}
      className={`relative group/block cursor-pointer transition-all ${
        isSelected
          ? 'ring-1 ring-accent ring-offset-0'
          : 'hover:ring-1 hover:ring-white/25'
      } ${hidden ? 'opacity-40 grayscale' : ''}`}
    >
      <div
        className={`absolute top-2 right-3 z-30 px-2 py-0.5 rounded text-[10px] font-mono pointer-events-none transition-opacity ${
          isSelected
            ? 'bg-accent text-white opacity-100'
            : 'bg-[#101012] border border-white/15 text-zinc-300 opacity-0 group-hover/block:opacity-100'
        }`}
      >
        {hidden ? `${label} (Hidden)` : `Edit ${label}`}
      </div>
      {children}
    </div>
  );
}

export default function PortfolioView({
  content,
  activePageSlug = null,
  deferAnimations = false,
  isPreview = false,
  selectedBlock = null,
  onSelectBlock = null,
  onNavigatePage = null,
  selectedPageBlockIndex = null,
  onSelectPageBlockIndex = null,
}) {
  const siteConfig = content.siteConfig || {};
  const theme = siteConfig.theme || {};
  const accentColor = theme.accentColor;
  const lottieConfig = siteConfig.lottie || {};
  const pages = siteConfig.pages || [];
  const sections = siteConfig.sections || [
    { id: 'hero', label: 'Hero & Bento', visible: true },
    { id: 'arsenal', label: 'Code & Cinema Arsenal', visible: true },
    { id: 'projects', label: 'Creations & Productions', visible: true },
    { id: 'reel', label: 'Visual Rhythm & Stills', visible: true },
    { id: 'leadership', label: 'Leader at Core', visible: true },
  ];

  useEffect(() => {
    applyThemeToRoot({ accentColor });
  }, [accentColor]);

  const activeCustomPage = activePageSlug
    ? pages.find(
        (p) =>
          p.slug === activePageSlug && (isPreview || p.published !== false)
      ) ||
      (activePageSlug === 'brand' ? defaultBrandPage : null)
    : null;

  const handleGoHome = () => {
    if (isPreview && onNavigatePage) {
      onNavigatePage(null);
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenBrand = () => {
    if (isPreview && onNavigatePage) {
      onNavigatePage('brand');
    } else {
      window.location.hash = '#/page/brand';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderSection = (sec) => {
    switch (sec.id) {
      case 'hero':
        return (
          <HeroBento
            personal={content.personal}
            stats={content.stats}
            heroConfig={siteConfig.hero}
            lottieConfig={lottieConfig}
            theme={theme}
            deferAnimations={deferAnimations}
          />
        );
      case 'arsenal':
        return (
          <CreativeArsenal
            arsenal={content.arsenal}
            sectionMeta={sec}
            theme={theme}
          />
        );
      case 'projects':
        return (
          <ProjectShowcase
            projects={content.projects}
            sectionMeta={sec}
            theme={theme}
          />
        );
      case 'reel':
        return (
          <FilmStripGallery
            gallery={content.gallery}
            sectionMeta={sec}
            theme={theme}
          />
        );
      case 'leadership':
        return (
          <LeadershipSection
            leadershipPillars={content.leadershipPillars}
            sectionMeta={sec}
            theme={theme}
            onOpenBrand={handleOpenBrand}
          />
        );
      default:
        return null;
    }
  };

  const brandName = siteConfig.navbar?.brandText?.trim() || 'Marco';

  return (
    <div
      className={`${
        isPreview ? 'min-h-full' : 'min-h-screen'
      } ${
        theme.showDotGrid !== false ? 'bg-drafting-grid' : 'bg-[#09090b]'
      } text-zinc-100 relative selection:bg-accent/25 selection:text-white overflow-x-hidden`}
    >
      {!isPreview && <SketchScrollProgress />}
      {!deferAnimations && lottieConfig.enabled && lottieConfig.scope !== 'hero' && (
        <Suspense fallback={null}>
          <LottieBackground
            config={lottieConfig}
            className={`${isPreview ? 'absolute' : 'fixed'} inset-0 z-0`}
          />
        </Suspense>
      )}

      <PreviewSelectableBlock
        blockId="navbar"
        label="Navbar"
        isPreview={isPreview}
        selectedBlock={selectedBlock}
        onSelectBlock={onSelectBlock}
      >
        <Navbar
          navbarConfig={siteConfig.navbar}
          pages={pages}
          isPreview={isPreview}
          onPreviewNavigate={onNavigatePage}
        />
      </PreviewSelectableBlock>

      <main className="relative z-10">
        {activePageSlug ? (
          <CustomPageView
            page={activeCustomPage}
            content={content}
            theme={theme}
            onNavigateHome={handleGoHome}
            isPreview={isPreview}
            selectedBlockIndex={selectedPageBlockIndex}
            onSelectBlockIndex={onSelectPageBlockIndex}
          />
        ) : (
          <>
            {sections.map((sec) => (
              <PreviewSelectableBlock
                key={sec.id}
                blockId={sec.id}
                label={sec.label}
                isPreview={isPreview}
                selectedBlock={selectedBlock}
                onSelectBlock={onSelectBlock}
                hidden={sec.visible === false}
                offscreenOptimize={sec.id !== 'hero'}
              >
                {sec.id !== 'hero' && (
                  <div className="max-w-6xl mx-auto px-5 sm:px-8">
                    <SketchDivider />
                  </div>
                )}
                {renderSection(sec)}
              </PreviewSelectableBlock>
            ))}

            {/* Personal Profile at Bottom of Home Page under the MARCO brand */}
            <div className="cv-auto">
              <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <SketchDivider label="06 // MEET THE FACE BEHIND MARCO" />
              </div>
              <PersonalProfileSection
                personal={content.personal}
                theme={theme}
                showBrandLink
                onOpenBrand={handleOpenBrand}
              />
            </div>
          </>
        )}
      </main>

      <PreviewSelectableBlock
        blockId="footer"
        label="Footer & Contact"
        isPreview={isPreview}
        selectedBlock={selectedBlock}
        onSelectBlock={onSelectBlock}
        offscreenOptimize
      >
        <FooterAndContact
          personal={content.personal}
          footerConfig={siteConfig.footer}
          brandName={brandName}
          isPreview={isPreview}
          onOpenBrand={handleOpenBrand}
        />
      </PreviewSelectableBlock>
    </div>
  );
}
