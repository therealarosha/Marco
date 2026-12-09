import React from 'react';
import { ArrowLeft, ArrowUpRight, GraduationCap, Mail, MapPin } from 'lucide-react';
import RichText from './RichText';
import MediaRenderer from './MediaRenderer';
import ActionButton from './ActionButton';
import { SketchDisciplineGlyph, SketchDivider, SketchLogoMark } from './SketchArt';
import { GithubIcon, LinkedinIcon, InstagramIcon, YoutubeIcon } from './SocialIcons';
import { parseVideoSource } from '../lib/mediaUtils';

const ASPECT_MAP = {
  '16:9': 'aspect-video',
  '21:9': 'aspect-[21/9]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '9:16': 'aspect-[9/16] max-w-sm mx-auto',
  auto: '',
};

export default function CustomPageView({
  page,
  content = null,
  theme,
  onNavigateHome,
  isPreview = false,
  selectedBlockIndex = null,
  onSelectBlockIndex = null,
}) {
  if (!page) {
    return (
      <section className="pt-36 pb-28 min-h-[65vh] flex items-center justify-center">
        <div className="max-w-md text-center px-5">
          <span className="text-[11px] font-mono text-accent uppercase tracking-widest block mb-2">
            404 / Page Not Found
          </span>
          <h1 className="text-2xl font-bold text-white mb-3">
            This page does not exist.
          </h1>
          <button
            type="button"
            onClick={onNavigateHome}
            className="sketch-btn sketch-btn-accent inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </section>
    );
  }

  const cardRadius = theme?.cardRadius || 'rounded-xl';
  const blocks = page.blocks || [];

  const renderBlock = (block) => {
    switch (block.type) {
      case 'text': {
        const centered = block.align === 'center';
        return (
          <div className={centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}>
            {block.heading && (
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                <RichText text={block.heading} />
              </h2>
            )}
            {block.body && (
              <div className="space-y-3 text-sm text-zinc-400 leading-relaxed whitespace-pre-line">
                <RichText text={block.body} />
              </div>
            )}
          </div>
        );
      }

      case 'photo': {
        const aspect = ASPECT_MAP[block.aspect || '16:9'] ?? 'aspect-video';
        return (
          <figure className={`minimal-card ${cardRadius} p-2 sm:p-3 overflow-hidden`}>
            {block.imageUrl ? (
              <MediaRenderer
                imageUrl={block.imageUrl}
                title={block.caption || page.title}
                aspectClass={aspect}
                monochrome={Boolean(block.monochrome)}
                className="rounded-lg"
                preferVideo={false}
              />
            ) : (
              <div className={`rounded-lg bg-[#09090b] border border-white/[0.06] ${aspect || 'h-56'} flex items-center justify-center text-xs font-mono text-zinc-600`}>
                Upload a photo or paste an image URL in the CMS
              </div>
            )}
            {block.caption && (
              <figcaption className="mt-2.5 px-1 text-[11px] font-mono text-zinc-400">
                <RichText text={block.caption} />
              </figcaption>
            )}
          </figure>
        );
      }

      case 'gallery': {
        const items = block.items || [];
        const cols = block.columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
        return (
          <div className={`grid grid-cols-1 ${cols} gap-4`}>
            {items.map((item, idx) => (
              <figure key={idx} className={`minimal-card ${cardRadius} p-2.5 overflow-hidden`}>
                {item.imageUrl ? (
                  <MediaRenderer
                    imageUrl={item.imageUrl}
                    title={item.caption || `Image ${idx + 1}`}
                    aspectClass="aspect-[4/3]"
                    monochrome={Boolean(block.monochrome)}
                    className="rounded-lg"
                    preferVideo={false}
                  />
                ) : (
                  <div className="rounded-lg bg-[#09090b] border border-white/[0.06] aspect-[4/3] flex items-center justify-center text-[11px] font-mono text-zinc-600">
                    Empty Slot {idx + 1}
                  </div>
                )}
                {item.caption && (
                  <figcaption className="mt-2 px-1 text-[11px] font-mono text-zinc-400">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        );
      }

      case 'video': {
        const aspect = ASPECT_MAP[block.aspect || '16:9'] ?? 'aspect-video';
        return (
          <div className={`minimal-card ${cardRadius} p-3 sm:p-4 overflow-hidden`}>
            {block.videoUrl ? (
              <MediaRenderer
                videoUrl={block.videoUrl}
                imageUrl={block.posterUrl || ''}
                title={block.heading || page.title}
                aspectClass={aspect}
                className="rounded-lg"
                preferVideo
              />
            ) : (
              <div className={`rounded-lg bg-[#09090b] border border-white/[0.06] ${aspect} flex items-center justify-center text-xs font-mono text-zinc-600`}>
                Paste a YouTube, Vimeo, Google Drive, or MP4 URL in the CMS
              </div>
            )}
            {(block.heading || block.caption) && (
              <div className="mt-3 px-1">
                {block.heading && (
                  <h3 className="text-sm font-semibold text-white">
                    <RichText text={block.heading} />
                  </h3>
                )}
                {block.caption && (
                  <p className="text-xs text-zinc-400 mt-1">
                    <RichText text={block.caption} />
                  </p>
                )}
              </div>
            )}
          </div>
        );
      }

      case 'buttons': {
        const buttons = (block.buttons || []).filter((b) => b.visible !== false);
        return (
          <div className="flex flex-wrap items-center gap-3">
            {buttons.map((btn, idx) => (
              <ActionButton key={btn.id || idx} button={btn} />
            ))}
          </div>
        );
      }

      case 'divider':
        return <SketchDivider label={block.label || ''} />;

      default:
        return null;
    }
  };

  return (
    <article className="pt-28 sm:pt-32 pb-24 min-h-[70vh] relative z-10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="sketch-chip inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white px-3 py-1.5 mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <header className="mb-10 max-w-3xl">
          {page.eyebrow && (
            <span className="text-[11px] font-mono text-accent uppercase tracking-widest block mb-3">
              {page.eyebrow}
            </span>
          )}
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]">
            <RichText text={page.title || 'Untitled Page'} />
          </h1>
          {page.subtitle && (
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              <RichText text={page.subtitle} />
            </p>
          )}
          <div className="mt-8">
            <SketchDivider label={page.slug ? `DOSSIER // ${page.slug.toUpperCase()}` : ''} />
          </div>
        </header>

        <div className="space-y-10">
          {(() => {
            const isBrandPage = page?.slug === 'brand' && Boolean(content);
            const hasTrailingButtons =
              isBrandPage && blocks.length > 0 && blocks[blocks.length - 1]?.type === 'buttons';
            const mainBlocks = hasTrailingButtons ? blocks.slice(0, -1) : blocks;
            const trailingBlock = hasTrailingButtons ? blocks[blocks.length - 1] : null;
            const trailingIdx = blocks.length - 1;

            const renderEditableBlock = (block, idx) => {
              if (!isPreview) {
                return <div key={block.id || idx}>{renderBlock(block)}</div>;
              }
              const isSelected = selectedBlockIndex === idx;
              return (
                <div
                  key={block.id || idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectBlockIndex?.(idx);
                  }}
                  className={`relative rounded-xl p-1 -m-1 cursor-pointer transition-all ${
                    isSelected ? 'ring-1 ring-accent' : 'hover:ring-1 hover:ring-white/25'
                  }`}
                >
                  {renderBlock(block)}
                </div>
              );
            };

            const personal = content?.personal || {};
            const contacts = personal.contacts || {};
            const projects = Array.isArray(content?.projects) ? content.projects : [];
            const arsenal = content?.arsenal || {};
            const practiceLanes = [
              { id: 'tech', title: 'Code & Vibe Coding', items: arsenal.tech || [] },
              { id: 'creative', title: 'Cinema, Motion & Design', items: arsenal.creative || [] },
              { id: 'leadership', title: 'Leadership & Science', items: arsenal.leadership || [] },
            ];

            return (
              <>
                {blocks.length === 0 ? (
                  <div className={`minimal-card ${cardRadius} p-8 text-center text-xs font-mono text-zinc-500`}>
                    This page has no blocks yet. Add Text, Photo, Gallery, Video, or Button blocks from the CMS Pages panel.
                  </div>
                ) : (
                  mainBlocks.map((block, idx) => renderEditableBlock(block, idx))
                )}

                {isBrandPage && (
                  <>
                    {/* Personal Information Under the Brand */}
                    <SketchDivider label="03 // PERSONAL PROFILE" />

                    <section aria-labelledby="meet-face-heading" className={`minimal-card ${cardRadius} p-6 sm:p-8 space-y-6`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-dashed border-white/[0.12]">
                        <div className="flex items-center gap-3.5">
                          <SketchLogoMark className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                          <div>
                            <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-1">
                              Founder &amp; Creator
                            </span>
                            <h2 id="meet-face-heading" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                              <RichText text="Meet the face behind ==MARCO==" />
                            </h2>
                          </div>
                        </div>

                        {personal.statusBadge && (
                          <span className="sketch-chip inline-flex items-center gap-2 text-[11px] font-mono text-zinc-300 px-3 py-1 self-start sm:self-auto">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                            <span>{personal.statusBadge}</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 space-y-4">
                          <div className="text-sm font-semibold text-white">
                            {personal.displayName || personal.name}
                            <span className="text-accent">.</span>{' '}
                            <span className="text-xs font-mono font-normal text-zinc-400">
                              &mdash; {personal.headline}
                            </span>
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

                        <div className="lg:col-span-5 space-y-3">
                          <div className="p-4 rounded-lg bg-[#09090b] border border-dashed border-white/[0.12] space-y-3">
                            <div className="flex items-start gap-2.5">
                              <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              <div>
                                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                                  University &amp; Faculty
                                </span>
                                <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                                  {personal.university}
                                </div>
                                <div className="text-xs text-zinc-400">
                                  {personal.faculty} &bull; B.Sc. Applied Sciences
                                </div>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-dashed border-white/[0.1] flex items-start gap-2.5">
                              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              <div>
                                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">
                                  Location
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
                        </div>
                      </div>
                    </section>

                    {/* Work Done Under the MARCO Brand */}
                    <SketchDivider label="04 // THE WORK UNDER MARCO" />

                    <section className="space-y-6">
                      <div className="max-w-2xl">
                        <span className="text-[11px] font-mono text-accent uppercase tracking-widest block mb-2">
                          Disciplines &amp; Portfolio
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          <RichText text="What I Build &amp; Direct Under ==MARCO==" />
                        </h2>
                        <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                          Every technical application, film edit, motion system, and campus initiative undertaken under the MARCO banner.
                        </p>
                      </div>

                      {/* Core Practice Lanes */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {practiceLanes.map((lane) => (
                          <div key={lane.id} className={`minimal-card ${cardRadius} p-5 space-y-3`}>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-white">{lane.title}</span>
                              <SketchDisciplineGlyph kind={lane.id} className="w-5 h-5" />
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {lane.items.map((item, idx) => (
                                <span
                                  key={`${lane.id}-${idx}`}
                                  className="sketch-chip text-[10px] font-mono px-2 py-0.5 text-zinc-300"
                                >
                                  {item.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Selected Projects Showcase Under Brand */}
                      {projects.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {projects.map((project, idx) => {
                            const cardThumb =
                              project.imageUrl || parseVideoSource(project.videoUrl)?.thumbnailUrl || '';
                            const validDemo = project.demoUrl && project.demoUrl !== '#';
                            return (
                              <div
                                key={project.id || idx}
                                className={`minimal-card ${cardRadius} p-5 flex flex-col justify-between gap-4`}
                              >
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-mono text-accent uppercase tracking-widest">
                                      {project.tag}
                                    </span>
                                    {validDemo ? (
                                      <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Open ${project.title}`}
                                        className="text-zinc-400 hover:text-white transition-colors"
                                      >
                                        <ArrowUpRight className="w-4 h-4" />
                                      </a>
                                    ) : (
                                      <a
                                        href="#projects"
                                        aria-label={`View ${project.title} in portfolio`}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                      >
                                        <ArrowUpRight className="w-4 h-4" />
                                      </a>
                                    )}
                                  </div>

                                  <h3 className="text-base font-semibold text-white">
                                    {project.title}
                                  </h3>

                                  {cardThumb && (
                                    <MediaRenderer
                                      imageUrl={cardThumb}
                                      title={project.title}
                                      aspectClass="aspect-video"
                                      monochrome
                                      preferVideo={false}
                                      className="rounded-lg border border-white/[0.06]"
                                    />
                                  )}

                                  <p className="text-xs text-zinc-400 leading-relaxed">
                                    {project.summary}
                                  </p>
                                </div>

                                {(project.techStack || []).length > 0 && (
                                  <div className="pt-3 border-t border-dashed border-white/[0.1] flex flex-wrap gap-1.5">
                                    {project.techStack.map((tech, tIdx) => (
                                      <span
                                        key={tIdx}
                                        className="sketch-chip text-[10px] font-mono px-2 py-0.5 text-zinc-300"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  </>
                )}

                {trailingBlock && renderEditableBlock(trailingBlock, trailingIdx)}
              </>
            );
          })()}
        </div>
      </div>
    </article>
  );
}
