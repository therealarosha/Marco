import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { portfolioData as defaultData } from '../data/portfolioData';
import { normalizeHex } from './themeUtils';
import { estimateJsonKb } from './mediaUtils';

const COLLECTION_NAME = 'portfolio';
const DOC_ID = 'content';
const CACHE_KEY = 'marco_portfolio_cache_v3';

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function mergeSiteConfig(remoteConfig) {
  const base = defaultData.siteConfig;
  if (!remoteConfig || typeof remoteConfig !== 'object') {
    return cloneObj(base);
  }
  return {
    theme: {
      ...base.theme,
      ...(remoteConfig.theme || {}),
    },
    loader: {
      ...base.loader,
      ...(remoteConfig.loader || {}),
    },
    lottie: {
      ...base.lottie,
      ...(remoteConfig.lottie || {}),
    },
    sections: Array.isArray(remoteConfig.sections)
      ? remoteConfig.sections
      : cloneObj(base.sections),
    navbar: (() => {
      const mergedNav = {
        ...base.navbar,
        ...(remoteConfig.navbar || {}),
        links: Array.isArray(remoteConfig.navbar?.links)
          ? remoteConfig.navbar.links
          : cloneObj(base.navbar.links),
      };
      if (!String(mergedNav.brandText ?? '').trim()) {
        mergedNav.brandText = base.navbar.brandText || 'Marco';
      }
      const rawTag = String(mergedNav.universityTag ?? '').trim();
      if (rawTag === '/ WUSL' || rawTag === 'WUSL') {
        return {
          ...mergedNav,
          showUniversityTag: false,
          universityTag: '',
        };
      }
      return mergedNav;
    })(),
    hero: {
      ...base.hero,
      ...(remoteConfig.hero || {}),
      bentoOrder: Array.isArray(remoteConfig.hero?.bentoOrder)
        ? remoteConfig.hero.bentoOrder
        : [...base.hero.bentoOrder],
      craftTools: Array.isArray(remoteConfig.hero?.craftTools)
        ? remoteConfig.hero.craftTools
        : [...base.hero.craftTools],
      buttons: Array.isArray(remoteConfig.hero?.buttons)
        ? remoteConfig.hero.buttons
        : cloneObj(base.hero.buttons),
    },
    footer: {
      ...base.footer,
      ...(remoteConfig.footer || {}),
      buttons: Array.isArray(remoteConfig.footer?.buttons)
        ? remoteConfig.footer.buttons
        : cloneObj(base.footer.buttons),
    },
    pages:
      Array.isArray(remoteConfig.pages) && remoteConfig.pages.length > 0
        ? remoteConfig.pages
        : cloneObj(base.pages),
  };
}

function mergeWithDefaults(remote) {
  if (!remote || typeof remote !== 'object') {
    return cloneObj(defaultData);
  }
  const rawName = String(remote.personal?.name ?? '').trim();
  const rawDisplayName = String(remote.personal?.displayName ?? '').trim();
  const isLegacyDefaultName =
    rawName.toLowerCase() === 'marco' &&
    (!rawDisplayName || rawDisplayName.toLowerCase() === 'marco');

  return {
    personal: {
      ...defaultData.personal,
      ...(remote.personal || {}),
      ...(isLegacyDefaultName
        ? {
            name: defaultData.personal.name,
            displayName: defaultData.personal.displayName,
            headline: defaultData.personal.headline,
          }
        : {}),
      contacts: {
        ...defaultData.personal.contacts,
        ...(remote.personal?.contacts || {}),
      },
    },
    stats: Array.isArray(remote.stats) ? remote.stats : defaultData.stats,
    arsenal: {
      tech: Array.isArray(remote.arsenal?.tech)
        ? remote.arsenal.tech
        : defaultData.arsenal.tech,
      creative: Array.isArray(remote.arsenal?.creative)
        ? remote.arsenal.creative
        : defaultData.arsenal.creative,
      leadership: Array.isArray(remote.arsenal?.leadership)
        ? remote.arsenal.leadership
        : defaultData.arsenal.leadership,
    },
    projects: Array.isArray(remote.projects)
      ? remote.projects
      : defaultData.projects,
    gallery: Array.isArray(remote.gallery)
      ? remote.gallery
      : defaultData.gallery,
    leadershipPillars: Array.isArray(remote.leadershipPillars)
      ? remote.leadershipPillars
      : defaultData.leadershipPillars,
    siteConfig: mergeSiteConfig(remote.siteConfig),
  };
}

export function getInitialCachedContent() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return defaultData;
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return defaultData;
  }
}

function writeCachedContent(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors on mobile devices
  }
}

export async function fetchPortfolioContent() {
  if (!isFirebaseConfigured || !db) {
    return {
      data: cloneObj(defaultData),
      source: 'local',
      existsInDb: false,
    };
  }

  try {
    const snap = await getDoc(doc(db, COLLECTION_NAME, DOC_ID));
    if (snap.exists()) {
      const merged = mergeWithDefaults(snap.data());
      writeCachedContent(merged);
      return {
        data: merged,
        source: 'firestore',
        existsInDb: true,
      };
    }
    return {
      data: cloneObj(defaultData),
      source: 'default',
      existsInDb: false,
    };
  } catch (error) {
    console.warn('Firestore fetch failed, using default content:', error);
    return {
      data: getInitialCachedContent(),
      source: 'fallback',
      existsInDb: false,
      error,
    };
  }
}

function normalizeOptionalUrl(url) {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const VALID_URL_RE = /^https?:\/\/[^\s/?#]+([/?#][^\s]*)?$/i;
const VALID_EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const VALID_MAILTO_RE = /^mailto:[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}(\?[^\s]*)?$/i;
const VALID_CARD_RADII = new Set([
  '',
  'rounded-none',
  'rounded-lg',
  'rounded-xl',
  'rounded-2xl',
]);
const VALID_BENTO_KEYS = ['profile', 'academia', 'craft', 'terminal'];

function assertMaxLen(value, maxLen, label) {
  const str = String(value ?? '');
  if (str.length > maxLen) {
    throw new Error(`${label} cannot exceed ${maxLen} characters (currently ${str.length}).`);
  }
  return str;
}

function assertListBounds(list, minSize, maxSize, label) {
  if (!Array.isArray(list) || list.length < minSize || list.length > maxSize) {
    throw new Error(`${label} must contain between ${minSize} and ${maxSize} items.`);
  }
  return list;
}

function sanitizeOptionalUrl(raw, label) {
  const normalized = normalizeOptionalUrl(raw);
  if (!normalized) return '';
  if (normalized.length > 2000 || !VALID_URL_RE.test(normalized)) {
    throw new Error(`${label} must be a valid http(s):// URL without spaces.`);
  }
  return normalized;
}

function sanitizeOptionalHref(raw, label) {
  const href = String(raw ?? '').trim();
  if (!href) return '';
  const isValidHashOrPath =
    href.length <= 500 && (/^#[^\s]*$/.test(href) || /^\/[^\s]*$/.test(href));
  const isValidMailto = href.length <= 500 && VALID_MAILTO_RE.test(href);
  const isValidHttp = href.length <= 2000 && VALID_URL_RE.test(href);
  if (!isValidHashOrPath && !isValidMailto && !isValidHttp) {
    throw new Error(
      `${label} must be empty, start with # or /, or be a valid https:// or mailto: link (no spaces).`
    );
  }
  return href;
}

function sanitizeSlug(raw, fallbackIndex) {
  const cleaned = String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `page-${fallbackIndex + 1}`;
}

function sanitizeSiteConfig(rawConfig) {
  const merged = mergeSiteConfig(rawConfig);
  const rawTheme = merged.theme || {};
  const rawLoader = merged.loader || {};
  const rawLottie = merged.lottie || {};
  const rawNavbar = merged.navbar || {};
  const rawHero = merged.hero || {};
  const rawFooter = merged.footer || {};

  const cardRadius = String(rawTheme.cardRadius ?? 'rounded-xl');
  const loaderStyle = ['sketch', 'telemetry', 'shutter', 'lottie'].includes(rawLoader.style)
    ? rawLoader.style
    : 'sketch';
  const durationNum = Number(rawLoader.durationMs);
  const durationMs = Number.isFinite(durationNum)
    ? Math.min(5000, Math.max(500, durationNum))
    : 1450;

  const sourceType = ['preset', 'url', 'json'].includes(rawLottie.sourceType)
    ? rawLottie.sourceType
    : 'preset';
  const scope = ['global', 'hero'].includes(rawLottie.scope)
    ? rawLottie.scope
    : 'global';
  const opacityNum = Number(rawLottie.opacity);
  const speedNum = Number(rawLottie.speed);
  const blurNum = Number(rawLottie.blur);

  const lottieJson = assertMaxLen(rawLottie.customJson, 300000, 'Inline Lottie JSON');
  if (Boolean(rawLottie.enabled) && sourceType === 'json' && lottieJson.trim()) {
    try {
      JSON.parse(lottieJson);
    } catch {
      throw new Error('Custom Lottie JSON is not valid JSON.');
    }
  }

  const bentoOrder = (Array.isArray(rawHero.bentoOrder) ? rawHero.bentoOrder : VALID_BENTO_KEYS)
    .filter((k) => VALID_BENTO_KEYS.includes(k))
    .slice(0, 4);

  return {
    theme: {
      accentColor: normalizeHex(rawTheme.accentColor),
      cardRadius: VALID_CARD_RADII.has(cardRadius) ? cardRadius : 'rounded-xl',
      showDotGrid: Boolean(rawTheme.showDotGrid),
    },
    loader: {
      enabled: Boolean(rawLoader.enabled),
      style: loaderStyle,
      durationMs,
      oncePerSession: Boolean(rawLoader.oncePerSession),
      tagline: assertMaxLen(rawLoader.tagline, 200, 'Loader tagline'),
      lottiePreset: assertMaxLen(rawLoader.lottiePreset, 50, 'Loader Lottie preset'),
      lottieUrl: sanitizeOptionalUrl(rawLoader.lottieUrl, 'Loader Lottie URL'),
    },
    lottie: {
      enabled: Boolean(rawLottie.enabled),
      sourceType,
      preset: assertMaxLen(rawLottie.preset, 50, 'Lottie preset'),
      url: sanitizeOptionalUrl(rawLottie.url, 'Lottie URL'),
      customJson: lottieJson,
      scope,
      opacity: Number.isFinite(opacityNum) ? Math.min(1, Math.max(0, opacityNum)) : 0.2,
      speed: Number.isFinite(speedNum) ? Math.min(5, Math.max(0.1, speedNum)) : 0.75,
      blur: Number.isFinite(blurNum) ? Math.min(20, Math.max(0, blurNum)) : 0,
      loop: Boolean(rawLottie.loop),
      monochrome: Boolean(rawLottie.monochrome),
    },
    sections: assertListBounds(merged.sections, 1, 12, 'Page sections'),
    navbar: {
      brandText: assertMaxLen(rawNavbar.brandText, 120, 'Navbar brand text'),
      showUniversityTag: Boolean(rawNavbar.showUniversityTag),
      universityTag: assertMaxLen(rawNavbar.universityTag, 60, 'Navbar subtitle tag'),
      showCta: Boolean(rawNavbar.showCta),
      ctaLabel: assertMaxLen(rawNavbar.ctaLabel, 80, 'Navbar button text'),
      ctaHref: sanitizeOptionalHref(rawNavbar.ctaHref, 'Navbar CTA target link'),
      links: assertListBounds(rawNavbar.links, 0, 12, 'Navbar links'),
    },
    hero: {
      headline: assertMaxLen(rawHero.headline, 400, 'Hero headline'),
      subheadline: assertMaxLen(rawHero.subheadline, 800, 'Hero subheadline'),
      bentoOrder: bentoOrder.length ? bentoOrder : [...VALID_BENTO_KEYS],
      profileLabel: assertMaxLen(rawHero.profileLabel, 80, 'Profile card label'),
      academiaLabel: assertMaxLen(rawHero.academiaLabel, 80, 'Academia card label'),
      craftLabel: assertMaxLen(rawHero.craftLabel, 80, 'Craft card label'),
      craftTitle: assertMaxLen(rawHero.craftTitle, 160, 'Craft card title'),
      craftDesc: assertMaxLen(rawHero.craftDesc, 500, 'Craft card description'),
      craftTools: assertListBounds(rawHero.craftTools, 0, 20, 'Craft tools'),
      buttons: assertListBounds(rawHero.buttons, 0, 10, 'Hero buttons'),
    },
    footer: {
      eyebrow: assertMaxLen(rawFooter.eyebrow, 80, 'Footer eyebrow'),
      heading: assertMaxLen(rawFooter.heading, 300, 'Footer heading'),
      subheading: assertMaxLen(rawFooter.subheading, 600, 'Footer subheading'),
      buttons: assertListBounds(rawFooter.buttons, 0, 10, 'Footer buttons'),
    },
    pages: (merged.pages || []).slice(0, 15).map((page, idx) => ({
      ...page,
      slug: sanitizeSlug(page.slug || page.title, idx),
    })),
  };
}

export function sanitizeAndValidateContent(content) {
  const personal = content.personal || {};
  const contacts = personal.contacts || {};

  const name = String(personal.displayName || personal.name || '').trim();
  if (!name) {
    throw new Error('Display Name cannot be empty.');
  }
  assertMaxLen(name, 120, 'Display Name');

  const email = String(contacts.email ?? '').trim();
  if (email && (email.length > 254 || !VALID_EMAIL_RE.test(email))) {
    throw new Error('Contact Email must be a valid email address (or left empty).');
  }

  const bio = Array.isArray(personal.bio)
    ? personal.bio.map((p) => String(p ?? ''))
    : [];
  assertListBounds(bio, 1, 8, 'Bio');
  assertMaxLen(bio[0], 2000, 'Bio paragraph 1');

  const roles = Array.isArray(personal.roles)
    ? personal.roles.map((r) => String(r ?? '').trim()).filter(Boolean)
    : [];
  assertListBounds(roles, 0, 16, 'Roles list');

  const stats = assertListBounds(content.stats, 1, 8, 'Stats strip');
  const leadershipPillars = assertListBounds(
    content.leadershipPillars,
    1,
    8,
    'Leadership Pillars'
  );
  const projects = assertListBounds(
    Array.isArray(content.projects) ? content.projects : [],
    0,
    40,
    'Projects list'
  );
  const gallery = assertListBounds(
    Array.isArray(content.gallery) ? content.gallery : [],
    0,
    40,
    'Gallery list'
  );
  const arsenalTech = assertListBounds(
    Array.isArray(content.arsenal?.tech) ? content.arsenal.tech : [],
    0,
    25,
    'Tech arsenal'
  );
  const arsenalCreative = assertListBounds(
    Array.isArray(content.arsenal?.creative) ? content.arsenal.creative : [],
    0,
    25,
    'Creative arsenal'
  );
  const arsenalLeadership = assertListBounds(
    Array.isArray(content.arsenal?.leadership) ? content.arsenal.leadership : [],
    0,
    25,
    'Leadership arsenal'
  );

  const siteConfig = sanitizeSiteConfig(content.siteConfig);

  const clean = {
    personal: {
      name,
      displayName: name,
      headline: assertMaxLen(personal.headline, 300, 'Personal headline'),
      subheadline: assertMaxLen(personal.subheadline, 600, 'Personal subheadline'),
      university: assertMaxLen(personal.university, 200, 'University'),
      faculty: assertMaxLen(personal.faculty, 200, 'Faculty'),
      statusBadge: assertMaxLen(personal.statusBadge, 120, 'Status Badge'),
      location: assertMaxLen(personal.location, 120, 'Location'),
      bio,
      roles,
      contacts: {
        email,
        github: sanitizeOptionalUrl(contacts.github, 'GitHub URL'),
        linkedin: sanitizeOptionalUrl(contacts.linkedin, 'LinkedIn URL'),
        instagram: sanitizeOptionalUrl(contacts.instagram, 'Instagram URL'),
        youtube: sanitizeOptionalUrl(contacts.youtube, 'YouTube URL'),
      },
    },
    stats,
    arsenal: {
      tech: arsenalTech,
      creative: arsenalCreative,
      leadership: arsenalLeadership,
    },
    projects,
    gallery,
    leadershipPillars,
    siteConfig,
  };

  if (estimateJsonKb(clean) > 950) {
    throw new Error(
      'Total document size exceeds 950 KB (Firestore 1 MB limit). Replace a few uploaded photos with external image URLs.'
    );
  }

  return clean;
}

export async function savePortfolioContent(content) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Add VITE_FIREBASE_* environment variables.');
  }

  const clean = sanitizeAndValidateContent(content);
  const payload = {
    ...clean,
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, COLLECTION_NAME, DOC_ID), payload);
  writeCachedContent(clean);
  return clean;
}
