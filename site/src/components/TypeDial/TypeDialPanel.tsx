'use client';

import { useEffect, useRef } from 'react';
import { DialRoot, useDialKit } from 'dialkit';
import 'dialkit/styles.css';

/* Baseline values currently baked into fonts.css and type.css. */
const CSS_DEFAULTS = {
  roundness: 28,
  displayRoundness: 40,
  opticalSize: 'auto',
  manualOpsz: 14,
  features: {
    singleStoryA: true,
    openFigures: false,
    roundDots: true,
    disambiguate: false,
    brokenCurrency: false,
    contextual: true,
    typedArrows: true,
  },
  hero: { weight: 750, size: 70, leading: 1.06, tracking: 0 },
  intro: { weight: 600, size: 28, leading: 1.3, tracking: 0 },
  companyH1: { weight: 620, size: 64, leading: 1.06, tracking: -0.02 },
  banners: { weight: 740, leading: 0.96, tracking: -0.025 },
  sectionHeadings: {
    weight: 720,
    homeSize: 24,
    caseH2Size: 40,
    leading: 1.18,
    tracking: -0.015,
  },
  cardItems: {
    weight: 640,
    cardSize: 22,
    releaseSize: 21,
    projectSize: 19,
    leading: 1.22,
    tracking: -0.01,
  },
  lead: { weight: 450, size: 20, leading: 1.38, tracking: -0.005 },
  experienceRows: { weight: 480, size: 18, leading: 1.25, tracking: 0 },
  body: { weight: 420, size: 18, leading: 28, tracking: 0 },
  quote: { weight: 500, size: 22, leading: 30 },
  smallUi: { weight: 460, size: 15, leading: 1.45, tracking: 0 },
} as const;

const MANAGED_VARS = [
  '--font-roundness',
  '--font-display-roundness',
  '--font-optical-sizing',
  '--font-variation-body',
  '--font-variation-display',
  '--font-features',
  '--font-features-tabular',
  '--type-hero-weight',
  '--type-hero-size',
  '--type-hero-leading',
  '--type-hero-tracking',
  '--type-intro-weight',
  '--type-intro-size',
  '--type-intro-leading',
  '--type-intro-tracking',
  '--type-title-weight',
  '--type-title-size',
  '--type-title-leading',
  '--type-title-tracking',
  '--type-banner-weight',
  '--type-banner-leading',
  '--type-banner-tracking',
  '--type-section-heading-weight',
  '--type-section-heading-size',
  '--type-section-heading-leading',
  '--type-section-heading-tracking',
  '--type-section-size',
  '--type-card-weight',
  '--type-card-size',
  '--type-release-size',
  '--type-item-compact-size',
  '--type-card-leading',
  '--type-card-tracking',
  '--type-lead-weight',
  '--type-lead-size',
  '--type-lead-leading',
  '--type-lead-tracking',
  '--type-timeline-weight',
  '--type-timeline-size',
  '--type-timeline-leading',
  '--type-timeline-tracking',
  '--type-body-weight',
  '--type-body-size',
  '--type-body-leading',
  '--type-body-tracking',
  '--type-quote-weight',
  '--type-quote-size',
  '--type-quote-leading',
  '--type-small-weight',
  '--type-small-size',
  '--type-small-leading',
  '--type-small-tracking',
] as const;

function buildFeatures(f: {
  singleStoryA: boolean;
  openFigures: boolean;
  roundDots: boolean;
  disambiguate: boolean;
  brokenCurrency: boolean;
  contextual: boolean;
  typedArrows: boolean;
}): string {
  const tags: string[] = [];
  tags.push(`"ss01" ${f.singleStoryA ? 1 : 0}`);
  if (f.disambiguate) tags.push('"ss02" 1');
  if (f.openFigures) tags.push('"ss03" 1');
  if (f.brokenCurrency) tags.push('"ss04" 1');
  if (f.roundDots) tags.push('"ss05" 1');
  if (!f.contextual) tags.push('"calt" 0');
  if (!f.typedArrows) tags.push('"clig" 0');
  return tags.join(', ');
}

function fmtEm(n: number): string {
  return n === 0 ? '0' : `${Number(n.toFixed(3))}em`;
}

export default function TypeDialPanel() {
  const cssDiffRef = useRef<Record<string, string>>({});

  // Literal values are kept inline here so DialKit's "Save changes" writer can
  // patch defaults straight back into this call.
  const v = useDialKit(
    'Allo Typography',
    {
      roundness: [28, 0, 100, 1],
      displayRoundness: [40, 0, 100, 1],
      opticalSize: {
        type: 'select',
        options: [
          { value: 'auto', label: 'Auto (opsz)' },
          { value: 'manual', label: 'Manual opsz' },
        ],
        default: 'auto',
      },
      manualOpsz: [14, 9, 32, 1],
      features: {
        _collapsed: true,
        singleStoryA: true,
        openFigures: false,
        roundDots: true,
        disambiguate: false,
        brokenCurrency: false,
        contextual: true,
        typedArrows: true,
      },
      hero: {
        _collapsed: true,
        weight: [750, 100, 900, 10],
        size: [70, 32, 96, 1],
        leading: [1.06, 0.9, 1.35, 0.02],
        tracking: [0, -0.05, 0.03, 0.005],
      },
      intro: {
        _collapsed: true,
        weight: [600, 100, 900, 10],
        size: [28, 18, 40, 1],
        leading: [1.3, 1.0, 1.5, 0.02],
        tracking: [0, -0.04, 0.03, 0.005],
      },
      companyH1: {
        _collapsed: true,
        weight: [620, 100, 900, 10],
        size: [64, 36, 88, 1],
        leading: [1.06, 0.9, 1.35, 0.02],
        tracking: [-0.02, -0.05, 0.03, 0.005],
      },
      banners: {
        _collapsed: true,
        weight: [740, 100, 900, 10],
        leading: [0.96, 0.85, 1.25, 0.01],
        tracking: [-0.025, -0.06, 0.02, 0.005],
      },
      sectionHeadings: {
        _collapsed: true,
        weight: [720, 100, 900, 10],
        homeSize: [24, 16, 38, 1],
        caseH2Size: [40, 24, 56, 1],
        leading: [1.18, 1.0, 1.5, 0.02],
        tracking: [-0.015, -0.04, 0.03, 0.005],
      },
      cardItems: {
        _collapsed: true,
        weight: [640, 100, 900, 10],
        cardSize: [22, 16, 34, 1],
        releaseSize: [21, 16, 30, 1],
        projectSize: [19, 15, 28, 1],
        leading: [1.22, 1.0, 1.5, 0.02],
        tracking: [-0.01, -0.04, 0.03, 0.005],
      },
      lead: {
        _collapsed: true,
        weight: [450, 100, 900, 10],
        size: [20, 16, 30, 1],
        leading: [1.38, 1.1, 1.7, 0.02],
        tracking: [-0.005, -0.03, 0.03, 0.005],
      },
      experienceRows: {
        _collapsed: true,
        weight: [480, 100, 900, 10],
        size: [18, 14, 26, 1],
        leading: [1.25, 1.0, 1.5, 0.02],
        tracking: [0, -0.03, 0.03, 0.005],
      },
      body: {
        _collapsed: true,
        weight: [420, 100, 900, 10],
        size: [18, 14, 24, 1],
        leading: [28, 20, 40, 1],
        tracking: [0, -0.03, 0.04, 0.005],
      },
      quote: {
        _collapsed: true,
        weight: [500, 400, 600, 100],
        size: [22, 16, 30, 1],
        leading: [30, 20, 42, 1],
      },
      smallUi: {
        _collapsed: true,
        weight: [460, 100, 900, 10],
        size: [15, 12, 18, 1],
        leading: [1.45, 1.1, 1.7, 0.05],
        tracking: [0, -0.02, 0.04, 0.005],
      },
      copyCss: { type: 'action', label: 'Copy changed CSS tokens' },
    },
    {
      id: 'allo-typography',
      persist: { key: 'allo-type-tuning-v5', presets: true },
      onAction: (action) => {
        if (action !== 'copyCss') return;
        const entries = Object.entries(cssDiffRef.current);
        const css = entries.length
          ? `:root {\n${entries.map(([k, val]) => `  ${k}: ${val};`).join('\n')}\n}`
          : '/* All typography tokens are at defaults */';
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard.writeText(css);
        } else {
          window.prompt('Copy CSS tokens:', css);
        }
      },
    },
  );

  useEffect(() => {
    const root = document.documentElement;
    const diff: Record<string, string> = {};

    const sync = (prop: string, val: string, isDefault: boolean) => {
      if (isDefault) {
        root.style.removeProperty(prop);
      } else {
        root.style.setProperty(prop, val);
        diff[prop] = val;
      }
    };

    const rondChanged = v.roundness !== CSS_DEFAULTS.roundness;
    const displayRondChanged = v.displayRoundness !== CSS_DEFAULTS.displayRoundness;
    const manualOpsz = v.opticalSize === 'manual';

    sync('--font-roundness', String(v.roundness), !rondChanged);
    sync('--font-display-roundness', String(v.displayRoundness), !displayRondChanged);
    sync('--font-optical-sizing', manualOpsz ? 'none' : 'auto', !manualOpsz);
    sync(
      '--font-variation-body',
      manualOpsz
        ? `"ROND" ${v.roundness}, "opsz" ${v.manualOpsz}`
        : `"ROND" ${v.roundness}`,
      !rondChanged && !manualOpsz,
    );
    sync(
      '--font-variation-display',
      manualOpsz
        ? `"ROND" ${v.displayRoundness}, "opsz" ${v.manualOpsz}`
        : `"ROND" ${v.displayRoundness}`,
      !displayRondChanged && !manualOpsz,
    );

    const featStr = buildFeatures(v.features);
    const featDefault = featStr === '"ss01" 1, "ss05" 1';
    sync('--font-features', featStr, featDefault);
    sync('--font-features-tabular', `${featStr}, "tnum" 1`, featDefault);

    sync('--type-hero-weight', String(v.hero.weight), v.hero.weight === CSS_DEFAULTS.hero.weight);
    sync('--type-hero-size', `${v.hero.size}px`, v.hero.size === CSS_DEFAULTS.hero.size);
    sync('--type-hero-leading', String(Number(v.hero.leading.toFixed(2))), v.hero.leading === CSS_DEFAULTS.hero.leading);
    sync('--type-hero-tracking', fmtEm(v.hero.tracking), v.hero.tracking === CSS_DEFAULTS.hero.tracking);

    sync('--type-intro-weight', String(v.intro.weight), v.intro.weight === CSS_DEFAULTS.intro.weight);
    sync('--type-intro-size', `${v.intro.size}px`, v.intro.size === CSS_DEFAULTS.intro.size);
    sync('--type-intro-leading', String(Number(v.intro.leading.toFixed(2))), v.intro.leading === CSS_DEFAULTS.intro.leading);
    sync('--type-intro-tracking', fmtEm(v.intro.tracking), v.intro.tracking === CSS_DEFAULTS.intro.tracking);

    sync('--type-title-weight', String(v.companyH1.weight), v.companyH1.weight === CSS_DEFAULTS.companyH1.weight);
    sync('--type-title-size', `${v.companyH1.size}px`, v.companyH1.size === CSS_DEFAULTS.companyH1.size);
    sync('--type-title-leading', String(Number(v.companyH1.leading.toFixed(2))), v.companyH1.leading === CSS_DEFAULTS.companyH1.leading);
    sync('--type-title-tracking', fmtEm(v.companyH1.tracking), v.companyH1.tracking === CSS_DEFAULTS.companyH1.tracking);

    sync('--type-banner-weight', String(v.banners.weight), v.banners.weight === CSS_DEFAULTS.banners.weight);
    sync('--type-banner-leading', String(Number(v.banners.leading.toFixed(2))), v.banners.leading === CSS_DEFAULTS.banners.leading);
    sync('--type-banner-tracking', fmtEm(v.banners.tracking), v.banners.tracking === CSS_DEFAULTS.banners.tracking);

    sync(
      '--type-section-heading-weight',
      String(v.sectionHeadings.weight),
      v.sectionHeadings.weight === CSS_DEFAULTS.sectionHeadings.weight,
    );
    sync(
      '--type-section-heading-size',
      `${v.sectionHeadings.homeSize}px`,
      v.sectionHeadings.homeSize === CSS_DEFAULTS.sectionHeadings.homeSize,
    );
    sync(
      '--type-section-size',
      `${v.sectionHeadings.caseH2Size}px`,
      v.sectionHeadings.caseH2Size === CSS_DEFAULTS.sectionHeadings.caseH2Size,
    );
    sync(
      '--type-section-heading-leading',
      String(Number(v.sectionHeadings.leading.toFixed(2))),
      v.sectionHeadings.leading === CSS_DEFAULTS.sectionHeadings.leading,
    );
    sync(
      '--type-section-heading-tracking',
      fmtEm(v.sectionHeadings.tracking),
      v.sectionHeadings.tracking === CSS_DEFAULTS.sectionHeadings.tracking,
    );

    sync('--type-card-weight', String(v.cardItems.weight), v.cardItems.weight === CSS_DEFAULTS.cardItems.weight);
    sync('--type-card-size', `${v.cardItems.cardSize}px`, v.cardItems.cardSize === CSS_DEFAULTS.cardItems.cardSize);
    sync('--type-release-size', `${v.cardItems.releaseSize}px`, v.cardItems.releaseSize === CSS_DEFAULTS.cardItems.releaseSize);
    sync('--type-item-compact-size', `${v.cardItems.projectSize}px`, v.cardItems.projectSize === CSS_DEFAULTS.cardItems.projectSize);
    sync('--type-card-leading', String(Number(v.cardItems.leading.toFixed(2))), v.cardItems.leading === CSS_DEFAULTS.cardItems.leading);
    sync('--type-card-tracking', fmtEm(v.cardItems.tracking), v.cardItems.tracking === CSS_DEFAULTS.cardItems.tracking);

    sync('--type-lead-weight', String(v.lead.weight), v.lead.weight === CSS_DEFAULTS.lead.weight);
    sync('--type-lead-size', `${v.lead.size}px`, v.lead.size === CSS_DEFAULTS.lead.size);
    sync('--type-lead-leading', String(Number(v.lead.leading.toFixed(2))), v.lead.leading === CSS_DEFAULTS.lead.leading);
    sync('--type-lead-tracking', fmtEm(v.lead.tracking), v.lead.tracking === CSS_DEFAULTS.lead.tracking);

    sync(
      '--type-timeline-weight',
      String(v.experienceRows.weight),
      v.experienceRows.weight === CSS_DEFAULTS.experienceRows.weight,
    );
    sync(
      '--type-timeline-size',
      `${v.experienceRows.size}px`,
      v.experienceRows.size === CSS_DEFAULTS.experienceRows.size,
    );
    sync(
      '--type-timeline-leading',
      String(Number(v.experienceRows.leading.toFixed(2))),
      v.experienceRows.leading === CSS_DEFAULTS.experienceRows.leading,
    );
    sync(
      '--type-timeline-tracking',
      fmtEm(v.experienceRows.tracking),
      v.experienceRows.tracking === CSS_DEFAULTS.experienceRows.tracking,
    );

    sync('--type-body-weight', String(v.body.weight), v.body.weight === CSS_DEFAULTS.body.weight);
    sync('--type-body-size', `${v.body.size}px`, v.body.size === CSS_DEFAULTS.body.size);
    sync('--type-body-leading', `${v.body.leading}px`, v.body.leading === CSS_DEFAULTS.body.leading);
    sync('--type-body-tracking', fmtEm(v.body.tracking), v.body.tracking === CSS_DEFAULTS.body.tracking);

    sync('--type-quote-weight', String(v.quote.weight), v.quote.weight === CSS_DEFAULTS.quote.weight);
    sync('--type-quote-size', `${v.quote.size}px`, v.quote.size === CSS_DEFAULTS.quote.size);
    sync('--type-quote-leading', `${v.quote.leading}px`, v.quote.leading === CSS_DEFAULTS.quote.leading);

    sync('--type-small-weight', String(v.smallUi.weight), v.smallUi.weight === CSS_DEFAULTS.smallUi.weight);
    sync('--type-small-size', `${v.smallUi.size}px`, v.smallUi.size === CSS_DEFAULTS.smallUi.size);
    sync('--type-small-leading', String(Number(v.smallUi.leading.toFixed(2))), v.smallUi.leading === CSS_DEFAULTS.smallUi.leading);
    sync('--type-small-tracking', fmtEm(v.smallUi.tracking), v.smallUi.tracking === CSS_DEFAULTS.smallUi.tracking);

    cssDiffRef.current = diff;
  }, [v]);

  useEffect(() => {
    const root = document.documentElement;
    return () => {
      for (const prop of MANAGED_VARS) {
        root.style.removeProperty(prop);
      }
    };
  }, []);

  return <DialRoot position="top-right" theme="light" defaultOpen productionEnabled />;
}
