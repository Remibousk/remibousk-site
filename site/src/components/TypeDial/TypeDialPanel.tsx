'use client';

import { useEffect, useRef } from 'react';
import { DialRoot, DialStore, useDialKit } from 'dialkit';
import 'dialkit/styles.css';

const PANEL_ID = 'allo-typography';
const STYLE_ID = 'type-dial-overrides';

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

function fmtNum(n: number): string {
  return String(Number(n.toFixed(2)));
}

function fmtClamp(minPx: number, fluid: string, maxPx: number): string {
  return `clamp(${Math.min(minPx, maxPx)}px, ${fluid}, ${maxPx}px)`;
}

type Scope = 'root' | 'tabletUp' | 'desktopUp';

type TokenRule = {
  prop: string;
  value: string;
  scope: Scope;
  changed: boolean;
};

function formatCss(rules: TokenRule[], selector: ':root' | ':root:root'): string {
  const list = rules.filter((r) => r.changed);
  if (!list.length) return '';

  const byScope: Record<Scope, TokenRule[]> = {
    root: [],
    tabletUp: [],
    desktopUp: [],
  };
  for (const r of list) byScope[r.scope].push(r);

  const blocks: string[] = [];
  if (byScope.root.length) {
    blocks.push(
      `${selector} {\n${byScope.root.map((r) => `  ${r.prop}: ${r.value};`).join('\n')}\n}`,
    );
  }
  if (byScope.tabletUp.length) {
    blocks.push(
      `@media (min-width: 810px) {\n  ${selector} {\n${byScope.tabletUp.map((r) => `    ${r.prop}: ${r.value};`).join('\n')}\n  }\n}`,
    );
  }
  if (byScope.desktopUp.length) {
    blocks.push(
      `@media (min-width: 1200px) {\n  ${selector} {\n${byScope.desktopUp.map((r) => `    ${r.prop}: ${r.value};`).join('\n')}\n  }\n}`,
    );
  }
  return blocks.join('\n\n');
}

export default function TypeDialPanel() {
  const changedCssRef = useRef('');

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
      id: PANEL_ID,
      persist: { key: 'allo-type-tuning-v5', presets: true },
      onAction: (action) => {
        if (action !== 'copyCss') return;
        const css =
          changedCssRef.current || '/* All typography tokens are at defaults */';
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard.writeText(css);
        } else {
          window.prompt('Copy CSS tokens:', css);
        }
      },
    },
  );

  useEffect(() => {
    const defaults = DialStore.getDefaults(PANEL_ID);
    const isChanged = (path: string, current: unknown) =>
      defaults !== undefined && defaults[path] !== current;

    const rondChanged = isChanged('roundness', v.roundness);
    const displayRondChanged = isChanged('displayRoundness', v.displayRoundness);
    const opszModeChanged = isChanged('opticalSize', v.opticalSize);
    const manualOpsz = v.opticalSize === 'manual';
    const manualOpszChanged = manualOpsz && isChanged('manualOpsz', v.manualOpsz);

    const featStr = buildFeatures(v.features);
    const featChanged =
      isChanged('features.singleStoryA', v.features.singleStoryA) ||
      isChanged('features.openFigures', v.features.openFigures) ||
      isChanged('features.roundDots', v.features.roundDots) ||
      isChanged('features.disambiguate', v.features.disambiguate) ||
      isChanged('features.brokenCurrency', v.features.brokenCurrency) ||
      isChanged('features.contextual', v.features.contextual) ||
      isChanged('features.typedArrows', v.features.typedArrows);

    const rules: TokenRule[] = [
      { prop: '--font-roundness', value: String(v.roundness), scope: 'root', changed: rondChanged },
      { prop: '--font-display-roundness', value: String(v.displayRoundness), scope: 'root', changed: displayRondChanged },
      { prop: '--font-optical-sizing', value: manualOpsz ? 'none' : 'auto', scope: 'root', changed: opszModeChanged },
      {
        prop: '--font-variation-body',
        value: manualOpsz
          ? `"ROND" ${v.roundness}, "opsz" ${v.manualOpsz}`
          : `"ROND" ${v.roundness}`,
        scope: 'root',
        changed: rondChanged || opszModeChanged || manualOpszChanged,
      },
      {
        prop: '--font-variation-display',
        value: manualOpsz
          ? `"ROND" ${v.displayRoundness}, "opsz" ${v.manualOpsz}`
          : `"ROND" ${v.displayRoundness}`,
        scope: 'root',
        changed: displayRondChanged || opszModeChanged || manualOpszChanged,
      },
      { prop: '--font-features', value: featStr, scope: 'root', changed: featChanged },
      { prop: '--font-features-tabular', value: `${featStr}, "tnum" 1`, scope: 'root', changed: featChanged },

      { prop: '--type-hero-weight', value: String(v.hero.weight), scope: 'root', changed: isChanged('hero.weight', v.hero.weight) },
      { prop: '--type-hero-size', value: fmtClamp(36, '6.4vw', v.hero.size), scope: 'root', changed: isChanged('hero.size', v.hero.size) },
      { prop: '--type-hero-leading', value: fmtNum(v.hero.leading), scope: 'root', changed: isChanged('hero.leading', v.hero.leading) },
      { prop: '--type-hero-tracking', value: fmtEm(v.hero.tracking), scope: 'root', changed: isChanged('hero.tracking', v.hero.tracking) },

      { prop: '--type-intro-weight', value: String(v.intro.weight), scope: 'root', changed: isChanged('intro.weight', v.intro.weight) },
      { prop: '--type-intro-size', value: `${v.intro.size}px`, scope: 'tabletUp', changed: isChanged('intro.size', v.intro.size) },
      { prop: '--type-intro-leading', value: fmtNum(v.intro.leading), scope: 'root', changed: isChanged('intro.leading', v.intro.leading) },
      { prop: '--type-intro-tracking', value: fmtEm(v.intro.tracking), scope: 'root', changed: isChanged('intro.tracking', v.intro.tracking) },

      { prop: '--type-title-weight', value: String(v.companyH1.weight), scope: 'root', changed: isChanged('companyH1.weight', v.companyH1.weight) },
      { prop: '--type-title-size', value: fmtClamp(40, '6vw', v.companyH1.size), scope: 'root', changed: isChanged('companyH1.size', v.companyH1.size) },
      { prop: '--type-title-leading', value: fmtNum(v.companyH1.leading), scope: 'root', changed: isChanged('companyH1.leading', v.companyH1.leading) },
      { prop: '--type-title-tracking', value: fmtEm(v.companyH1.tracking), scope: 'root', changed: isChanged('companyH1.tracking', v.companyH1.tracking) },

      { prop: '--type-banner-weight', value: String(v.banners.weight), scope: 'root', changed: isChanged('banners.weight', v.banners.weight) },
      { prop: '--type-banner-leading', value: fmtNum(v.banners.leading), scope: 'root', changed: isChanged('banners.leading', v.banners.leading) },
      { prop: '--type-banner-tracking', value: fmtEm(v.banners.tracking), scope: 'root', changed: isChanged('banners.tracking', v.banners.tracking) },

      { prop: '--type-section-heading-weight', value: String(v.sectionHeadings.weight), scope: 'root', changed: isChanged('sectionHeadings.weight', v.sectionHeadings.weight) },
      { prop: '--type-section-heading-size', value: `${v.sectionHeadings.homeSize}px`, scope: 'tabletUp', changed: isChanged('sectionHeadings.homeSize', v.sectionHeadings.homeSize) },
      { prop: '--type-section-size', value: fmtClamp(28, '4vw', v.sectionHeadings.caseH2Size), scope: 'root', changed: isChanged('sectionHeadings.caseH2Size', v.sectionHeadings.caseH2Size) },
      { prop: '--type-section-heading-leading', value: fmtNum(v.sectionHeadings.leading), scope: 'root', changed: isChanged('sectionHeadings.leading', v.sectionHeadings.leading) },
      { prop: '--type-section-heading-tracking', value: fmtEm(v.sectionHeadings.tracking), scope: 'root', changed: isChanged('sectionHeadings.tracking', v.sectionHeadings.tracking) },

      { prop: '--type-card-weight', value: String(v.cardItems.weight), scope: 'root', changed: isChanged('cardItems.weight', v.cardItems.weight) },
      { prop: '--type-card-size', value: `${v.cardItems.cardSize}px`, scope: 'tabletUp', changed: isChanged('cardItems.cardSize', v.cardItems.cardSize) },
      { prop: '--type-release-size', value: `${v.cardItems.releaseSize}px`, scope: 'tabletUp', changed: isChanged('cardItems.releaseSize', v.cardItems.releaseSize) },
      { prop: '--type-item-compact-size', value: `${v.cardItems.projectSize}px`, scope: 'tabletUp', changed: isChanged('cardItems.projectSize', v.cardItems.projectSize) },
      { prop: '--type-card-leading', value: fmtNum(v.cardItems.leading), scope: 'root', changed: isChanged('cardItems.leading', v.cardItems.leading) },
      { prop: '--type-card-tracking', value: fmtEm(v.cardItems.tracking), scope: 'root', changed: isChanged('cardItems.tracking', v.cardItems.tracking) },

      { prop: '--type-lead-weight', value: String(v.lead.weight), scope: 'root', changed: isChanged('lead.weight', v.lead.weight) },
      { prop: '--type-lead-size', value: `${v.lead.size}px`, scope: 'tabletUp', changed: isChanged('lead.size', v.lead.size) },
      { prop: '--type-lead-leading', value: fmtNum(v.lead.leading), scope: 'root', changed: isChanged('lead.leading', v.lead.leading) },
      { prop: '--type-lead-tracking', value: fmtEm(v.lead.tracking), scope: 'root', changed: isChanged('lead.tracking', v.lead.tracking) },

      { prop: '--type-timeline-weight', value: String(v.experienceRows.weight), scope: 'root', changed: isChanged('experienceRows.weight', v.experienceRows.weight) },
      { prop: '--type-timeline-size', value: `${v.experienceRows.size}px`, scope: 'tabletUp', changed: isChanged('experienceRows.size', v.experienceRows.size) },
      { prop: '--type-timeline-leading', value: fmtNum(v.experienceRows.leading), scope: 'root', changed: isChanged('experienceRows.leading', v.experienceRows.leading) },
      { prop: '--type-timeline-tracking', value: fmtEm(v.experienceRows.tracking), scope: 'root', changed: isChanged('experienceRows.tracking', v.experienceRows.tracking) },

      { prop: '--type-body-weight', value: String(v.body.weight), scope: 'root', changed: isChanged('body.weight', v.body.weight) },
      { prop: '--type-body-size', value: `${v.body.size}px`, scope: 'tabletUp', changed: isChanged('body.size', v.body.size) },
      { prop: '--type-body-leading', value: `${v.body.leading}px`, scope: 'desktopUp', changed: isChanged('body.leading', v.body.leading) },
      { prop: '--type-body-tracking', value: fmtEm(v.body.tracking), scope: 'root', changed: isChanged('body.tracking', v.body.tracking) },

      { prop: '--type-quote-weight', value: String(v.quote.weight), scope: 'root', changed: isChanged('quote.weight', v.quote.weight) },
      { prop: '--type-quote-size', value: `${v.quote.size}px`, scope: 'tabletUp', changed: isChanged('quote.size', v.quote.size) },
      { prop: '--type-quote-leading', value: `${v.quote.leading}px`, scope: 'desktopUp', changed: isChanged('quote.leading', v.quote.leading) },

      { prop: '--type-small-weight', value: String(v.smallUi.weight), scope: 'root', changed: isChanged('smallUi.weight', v.smallUi.weight) },
      { prop: '--type-small-size', value: `${v.smallUi.size}px`, scope: 'tabletUp', changed: isChanged('smallUi.size', v.smallUi.size) },
      { prop: '--type-small-leading', value: fmtNum(v.smallUi.leading), scope: 'root', changed: isChanged('smallUi.leading', v.smallUi.leading) },
      { prop: '--type-small-tracking', value: fmtEm(v.smallUi.tracking), scope: 'root', changed: isChanged('smallUi.tracking', v.smallUi.tracking) },
    ];

    let styleEl = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = formatCss(rules, ':root:root');
    changedCssRef.current = formatCss(rules, ':root');
  }, [v]);

  useEffect(() => {
    return () => {
      document.getElementById(STYLE_ID)?.remove();
    };
  }, []);

  return <DialRoot position="top-right" theme="light" defaultOpen productionEnabled />;
}
