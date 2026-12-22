import { DEFAULT_ARTICLES } from '../data/siteData';
import { HERO_SLIDES } from '../data/heroSlides';
import {
  LOCALIZED_CULTURE_HIGHLIGHTS,
  LOCALIZED_DEFAULT_ARTICLES,
  LOCALIZED_FIGURES,
  LOCALIZED_LANDMARKS,
  LOCALIZED_NEIGHBORHOODS,
  LOCALIZED_OVERVIEW_FACTS,
  LOCALIZED_STUDENT_TEAM,
  LOCALIZED_TIMELINE,
  LOCALIZED_VIDEOS,
} from '../i18n/localizedContent';
import { TRANSLATIONS } from '../i18n/translations';
import { NewsArticle } from '../types/content';
import { ADMIN_DIGEST_EXPORT, ADMIN_SALT_EXPORT } from './auth';

function escapeJsonForScript(data: unknown): string {
  return JSON.stringify(data).replace(/<\//g, '<\\/');
}

export function generateStandaloneHtml(
  articles: NewsArticle[] = DEFAULT_ARTICLES,
  sheetUrl = ''
): string {
  const initialDataJson = escapeJsonForScript({
    articles,
    sheetUrl,
    localizedArticles: LOCALIZED_DEFAULT_ARTICLES,
    highlights: LOCALIZED_CULTURE_HIGHLIGHTS,
    overviewFacts: LOCALIZED_OVERVIEW_FACTS,
    figures: LOCALIZED_FIGURES,
    neighborhoods: LOCALIZED_NEIGHBORHOODS,
    timeline: LOCALIZED_TIMELINE,
    landmarks: LOCALIZED_LANDMARKS,
    videos: LOCALIZED_VIDEOS,
    team: LOCALIZED_STUDENT_TEAM,
    heroSlides: HERO_SLIDES,
    translations: TRANSLATIONS,
  });

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>رياض الخبراء</title>
  <meta name="description" content="دليل شامل يعرّف بأخبار محافظة رياض الخبراء وتاريخها وأبرز شخصياتها وأحيائها ومعالمها التراثية ومحمية الناصرية البرية." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --paper: #F8F7F4;
      --surface: #FFFFFF;
      --sand: #EFECE5;
      --line: #DFDAD0;
      --ink: #1A1816;
      --muted: #5C574F;
      --palm: #1B4332;
      --palm-hover: #143325;
      --ochre: #8A6035;
      --font-display: "Amiri", Georgia, serif;
      --font-sans: "IBM Plex Sans Arabic", system-ui, sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; font-family: var(--font-sans); background: var(--paper); color: var(--ink); }
    body { line-height: 1.7; overflow-x: hidden; }
    h1, h2, h3, h4, .display { font-family: var(--font-display); }
    a { color: inherit; text-decoration: none; }
    img { display: block; max-width: 100%; }
    .container { max-width: 1152px; margin: 0 auto; padding: 0 24px; }
    .tabular { font-variant-numeric: tabular-nums; }
    .kicker { font-size: 12px; font-weight: 600; color: var(--ochre); margin-bottom: 8px; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 9px 18px; border-radius: 6px; border: 1px solid transparent;
      font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer;
      white-space: nowrap; transition: background 0.15s ease, opacity 0.15s ease;
    }
    .btn-primary { background: var(--palm); color: #fff; }
    .btn-primary:hover { background: var(--palm-hover); }
    .btn-outline { background: transparent; border-color: var(--line); color: var(--ink); }
    .btn-outline:hover { background: var(--sand); }
    .btn-hero-primary { background: #fff; color: var(--ink); }
    .btn-hero-primary:hover { background: var(--paper); }
    .btn-hero-outline { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.5); color: #fff; backdrop-filter: blur(4px); }
    .btn-hero-outline:hover { background: rgba(255,255,255,0.22); }
    .btn-danger { background: #991B1B; color: #fff; }

    header { position: sticky; top: 0; z-index: 40; background: rgba(248, 247, 244, 0.96); backdrop-filter: blur(6px); border-bottom: 1px solid var(--line); }
    .header-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 64px; }
    .brand { font-family: var(--font-display); font-size: 24px; font-weight: 700; white-space: nowrap; }
    nav.desktop { display: flex; gap: 20px; font-size: 14px; font-weight: 500; color: var(--muted); align-items: center; }
    nav.desktop a:hover, nav.desktop button:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 8px; text-decoration-color: var(--palm); }
    nav.desktop button { background: none; border: 0; color: inherit; font: inherit; cursor: pointer; white-space: nowrap; }
    .header-actions { display: flex; align-items: center; gap: 10px; }
    .lang-select { width: auto; padding: 6px 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--ink); font-size: 12px; font-weight: 600; cursor: pointer; }
    @media (max-width: 960px) { nav.desktop { display: none; } }

    section { padding: 72px 0; border-top: 1px solid var(--line); }
    section.alt { background: var(--surface); }

    /* Full-bleed Hero */
    .hero-full { position: relative; padding: 0; border-top: 0; min-height: 540px; display: flex; align-items: flex-end; overflow: hidden; background: #1A1816; }
    .hero-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.04); transition: opacity 1s ease, transform 1s ease; pointer-events: none; }
    .hero-bg.active { opacity: 1; transform: scale(1); }
    .hero-scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgba(16,14,12,0.88) 0%, rgba(16,14,12,0.5) 52%, rgba(16,14,12,0.22) 100%); z-index: 1; }
    .hero-content { position: relative; z-index: 2; width: 100%; padding: 80px 0 48px; color: #fff; }
    .hero-eyebrow { font-size: 13px; font-weight: 600; letter-spacing: 0.02em; color: rgba(255,255,255,0.85); margin-bottom: 12px; }
    .hero-content h1 { font-size: clamp(44px, 6vw, 72px); line-height: 1.1; margin-bottom: 16px; color: #fff; text-shadow: 0 2px 16px rgba(0,0,0,0.35); }
    .hero-content p.lead { font-size: clamp(16px, 2vw, 19px); color: rgba(255,255,255,0.92); max-width: 58ch; margin-bottom: 26px; }
    .hero-footer-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-top: 28px; }
    .hero-caption { font-size: 12px; color: rgba(255,255,255,0.82); }
    .hero-dots { display: flex; align-items: center; gap: 6px; }
    .hero-dot { width: 8px; height: 6px; border-radius: 999px; border: 0; background: rgba(255,255,255,0.45); cursor: pointer; transition: all 0.3s ease; padding: 0; }
    .hero-dot.active { width: 26px; background: #F5D7A4; }
    .hero-ctrl { width: 32px; height: 32px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.28); background: rgba(0,0,0,0.32); color: #fff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; }

    .facts-band { background: var(--surface); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
    .facts-strip { display: grid; grid-template-columns: repeat(4, 1fr); }
    .fact-cell { padding: 22px 18px; border-inline-start: 1px solid var(--line); }
    .fact-cell:first-child { border-inline-start: 0; }
    .fact-cell strong { display: block; font-family: var(--font-display); font-size: 28px; color: var(--ink); line-height: 1.2; }
    .fact-cell span { font-size: 12px; color: var(--muted); }
    @media (max-width: 820px) { .hero-full { min-height: 460px; } .facts-strip { grid-template-columns: repeat(2, 1fr); } .fact-cell:nth-child(2n+1) { border-inline-start: 0; } }

    /* 4-card Highlights */
    .highlights-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .highlight-card { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; transition: border-color 0.15s ease, transform 0.15s ease; }
    .highlight-card:hover { border-color: var(--palm); transform: translateY(-2px); }
    .highlight-media { aspect-ratio: 4/3; overflow: hidden; background: var(--sand); border-bottom: 1px solid var(--line); }
    .highlight-media img { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
    .highlight-body { padding: 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
    .highlight-body h3 { font-size: 21px; line-height: 1.3; }
    .highlight-body p { font-size: 13px; color: var(--muted); line-height: 1.6; }
    @media (max-width: 980px) { .highlights-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 560px) { .highlights-grid { grid-template-columns: 1fr; } }

    .caption { font-size: 12px; color: var(--muted); margin-top: 8px; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: stretch; }
    .overview-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 40px; align-items: start; }
    .card { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; }
    .card-media { aspect-ratio: 16/10; overflow: hidden; background: var(--sand); border-bottom: 1px solid var(--line); }
    .card-media img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    .card-body { padding: 26px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
    .card ul { padding-inline-start: 20px; font-size: 14px; color: var(--ink); margin-top: 10px; }
    .card ul li { margin-bottom: 7px; }
    .dl-grid { border-top: 1px solid var(--line); }
    .dl-row { display: grid; grid-template-columns: 170px 1fr; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
    .dl-row dt { color: var(--muted); font-weight: 500; }
    .map-box { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: 20px; text-align: center; }
    .map-box img { margin: 0 auto; max-height: 360px; width: auto; }
    @media (max-width: 860px) { .two-col, .overview-grid { grid-template-columns: 1fr; } .dl-row { grid-template-columns: 1fr; gap: 2px; } }

    .district-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 18px 0 24px; }
    .district-btn { padding: 12px 14px; border: 1px solid var(--line); border-radius: 8px; background: var(--paper); color: var(--ink); font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; text-align: start; }
    .district-btn.active { background: var(--palm); border-color: var(--palm); color: #fff; }
    @media (max-width: 900px) { .district-grid { grid-template-columns: repeat(3, 1fr); } }
    @media (max-width: 560px) { .district-grid { grid-template-columns: repeat(2, 1fr); } }
    .map-preview-card { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: var(--paper); }
    .map-preview-head { padding: 20px 24px; background: var(--surface); border-bottom: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: start; gap: 16px; }
    .map-iframe { width: 100%; height: 390px; border: 0; display: block; background: var(--sand); }

    ol.timeline { list-style: none; border-top: 1px solid var(--line); }
    ol.timeline li { display: grid; grid-template-columns: 180px 1fr 220px; gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--line); align-items: center; }
    ol.timeline .period { font-size: 13px; font-weight: 600; color: var(--ochre); }
    ol.timeline h3 { font-size: 23px; margin-bottom: 6px; }
    ol.timeline p { font-size: 15px; color: var(--muted); max-width: 64ch; }
    ol.timeline .t-img { aspect-ratio: 4/3; border-radius: 8px; overflow: hidden; border: 1px solid var(--line); background: var(--sand); }
    ol.timeline .t-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
    @media (max-width: 820px) { ol.timeline li { grid-template-columns: 1fr; gap: 10px; } }

    .landmark-list { display: flex; flex-direction: column; gap: 44px; }
    .landmark-row { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: center; padding-bottom: 40px; border-bottom: 1px solid var(--line); }
    .landmark-row:last-child { border-bottom: 0; padding-bottom: 0; }
    .landmark-img { aspect-ratio: 16/10; border-radius: 8px; overflow: hidden; border: 1px solid var(--line); background: var(--sand); }
    .landmark-img img { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
    .landmark-row ul { margin: 14px 0 0 0; padding-inline-start: 18px; color: var(--muted); font-size: 14px; }
    .landmark-row ul li { margin-bottom: 6px; }
    @media (max-width: 860px) { .landmark-row { grid-template-columns: 1fr; } }

    .video-wrap { aspect-ratio: 16/9; border-radius: 8px; overflow: hidden; border: 1px solid var(--line); background: #1A1816; }
    .video-wrap iframe { width: 100%; height: 100%; border: 0; }
    .video-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
    .video-meta-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 14px; padding: 14px 18px; background: var(--paper); border: 1px solid var(--line); border-radius: 8px; }

    .toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 24px; }
    .filter-group { display: flex; flex-wrap: wrap; gap: 4px; background: var(--paper); border: 1px solid var(--line); padding: 4px; border-radius: 8px; }
    .filter-btn { padding: 6px 14px; border: 0; border-radius: 6px; font-family: inherit; font-size: 13px; background: transparent; color: var(--muted); cursor: pointer; }
    .filter-btn.active { background: var(--surface); color: var(--ink); font-weight: 600; }
    input, select, textarea { width: 100%; padding: 9px 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--ink); font-family: inherit; font-size: 14px; }
    .news-banner { padding: 12px 16px; border: 1px solid #D97706; background: #FFFBEB; color: #78350F; border-radius: 8px; font-size: 13px; margin-bottom: 20px; }
    .news-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .news-card { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; }
    .news-card.featured { grid-column: 1 / -1; display: grid; grid-template-columns: 1.1fr 1fr; }
    .news-card img { width: 100%; aspect-ratio: 16/10; object-fit: cover; object-position: center 30%; }
    .news-card.featured img { height: 100%; aspect-ratio: auto; min-height: 260px; }
    .news-body { padding: 20px; display: flex; flex-direction: column; gap: 10px; }
    .meta { font-size: 12px; color: var(--muted); }
    .news-body h3 { font-size: 23px; line-height: 1.3; }
    .news-body p { font-size: 14px; color: var(--muted); }
    @media (max-width: 820px) { .news-grid, .news-card.featured { grid-template-columns: 1fr; } }

    .form-card { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 28px; }
    fieldset { border: 0; display: grid; gap: 16px; }
    legend { font-family: var(--font-display); font-size: 24px; font-weight: 700; margin-bottom: 12px; border-bottom: 1px solid var(--sand); padding-bottom: 8px; width: 100%; }
    label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 5px; }
    .notice-box { padding: 14px 16px; border-radius: 8px; background: var(--sand); border: 1px solid var(--line); font-size: 13px; margin-top: 14px; }
    .star-btn { background: transparent; border: 0; font-size: 26px; cursor: pointer; color: #A8A29E; padding: 2px 4px; }
    .star-btn.active { color: #D97706; }

    footer { border-top: 1px solid var(--line); background: var(--surface); padding: 40px 0; font-size: 13px; color: var(--muted); }
    .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 20px; }
    .footer-credits { display: grid; gap: 6px; max-width: 660px; }
    .footer-links { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }

    .modal-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.58); z-index: 60; display: none; align-items: center; justify-content: center; padding: 16px; }
    .modal-backdrop.open { display: flex; }
    .modal { width: 100%; max-width: 820px; max-height: 90vh; overflow-y: auto; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; }
    .modal-head { position: sticky; top: 0; background: var(--surface); border-bottom: 1px solid var(--line); padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .modal-body { padding: 24px; }
    .admin-tabs { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid var(--line); padding: 0 20px; background: var(--paper); }
    .admin-tab { padding: 10px 14px; border: 0; background: transparent; font-family: inherit; font-size: 13px; font-weight: 600; color: var(--muted); cursor: pointer; border-bottom: 2px solid transparent; }
    .admin-tab.active { color: var(--palm); border-bottom-color: var(--palm); }
    .article-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--line); }
    .team-list { list-style: none; border-top: 1px solid var(--line); margin-top: 12px; }
    .team-list li { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--line); }
    .team-num { width: 56px; height: 56px; border-radius: 999px; background: var(--sand); border: 2px solid var(--line); display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: var(--palm); flex-shrink: 0; }
    .team-photo { width: 56px; height: 56px; border-radius: 999px; object-fit: cover; object-position: top; border: 2px solid var(--line); background: #fff; flex-shrink: 0; }
    .supervision-box { margin-top: 18px; padding: 14px 16px; border-radius: 8px; background: var(--paper); border: 1px solid var(--line); font-size: 13px; line-height: 1.8; }
    .status-chip { display: inline-block; padding: 2px 8px; border-radius: 4px; background: var(--sand); color: var(--ink); font-size: 11px; font-weight: 600; }
    .sub-kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 16px; }
    .sub-kpi { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px; }
    .sub-kpi strong { display: block; font-family: var(--font-display); font-size: 24px; color: var(--ink); }
    .sub-kpi span { font-size: 12px; color: var(--muted); }

    @keyframes bulbul-glide {
      0%, 100% { transform: translateX(0) translateY(0) rotate(-2deg); }
      25% { transform: translateX(7px) translateY(-5px) rotate(3deg); }
      50% { transform: translateX(0) translateY(-8px) rotate(0deg); }
      75% { transform: translateX(-7px) translateY(-4px) rotate(-4deg); }
    }
    @keyframes bulbul-thinking {
      0%, 100% { transform: translateY(0) scale(1) rotate(-3deg); }
      50% { transform: translateY(-8px) scale(1.04) rotate(3deg); }
    }
    .bulbul-card { max-width: 820px; margin: 0 auto; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: #fff; }
    .bulbul-head { background: #142F24; color: #fff; padding: 20px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; border-bottom: 1px solid rgba(201,164,108,0.35); }
    .bulbul-avatar-lg { width: 84px; height: 84px; border-radius: 999px; border: 2px solid #F5D7A4; overflow: hidden; background: var(--paper); animation: bulbul-glide 7s ease-in-out infinite; flex-shrink: 0; }
    .bulbul-avatar-lg.thinking { animation: bulbul-thinking 0.9s ease-in-out infinite; }
    .bulbul-avatar-lg img, .bulbul-avatar-sm img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.14); }
    .bulbul-messages { padding: 20px; max-height: 400px; min-height: 220px; overflow-y: auto; display: flex; flex-direction: column; gap: 14px; background: var(--paper); }
    .bulbul-row { display: flex; align-items: flex-end; gap: 10px; }
    .bulbul-row.user { justify-content: flex-end; }
    .bulbul-avatar-sm { width: 34px; height: 34px; border-radius: 999px; border: 1px solid var(--line); overflow: hidden; background: #fff; flex-shrink: 0; }
    .bulbul-bubble { max-width: 82%; padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.7; white-space: pre-line; }
    .bulbul-bubble.bot { background: #fff; border: 1px solid var(--line); color: var(--ink); border-end-start-radius: 4px; }
    .bulbul-bubble.user { background: var(--palm); color: #fff; border-end-end-radius: 4px; }
    .bulbul-sugs { padding: 12px 20px 6px; background: #fff; border-top: 1px solid var(--sand); display: flex; flex-wrap: wrap; gap: 8px; }
    .bulbul-sug-btn { font-family: inherit; font-size: 12px; font-weight: 500; padding: 6px 12px; border-radius: 6px; border: 1px solid var(--line); background: var(--paper); color: var(--ink); cursor: pointer; }
    .bulbul-sug-btn:hover { background: var(--sand); border-color: var(--palm); }
    .bulbul-form { padding: 14px 20px 10px; background: #fff; display: flex; gap: 10px; }
    .bulbul-note { text-align: center; font-size: 11px; color: var(--muted); background: #fff; padding: 0 20px 16px; }

    @keyframes palm-sway {
      0%, 100% { transform: rotate(-4deg); }
      50% { transform: rotate(5deg); }
    }
    @keyframes palm-ring {
      0% { transform: scale(1); opacity: 0.45; }
      100% { transform: scale(1.24); opacity: 0; }
    }
    .palm-svg-crown { transform-origin: 51px 40px; animation: palm-sway 3.8s ease-in-out infinite; }
    .bulbul-avatar-lg svg, .bulbul-avatar-sm svg, .bulbul-fab-bird svg { width: 100%; height: 100%; display: block; }
    .bulbul-fab { position: fixed; bottom: 20px; left: 20px; z-index: 45; display: inline-flex; align-items: center; gap: 10px; padding: 8px 18px 8px 8px; border-radius: 999px; background: var(--palm); color: #fff; border: 1px solid rgba(245,215,164,0.55); box-shadow: 0 12px 28px rgba(0,0,0,0.22); cursor: pointer; text-decoration: none; transition: transform 0.18s ease; }
    .bulbul-fab:hover { transform: scale(1.04); background: var(--palm-hover); }
    .bulbul-fab::before { content: ""; position: absolute; inset: 0; border-radius: 999px; border: 2px solid var(--palm); animation: palm-ring 2.6s ease-out infinite; pointer-events: none; }
    .bulbul-fab-bird { width: 44px; height: 44px; border-radius: 999px; border: 2px solid #F5D7A4; background: var(--paper); overflow: hidden; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .bulbul-fab-title { display: block; font-family: var(--font-display); font-size: 18px; font-weight: 700; line-height: 1.1; }
    .bulbul-fab-sub { display: block; font-size: 10px; color: #F5D7A4; }
    .admin-lock-btn { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 999px; border: 1px solid var(--line); background: #fff; color: var(--muted); cursor: pointer; transition: color 0.18s ease, border-color 0.18s ease; }
    .admin-lock-btn:hover { color: var(--palm); border-color: var(--palm); }
  </style>
</head>
<body>
  <header>
    <div class="container header-inner">
      <a href="#top" class="brand" data-t="siteName">رياض الخبراء</a>
      <nav class="desktop">
        <a href="#news" data-t="navNews">الأخبار</a>
        <a href="#landmarks" data-t="navLandmarks">المعالم</a>
        <a href="#figures" data-t="navFigures">الشخصيات</a>
        <a href="#neighborhoods" data-t="navNeighborhoods">الأحياء</a>
        <a href="#history" data-t="navHistory">التاريخ</a>
        <a href="#bulbul" data-t="navBulbul">مرسال الخبراء</a>
        <button type="button" onclick="openTeam()" data-t="navAbout">تعرّف علينا</button>
      </nav>
      <div class="header-actions">
        <select id="lang-switcher" class="lang-select" aria-label="Language" onchange="changeLang(this.value)">
          <option value="ar">العربية</option>
          <option value="en">English</option>
          <option value="ur">اردو</option>
          <option value="fa">فارسی</option>
        </select>
      </div>
    </div>
  </header>

  <main id="top">
    <!-- FULL-BLEED AUTO-ROTATING HERO SLIDESHOW (7 photos, 3s) -->
    <section class="hero-full" id="hero-carousel" onmouseenter="heroPaused=true" onmouseleave="heroPaused=false">
      <div id="hero-slides-wrap"></div>
      <div class="hero-scrim"></div>
      <div class="hero-content">
        <div class="container">
          <p class="hero-eyebrow" data-t="heroEyebrow"></p>
          <h1 data-t="heroTitle">رياض الخبراء</h1>
          <p class="lead" data-t="heroSubtitle"></p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a href="#news" class="btn btn-hero-primary" data-t="heroCtaPrimary"></a>
            <a href="#landmarks" class="btn btn-hero-outline" data-t="heroCtaSecondary"></a>
          </div>
          <div class="hero-footer-row">
            <span id="hero-slide-caption" class="hero-caption tabular"></span>
            <div style="display:flex;align-items:center;gap:10px;">
              <div id="hero-dots" class="hero-dots"></div>
              <button type="button" class="hero-ctrl" onclick="heroStep(-1)" aria-label="Previous">&#8250;</button>
              <button type="button" class="hero-ctrl" id="hero-toggle-btn" onclick="heroToggle()" aria-label="Pause">&#10074;&#10074;</button>
              <button type="button" class="hero-ctrl" onclick="heroStep(1)" aria-label="Next">&#8249;</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="facts-band">
      <div class="container">
        <div class="facts-strip">
          <div class="fact-cell"><strong class="tabular">1,707 km²</strong><span data-t="factArea"></span></div>
          <div class="fact-cell"><strong class="tabular">654 m</strong><span data-t="factElev"></span></div>
          <div class="fact-cell"><strong class="tabular">+400</strong><span data-t="factHouses"></span></div>
          <div class="fact-cell"><strong class="tabular">2019</strong><span data-t="factWho"></span></div>
        </div>
      </div>
    </div>

    <!-- NEWS FIRST -->
    <section id="news" class="alt">
      <div class="container">
        <div class="toolbar">
          <div>
            <p class="kicker" data-t="newsKicker"></p>
            <h2 style="font-size:36px;" data-t="newsTitle"></h2>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span id="data-source-note" class="meta"></span>
            <button type="button" class="btn btn-outline" onclick="syncNews(false)" data-t="newsRefresh"></button>
          </div>
        </div>
        <div id="news-error-banner" class="news-banner" style="display:none;" role="status"></div>
        <div class="toolbar">
          <div class="filter-group" id="category-filters"></div>
          <input type="search" id="news-search" style="max-width:260px;" oninput="renderNews()" />
        </div>
        <div class="news-grid" id="news-grid"></div>
      </div>
    </section>

    <!-- 4-CARD HIGHLIGHTS: LANDMARKS, TOURISM, HERITAGE, CULTURE -->
    <section id="highlights">
      <div class="container">
        <p class="kicker" data-t="highlightsKicker"></p>
        <h2 style="font-size:36px;margin-bottom:8px;" data-t="highlightsTitle"></h2>
        <p style="color:var(--muted);margin-bottom:28px;max-width:64ch;" data-t="highlightsSubtitle"></p>
        <div class="highlights-grid" id="highlights-grid"></div>
      </div>
    </section>

    <!-- NOTABLE FIGURES -->
    <section id="figures">
      <div class="container">
        <p class="kicker" data-t="figuresKicker"></p>
        <h2 style="font-size:36px;margin-bottom:8px;" data-t="figuresTitle"></h2>
        <p style="color:var(--muted);margin-bottom:26px;" data-t="figuresSubtitle"></p>
        <div class="two-col" id="figures-grid"></div>
      </div>
    </section>

    <!-- NEIGHBORHOODS SEARCH & INSTANT MAP -->
    <section id="neighborhoods" class="alt">
      <div class="container">
        <p class="kicker" data-t="neighborhoodsKicker"></p>
        <h2 style="font-size:36px;margin-bottom:8px;" data-t="neighborhoodsTitle"></h2>
        <p style="color:var(--muted);margin-bottom:18px;" data-t="neighborhoodsSubtitle"></p>
        <input type="search" id="district-search" style="max-width:460px;" oninput="renderNeighborhoods()" />
        <div class="district-grid" id="district-buttons"></div>
        <div id="district-map-preview"></div>
      </div>
    </section>

    <!-- OVERVIEW -->
    <section id="overview">
      <div class="container">
        <p class="kicker" data-t="overviewKicker"></p>
        <h2 style="font-size:36px;margin-bottom:24px;" data-t="overviewTitle"></h2>
        <div class="overview-grid">
          <div>
            <p style="color:var(--muted);margin-bottom:20px;max-width:65ch;" data-t="overviewText"></p>
            <dl class="dl-grid" id="facts-dl"></dl>
          </div>
          <figure class="map-box">
            <img
              src="./assets/images/riyad_alkhabra_map.svg"
              data-fallback="https://upload.wikimedia.org/wikipedia/commons/0/08/Al_Qaseem_Region_-_Riyadh_Al_Khabra.svg"
              onerror="if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}"
              alt="خريطة موقع محافظة رياض الخبراء ضمن منطقة القصيم"
            />
            <figcaption class="caption"><span data-t="overviewMapCaption"></span> — <span data-t="overviewMapCredit"></span></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- HISTORY -->
    <section id="history" class="alt">
      <div class="container">
        <p class="kicker" data-t="historyKicker"></p>
        <h2 style="font-size:36px;margin-bottom:8px;" data-t="historyTitle"></h2>
        <p style="color:var(--muted);margin-bottom:24px;" data-t="historySubtitle"></p>
        <ol class="timeline" id="timeline-list"></ol>
      </div>
    </section>

    <!-- LANDMARKS (NO PHOTO GALLERY) -->
    <section id="landmarks">
      <div class="container">
        <p class="kicker" data-t="landmarksKicker"></p>
        <h2 style="font-size:36px;margin-bottom:8px;" data-t="landmarksTitle"></h2>
        <p style="color:var(--muted);margin-bottom:28px;" data-t="landmarksSubtitle"></p>
        <div class="landmark-list" id="landmarks-list"></div>
      </div>
    </section>

    <!-- DOCUMENTARY VIDEOS -->
    <section id="video" class="alt">
      <div class="container">
        <p class="kicker" data-t="videoKicker"></p>
        <h2 style="font-size:36px;margin-bottom:20px;" data-t="videoTitle"></h2>
        <div class="video-wrap">
          <iframe id="yt-frame" title="مقطع وثائقي من رياض الخبراء" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
        </div>
        <div id="video-meta-bar" class="video-meta-bar"></div>
        <div class="video-tabs" id="video-tabs"></div>
      </div>
    </section>

    <!-- BULBUL AI ADVISOR (right before Services/Complaints) -->
    <section id="bulbul">
      <div class="container">
        <div style="text-align:center;max-width:640px;margin:0 auto 28px;">
          <p class="kicker" data-t="bulbulKicker"></p>
          <h2 style="font-size:36px;margin-bottom:8px;" data-t="bulbulTitle"></h2>
          <p style="color:var(--muted);" data-t="bulbulSubtitle"></p>
        </div>
        <div class="bulbul-card">
          <div class="bulbul-head">
            <div style="display:flex;align-items:center;gap:14px;">
              <div id="bulbul-avatar" class="bulbul-avatar-lg">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F8F7F4"/><ellipse cx="50" cy="83" rx="26" ry="8" fill="#C9A46C"/><path d="M46 82 C47 68,49 54,48 40 L54 40 C55 54,54 68,56 82 Z" fill="#7A512E"/><g class="palm-svg-crown"><circle cx="40" cy="52" r="2.6" fill="#D99B26"/><circle cx="62" cy="52" r="2.6" fill="#D99B26"/><path d="M51 39 C38 25,22 24,15 35 C25 32,38 33,51 39 Z" fill="#2D6A4F"/><path d="M51 39 C64 25,80 24,87 35 C77 32,64 33,51 39 Z" fill="#2D6A4F"/><path d="M51 40 C36 36,20 42,16 54 C27 46,39 43,51 40 Z" fill="#1B4332"/><path d="M51 40 C66 36,82 42,86 54 C75 46,63 43,51 40 Z" fill="#1B4332"/><path d="M51 38 C42 21,30 16,22 21 C32 22,42 27,51 38 Z" fill="#40916C"/><path d="M51 38 C60 21,72 16,80 21 C70 22,60 27,51 38 Z" fill="#40916C"/><path d="M51 38 C48 22,49 12,51 9 C53 12,54 22,51 38 Z" fill="#52B788"/><circle cx="51" cy="39" r="3.4" fill="#6F4827"/></g></svg>
              </div>
              <div>
                <h3 class="display" style="font-size:28px;line-height:1.1;color:#fff;" data-t="bulbulTitle"></h3>
                <p style="font-size:13px;color:#F5D7A4;font-weight:600;" data-t="bulbulKicker"></p>
                <p id="bulbul-status" style="font-size:12px;color:rgba(255,255,255,0.82);" data-t="bulbulStatusReady"></p>
              </div>
            </div>
            <button type="button" class="btn btn-hero-outline" onclick="resetBulbul()" data-t="bulbulClear"></button>
          </div>
          <div id="bulbul-messages" class="bulbul-messages"></div>
          <div id="bulbul-sugs" class="bulbul-sugs"></div>
          <form class="bulbul-form" onsubmit="submitBulbul(event)">
            <input type="text" id="bulbul-input" maxlength="800" />
            <button type="submit" class="btn btn-primary" id="bulbul-send-btn" data-t="bulbulSend"></button>
          </form>
          <p class="bulbul-note" data-t="bulbulFootnote"></p>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" class="alt">
      <div class="container">
        <div class="overview-grid">
          <div>
            <p class="kicker" data-t="servicesKicker"></p>
            <h2 style="font-size:36px;margin-bottom:14px;" data-t="servicesTitle"></h2>
            <p style="color:var(--muted);max-width:52ch;" data-t="servicesSubtitle"></p>
            <div class="notice-box">
              <strong data-t="servicesPrivacyTitle"></strong>
              <span data-t="servicesPrivacyText" style="display:block;margin-top:4px;"></span>
            </div>
          </div>
          <form class="form-card" onsubmit="handleServiceSubmit(event)">
            <fieldset>
              <legend data-t="servicesLegend"></legend>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div>
                  <label for="s-type" data-t="servicesTypeLabel"></label>
                  <select id="s-type"></select>
                </div>
                <div>
                  <label for="s-role" data-t="servicesRoleLabel"></label>
                  <select id="s-role"></select>
                </div>
              </div>
              <div>
                <label for="s-subject" data-t="servicesSubjectLabel"></label>
                <input type="text" id="s-subject" required />
              </div>
              <div>
                <label for="s-details" data-t="servicesDetailsLabel"></label>
                <textarea id="s-details" rows="4" required></textarea>
              </div>
              <div>
                <label data-t="servicesRatingLabel"></label>
                <div id="star-rating"></div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary" data-t="servicesSubmit"></button>
                <button type="reset" class="btn btn-outline" onclick="setRating(5)" data-t="servicesReset"></button>
              </div>
            </fieldset>
            <div id="service-result" class="notice-box" style="display:none;"></div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <div class="footer-credits">
        <strong class="display" style="font-size:22px;color:var(--ink);" data-t="siteName"></strong>
        <p><strong style="color:var(--ink);" data-t="footerTeamLabel"></strong> <span id="footer-team-names"></span></p>
        <p><strong style="color:var(--ink);" data-t="supervisorLabel"></strong> <span data-t="supervisorName"></span> — <span data-t="schoolName"></span></p>
        <p class="meta"><strong data-t="briefCreditsLabel"></strong> <span data-t="briefCreditsText"></span></p>
      </div>
      <div class="footer-links">
        <a href="#news" data-t="navNews"></a>
        <a href="#landmarks" data-t="navLandmarks"></a>
        <a href="#figures" data-t="navFigures"></a>
        <a href="#neighborhoods" data-t="navNeighborhoods"></a>
        <a href="#history" data-t="navHistory"></a>
        <a href="#bulbul" style="color:var(--palm);font-weight:600;" data-t="navBulbul"></a>
        <button type="button" onclick="openTeam()" style="background:none;border:0;color:inherit;font:inherit;cursor:pointer;" data-t="navAbout"></button>
      </div>
    </div>
    <div class="container" style="margin-top:24px;padding-top:16px;border-top:1px solid var(--line);display:flex;justify-content:flex-end;">
      <button type="button" class="admin-lock-btn" onclick="openAdmin()" aria-label="لوحة الإدارة">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      </button>
    </div>
  </footer>

  <!-- Team Modal -->
  <div id="team-modal" class="modal-backdrop" onclick="if(event.target===this)closeTeam()">
    <div class="modal" style="max-width:540px;" role="dialog" aria-modal="true">
      <div class="modal-head">
        <strong class="display" style="font-size:22px;" data-t="teamTitle"></strong>
        <button type="button" class="btn btn-outline" onclick="closeTeam()" data-t="footerClose"></button>
      </div>
      <div class="modal-body">
        <p style="font-weight:600;color:var(--palm);" data-t="teamSubtitle"></p>
        <ul class="team-list" id="team-modal-list"></ul>
        <div class="supervision-box">
          <p><strong data-t="supervisorLabel"></strong> <span data-t="supervisorName"></span></p>
          <p style="color:var(--muted);" data-t="schoolName"></p>
          <p style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);"><strong data-t="briefCreditsLabel"></strong> <span data-t="briefCreditsText"></span></p>
        </div>
      </div>
    </div>
  </div>

  <!-- Article Reader Modal -->
  <div id="article-modal" class="modal-backdrop" onclick="if(event.target===this)closeArticle()">
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head">
        <span id="modal-article-meta" class="meta"></span>
        <button type="button" class="btn btn-outline" onclick="closeArticle()" data-t="footerClose"></button>
      </div>
      <div class="modal-body" id="modal-article-body"></div>
    </div>
  </div>

  <!-- Admin Modal -->
  <div id="admin-modal" class="modal-backdrop" onclick="if(event.target===this)closeAdmin()">
    <div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head">
        <strong class="display" style="font-size:22px;" data-t="adminTitle"></strong>
        <button type="button" class="btn btn-outline" onclick="closeAdmin()" data-t="footerClose"></button>
      </div>

      <div id="admin-lock" class="modal-body">
        <p style="color:var(--muted);font-size:14px;margin-bottom:14px;" data-t="adminLockPrompt"></p>
        <form onsubmit="unlockAdmin(event)" style="display:flex;gap:10px;max-width:380px;">
          <input type="password" id="admin-code-input" autocomplete="off" required />
          <button type="submit" class="btn btn-primary" data-t="adminUnlockBtn"></button>
        </form>
        <p id="admin-lock-error" style="color:#991B1B;font-size:13px;margin-top:8px;"></p>
      </div>

      <div id="admin-panel" style="display:none;">
        <div class="admin-tabs">
          <button type="button" class="admin-tab active" onclick="switchAdminTab('articles', this)" data-t="adminTabArticles"></button>
          <button type="button" class="admin-tab" id="sub-tab-btn" onclick="switchAdminTab('submissions', this)"></button>
          <button type="button" class="admin-tab" onclick="switchAdminTab('source', this)" data-t="adminTabSource"></button>
        </div>

        <div id="tab-articles" class="modal-body">
          <form onsubmit="saveNewArticle(event)" style="display:grid;gap:12px;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid var(--line);">
            <h3 style="font-size:22px;" data-t="adminAddArticleHeading"></h3>
            <input type="text" id="new-title" required />
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <select id="new-category"></select>
              <input type="date" id="new-date" required />
            </div>
            <input type="text" id="new-author" />
            <input type="text" id="new-summary" required />
            <textarea id="new-content" rows="4" required></textarea>
            <input type="url" id="new-image" />
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary" data-t="adminPublishBtn"></button>
              <button type="button" class="btn btn-outline" onclick="lockAdmin()" data-t="adminLockBtn"></button>
            </div>
            <p id="article-feedback" class="meta" style="color:var(--palm);font-weight:600;"></p>
          </form>
          <h3 style="font-size:20px;margin-bottom:8px;" data-t="adminArticlesListHeading"></h3>
          <div id="admin-articles-list"></div>
        </div>

        <div id="tab-submissions" class="modal-body" style="display:none;">
          <h3 style="font-size:22px;margin-bottom:6px;" data-t="adminSubHeading"></h3>
          <p class="meta" style="margin-bottom:14px;" data-t="adminSubDesc"></p>
          <div id="submissions-kpi" class="sub-kpi-grid"></div>
          <div id="admin-submissions-list"></div>
        </div>

        <div id="tab-source" class="modal-body" style="display:none;">
          <h3 style="font-size:22px;margin-bottom:6px;" data-t="adminSrcHeading"></h3>
          <p style="font-size:14px;color:var(--muted);margin-bottom:12px;" data-t="adminSrcDesc"></p>
          <label for="sheet-url-input" data-t="adminSrcLabel"></label>
          <input type="url" id="sheet-url-input" placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" style="margin-bottom:12px;" />
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-primary" onclick="saveSheetAndSync()" data-t="adminSrcSyncBtn"></button>
            <button type="button" class="btn btn-outline" onclick="syncNews(true)" data-t="adminSrcTestFailBtn"></button>
            <button type="button" class="btn btn-outline" onclick="resetDefaults()" data-t="adminRestoreDefault"></button>
          </div>
          <div id="source-feedback" class="notice-box" style="display:none;"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Floating bottom-left Mersal Al-Khabra button with animated swaying palm tree -->
  <a href="#bulbul" class="bulbul-fab" aria-label="مرسال الخبراء">
    <span class="bulbul-fab-bird">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F8F7F4"/><ellipse cx="50" cy="83" rx="26" ry="8" fill="#C9A46C"/><path d="M46 82 C47 68,49 54,48 40 L54 40 C55 54,54 68,56 82 Z" fill="#7A512E"/><g class="palm-svg-crown"><circle cx="40" cy="52" r="2.6" fill="#D99B26"/><circle cx="62" cy="52" r="2.6" fill="#D99B26"/><path d="M51 39 C38 25,22 24,15 35 C25 32,38 33,51 39 Z" fill="#2D6A4F"/><path d="M51 39 C64 25,80 24,87 35 C77 32,64 33,51 39 Z" fill="#2D6A4F"/><path d="M51 40 C36 36,20 42,16 54 C27 46,39 43,51 40 Z" fill="#1B4332"/><path d="M51 40 C66 36,82 42,86 54 C75 46,63 43,51 40 Z" fill="#1B4332"/><path d="M51 38 C42 21,30 16,22 21 C32 22,42 27,51 38 Z" fill="#40916C"/><path d="M51 38 C60 21,72 16,80 21 C70 22,60 27,51 38 Z" fill="#40916C"/><path d="M51 38 C48 22,49 12,51 9 C53 12,54 22,51 38 Z" fill="#52B788"/><circle cx="51" cy="39" r="3.4" fill="#6F4827"/></g></svg>
    </span>
    <span>
      <span class="bulbul-fab-title" data-t="bulbulTitle"></span>
      <span class="bulbul-fab-sub" data-t="bulbulKicker"></span>
    </span>
  </a>

  <script>
    const INITIAL_DATA = ${initialDataJson};
    const STORAGE_KEY = 'rk_standalone_articles_v3';
    const SUBMISSIONS_KEY = 'rk_standalone_submissions_v3';
    const SHEET_KEY = 'rk_standalone_sheet_url_v3';
    const LANG_KEY = 'rk_standalone_lang_v1';
    const SESSION_KEY = 'rk_standalone_admin_v3';
    const ADMIN_SALT = ${JSON.stringify(ADMIN_SALT_EXPORT)};
    const ADMIN_DIGEST = ${JSON.stringify(ADMIN_DIGEST_EXPORT)};

    let currentLang = localStorage.getItem(LANG_KEY) || 'ar';
    if (!INITIAL_DATA.translations[currentLang]) currentLang = 'ar';
    let currentCategory = 'الكل';
    let selectedDistrictId = INITIAL_DATA.neighborhoods.ar[0].id;
    let activeVideoId = INITIAL_DATA.videos.ar[0].youtubeId;
    let currentRating = 5;
    let articles = loadLocalArticles();
    let submissions = loadSubmissions();
    let sheetUrl = localStorage.getItem(SHEET_KEY) || INITIAL_DATA.sheetUrl || '';

    function t(key) {
      const dict = INITIAL_DATA.translations[currentLang] || INITIAL_DATA.translations.ar;
      return dict[key] || key;
    }

    function loadLocalArticles() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p; }
      } catch (e) {}
      return INITIAL_DATA.articles.slice();
    }

    function loadSubmissions() {
      try {
        const raw = localStorage.getItem(SUBMISSIONS_KEY);
        if (raw) { const p = JSON.parse(raw); if (Array.isArray(p)) return p; }
      } catch (e) {}
      return [];
    }

    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function getDisplayArticles() {
      const localizedDefaults = INITIAL_DATA.localizedArticles[currentLang] || INITIAL_DATA.localizedArticles.ar;
      return articles.map(a => {
        if (currentLang === 'ar') return a;
        const match = localizedDefaults.find(x => x.id === a.id);
        return match ? Object.assign({}, a, {
          title: match.title,
          summary: match.summary,
          content: match.content,
          author: match.author,
          sourceName: match.sourceName
        }) : a;
      });
    }

    function catLabel(c) {
      if (c === 'الكل') return t('catAll');
      if (c === 'أخبار') return t('catNews');
      if (c === 'مقالات') return t('catArticles');
      if (c === 'فعاليات') return t('catEvents');
      return t('catHeritage');
    }

    function typeLabel(v) {
      if (v === 'شكوى') return t('reqComplaint');
      if (v === 'طلب خدمة') return t('reqService');
      if (v === 'اقتراح') return t('reqSuggestion');
      if (v === 'استفسار') return t('reqInquiry');
      return v;
    }

    function roleLabel(v) {
      if (v === 'مقيم في المحافظة') return t('roleResident');
      if (v === 'زائر') return t('roleVisitor');
      if (v === 'طالب') return t('roleStudent');
      if (v === 'معلم') return t('roleTeacher');
      return v;
    }

    function statusLabel(v) {
      if (v === 'جديد') return t('adminStatusNew');
      if (v === 'تمت المراجعة') return t('adminStatusReviewed');
      if (v === 'مكتمل') return t('adminStatusDone');
      return v;
    }

    function ratingLabel(n) {
      if (n === 1) return t('rating1');
      if (n === 2) return t('rating2');
      if (n === 3) return t('rating3');
      if (n === 4) return t('rating4');
      return t('rating5');
    }

    function populateSelects() {
      const sType = document.getElementById('s-type');
      const prevType = sType.value || 'شكوى';
      sType.innerHTML = ['شكوى', 'طلب خدمة', 'اقتراح', 'استفسار']
        .map(v => '<option value="' + escapeHtml(v) + '">' + escapeHtml(typeLabel(v)) + '</option>').join('');
      sType.value = prevType;

      const sRole = document.getElementById('s-role');
      const prevRole = sRole.value || 'مقيم في المحافظة';
      sRole.innerHTML = ['مقيم في المحافظة', 'زائر', 'طالب', 'معلم']
        .map(v => '<option value="' + escapeHtml(v) + '">' + escapeHtml(roleLabel(v)) + '</option>').join('');
      sRole.value = prevRole;

      const nCat = document.getElementById('new-category');
      const prevCat = nCat.value || 'أخبار';
      nCat.innerHTML = ['أخبار', 'مقالات', 'فعاليات', 'تراث']
        .map(v => '<option value="' + escapeHtml(v) + '">' + escapeHtml(catLabel(v)) + '</option>').join('');
      nCat.value = prevCat;
    }

    function applyTranslations() {
      const dir = currentLang === 'en' ? 'ltr' : 'rtl';
      document.documentElement.lang = currentLang;
      document.documentElement.dir = dir;
      document.title = t('siteName');
      document.getElementById('lang-switcher').value = currentLang;
      document.querySelectorAll('[data-t]').forEach(el => {
        el.textContent = t(el.dataset.t);
      });
      document.getElementById('news-search').placeholder = t('newsSearchPlaceholder');
      document.getElementById('district-search').placeholder = t('neighborhoodsSearchPlaceholder');
      document.getElementById('s-subject').placeholder = t('servicesSubjectPlaceholder');
      document.getElementById('s-details').placeholder = t('servicesDetailsPlaceholder');
      document.getElementById('admin-code-input').placeholder = t('adminPassPlaceholder');
      document.getElementById('new-title').placeholder = t('adminFieldTitle');
      document.getElementById('new-author').placeholder = t('adminFieldAuthor');
      document.getElementById('new-summary').placeholder = t('adminFieldSummary');
      document.getElementById('new-content').placeholder = t('adminFieldContent');
      document.getElementById('new-image').placeholder = t('adminFieldImage');
      document.getElementById('bulbul-input').placeholder = t('bulbulPlaceholder');
      const fabEl = document.querySelector('.bulbul-fab');
      if (fabEl) fabEl.setAttribute('aria-label', t('bulbulTitle'));
      const avatarImg = document.querySelector('#bulbul-avatar img');
      if (avatarImg) avatarImg.setAttribute('alt', t('bulbulTitle'));
      const teamList = INITIAL_DATA.team[currentLang] || INITIAL_DATA.team.ar;
      document.getElementById('footer-team-names').textContent = teamList.join(' · ');
      document.getElementById('data-source-note').textContent = sheetUrl ? t('newsModeSheet') : t('newsModeLocal');
      populateSelects();
      updateSubTabCount();
      renderBulbulSugs();
      if (bulbulMessages.length > 0 && bulbulMessages[0].isWelcome) {
        bulbulMessages[0].text = t('bulbulWelcome');
        renderBulbulMessages();
      }
    }

    function changeLang(code) {
      currentLang = INITIAL_DATA.translations[code] ? code : 'ar';
      localStorage.setItem(LANG_KEY, currentLang);
      applyTranslations();
      renderHeroSlides();
      renderStatic();
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        renderAdminArticles();
        renderAdminSubmissions();
      }
    }

    function renderStatic() {
      const highlights = INITIAL_DATA.highlights[currentLang] || INITIAL_DATA.highlights.ar;
      document.getElementById('highlights-grid').innerHTML = highlights
        .map(h =>
          '<a href="' + escapeHtml(h.href) + '" class="highlight-card">' +
            '<div class="highlight-media"><img src=".' + escapeHtml(h.imageUrl) + '" alt="' + escapeHtml(h.imageAlt) + '" /></div>' +
            '<div class="highlight-body">' +
              '<span class="kicker tabular" style="margin-bottom:2px;">' + escapeHtml(h.index) + ' · ' + escapeHtml(h.label) + '</span>' +
              '<h3>' + escapeHtml(h.title) + '</h3>' +
              '<p>' + escapeHtml(h.description) + '</p>' +
            '</div>' +
          '</a>'
        ).join('');

      const figures = INITIAL_DATA.figures[currentLang] || INITIAL_DATA.figures.ar;
      document.getElementById('figures-grid').innerHTML = figures
        .map(f => {
          const img = f.imageUrl ? '<div class="card-media"><img src=".' + escapeHtml(f.imageUrl) + '" alt="' + escapeHtml(f.imageAlt || f.name) + '" /></div>' : '';
          return '<article class="card">' + img + '<div class="card-body"><div><p class="kicker tabular">' + escapeHtml(f.index) + ' · ' + escapeHtml(f.period) + '</p><h3 style="font-size:26px;">' + escapeHtml(f.name) + '</h3><p style="font-size:14px;color:var(--palm);font-weight:600;margin-bottom:10px;">' + escapeHtml(f.role) + '</p><p style="font-size:14px;color:var(--muted);">' + escapeHtml(f.bio) + '</p><h4 style="font-size:13px;margin-top:16px;padding-top:12px;border-top:1px solid var(--sand);">' + escapeHtml(t('figuresAchievements')) + '</h4><ul>' + f.achievements.map(a => '<li>' + escapeHtml(a) + '</li>').join('') + '</ul></div><div style="padding-top:12px;border-top:1px solid var(--sand);font-size:12px;color:var(--muted);display:flex;justify-content:space-between;gap:8px;"><span>' + escapeHtml(f.sourceName) + '</span><a href="' + escapeHtml(f.sourceUrl) + '" target="_blank" rel="noopener noreferrer" style="color:var(--palm);font-weight:600;">' + escapeHtml(t('figuresSource')) + '</a></div></div></article>';
        }).join('');

      const facts = INITIAL_DATA.overviewFacts[currentLang] || INITIAL_DATA.overviewFacts.ar;
      document.getElementById('facts-dl').innerHTML = facts
        .map(f => '<div class="dl-row"><dt>' + escapeHtml(f.label) + '</dt><dd>' + escapeHtml(f.value) + '</dd></div>')
        .join('');

      const timeline = INITIAL_DATA.timeline[currentLang] || INITIAL_DATA.timeline.ar;
      document.getElementById('timeline-list').innerHTML = timeline
        .map(ev => '<li><span class="period">' + escapeHtml(ev.period) + '</span><div><h3>' + escapeHtml(ev.title) + '</h3><p>' + escapeHtml(ev.description) + '</p></div>' + (ev.imageUrl ? '<div class="t-img"><img src=".' + escapeHtml(ev.imageUrl) + '" alt="' + escapeHtml(ev.imageAlt || ev.title) + '" /></div>' : '') + '</li>')
        .join('');

      const landmarks = INITIAL_DATA.landmarks[currentLang] || INITIAL_DATA.landmarks.ar;
      document.getElementById('landmarks-list').innerHTML = landmarks
        .map(l => {
          const mediaHtml = l.imageUrl
            ? '<div class="landmark-img"><img src=".' + escapeHtml(l.imageUrl) + '" alt="' + escapeHtml(l.imageAlt || l.title) + '" /></div>'
            : '<div class="landmark-img" style="display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;"><div><span class="kicker">' + escapeHtml(l.index) + '</span><h3 style="font-size:26px;">' + escapeHtml(l.title) + '</h3></div></div>';
          return '<article class="landmark-row"><div><p class="kicker tabular">' + escapeHtml(l.index) + ' · ' + escapeHtml(l.locationNote) + '</p><h3 style="font-size:28px;margin-bottom:6px;">' + escapeHtml(l.title) + '</h3><p style="font-weight:600;font-size:14px;color:var(--palm);margin-bottom:10px;">' + escapeHtml(l.subtitle) + '</p><p style="font-size:15px;color:var(--muted);">' + escapeHtml(l.description) + '</p><ul>' + l.highlights.map(h => '<li>' + escapeHtml(h) + '</li>').join('') + '</ul></div>' + mediaHtml + '</article>';
        }).join('');

      const teamList = INITIAL_DATA.team[currentLang] || INITIAL_DATA.team.ar;
      const teamPhotos = ['./assets/aistudio/image_8ac81379.png', './assets/aistudio/image_34de6c56.png', null];
      document.getElementById('team-modal-list').innerHTML = teamList
        .map((name, i) => {
          const avatar = teamPhotos[i]
            ? '<img src="' + escapeHtml(teamPhotos[i]) + '" alt="' + escapeHtml(name) + '" class="team-photo" />'
            : '<span class="team-num tabular">0' + (i + 1) + '</span>';
          return '<li>' + avatar + '<div><strong>' + escapeHtml(name) + '</strong><p class="meta">' + escapeHtml(t('teamRole')) + '</p></div></li>';
        })
        .join('');

      renderNeighborhoods();
      selectVideo(activeVideoId);
      renderFilters();
      renderNews();
      renderStars();
      document.getElementById('new-date').value = new Date().toISOString().slice(0, 10);
      document.getElementById('sheet-url-input').value = sheetUrl;
    }

    function renderNeighborhoods() {
      const neighborhoods = INITIAL_DATA.neighborhoods[currentLang] || INITIAL_DATA.neighborhoods.ar;
      const q = (document.getElementById('district-search').value || '').trim().toLowerCase();
      const filtered = neighborhoods.filter(n => !q || n.name.toLowerCase().includes(q) || n.aliases.some(a => a.toLowerCase().includes(q)));
      const btnsEl = document.getElementById('district-buttons');
      const mapEl = document.getElementById('district-map-preview');
      if (!filtered.length) {
        btnsEl.innerHTML = '';
        mapEl.innerHTML = '<div class="notice-box">' + escapeHtml(t('neighborhoodsNoMatch')) + '</div>';
        return;
      }
      if (!filtered.some(n => n.id === selectedDistrictId)) selectedDistrictId = filtered[0].id;
      const active = filtered.find(n => n.id === selectedDistrictId) || filtered[0];
      btnsEl.innerHTML = filtered.map(n =>
        '<button type="button" class="district-btn ' + (n.id === active.id ? 'active' : '') + '" data-did="' + escapeHtml(n.id) + '" onclick="selectDistrict(this.dataset.did)">' + escapeHtml(n.name) + '</button>'
      ).join('');
      const embedUrl = 'https://maps.google.com/maps?q=' + encodeURIComponent(active.mapQuery) + '&hl=' + currentLang + '&z=15&output=embed';
      const extUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(active.mapQuery);
      mapEl.innerHTML = '<div class="map-preview-card"><div class="map-preview-head"><div><p class="kicker">' + escapeHtml(t('siteName')) + '</p><h3 style="font-size:26px;">' + escapeHtml(active.name) + '</h3><p style="font-size:14px;color:var(--muted);">' + escapeHtml(active.description) + '</p></div><a href="' + extUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">' + escapeHtml(t('neighborhoodsOpenMaps')) + '</a></div><iframe class="map-iframe" src="' + embedUrl + '" loading="lazy" allowfullscreen></iframe><p class="caption" style="padding:10px 20px;">' + escapeHtml(t('neighborhoodsEmbedNote')) + '</p></div>';
    }
    function selectDistrict(id) { selectedDistrictId = id; renderNeighborhoods(); }

    function renderStars() {
      document.getElementById('star-rating').innerHTML = [1, 2, 3, 4, 5]
        .map(n => '<button type="button" class="star-btn ' + (n <= currentRating ? 'active' : '') + '" data-r="' + n + '" onclick="setRating(Number(this.dataset.r))">★</button>')
        .join('') + ' <span class="meta tabular">' + currentRating + ' / 5 · ' + escapeHtml(ratingLabel(currentRating)) + '</span>';
    }
    function setRating(n) { currentRating = n; renderStars(); }

    function handleServiceSubmit(e) {
      e.preventDefault();
      const subject = document.getElementById('s-subject').value.trim();
      const details = document.getElementById('s-details').value.trim();
      const box = document.getElementById('service-result');
      box.style.display = 'block';
      if (subject.length < 3) { box.textContent = t('servicesErrSubject'); return; }
      if (details.length < 10) { box.textContent = t('servicesErrDetails'); return; }
      submissions.unshift({
        id: 'req-' + Date.now(),
        type: document.getElementById('s-type').value,
        senderRole: document.getElementById('s-role').value,
        subject, details, rating: currentRating, status: 'جديد', createdAt: new Date().toISOString()
      });
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
      updateSubTabCount();
      renderAdminSubmissions();
      e.target.reset();
      populateSelects();
      currentRating = 5;
      renderStars();
      box.textContent = t('servicesSuccess');
    }

    function updateSubTabCount() {
      const btn = document.getElementById('sub-tab-btn');
      if (btn) btn.textContent = t('adminTabSubmissions') + ' (' + submissions.length + ')';
    }

    function renderAdminSubmissions() {
      const box = document.getElementById('admin-submissions-list');
      const kpi = document.getElementById('submissions-kpi');
      if (!box) return;
      const newCount = submissions.filter(s => s.status === 'جديد').length;
      const avg = submissions.length ? (submissions.reduce((a, b) => a + Number(b.rating || 0), 0) / submissions.length).toFixed(1) : '—';
      if (kpi) {
        kpi.innerHTML =
          '<div class="sub-kpi"><strong class="tabular">' + submissions.length + '</strong><span>' + escapeHtml(t('adminSubTotal')) + '</span></div>' +
          '<div class="sub-kpi"><strong class="tabular">' + newCount + '</strong><span>' + escapeHtml(t('adminSubNew')) + '</span></div>' +
          '<div class="sub-kpi"><strong class="tabular">' + avg + '</strong><span>' + escapeHtml(t('adminSubAvg')) + '</span></div>';
      }
      if (!submissions.length) { box.innerHTML = '<p class="meta">' + escapeHtml(t('adminSubEmpty')) + '</p>'; return; }
      box.innerHTML = submissions.map(s =>
        '<div class="article-row"><div><div class="meta">' + escapeHtml(typeLabel(s.type)) + ' · ' + escapeHtml(roleLabel(s.senderRole)) + ' · ' + escapeHtml(s.rating) + '/5 (' + escapeHtml(ratingLabel(Number(s.rating))) + ') · <span class="status-chip">' + escapeHtml(statusLabel(s.status)) + '</span></div><strong style="font-size:15px;display:block;margin-top:4px;">' + escapeHtml(s.subject) + '</strong><p style="font-size:13px;color:var(--muted);">' + escapeHtml(s.details) + '</p></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-outline" data-sid="' + escapeHtml(s.id) + '" onclick="markSubReviewed(this.dataset.sid)">' + escapeHtml(t('adminSubMarkReviewed')) + '</button><button type="button" class="btn btn-outline" data-sid="' + escapeHtml(s.id) + '" onclick="markSubDone(this.dataset.sid)">' + escapeHtml(t('adminSubMarkDone')) + '</button><button type="button" class="btn btn-danger" data-sid="' + escapeHtml(s.id) + '" onclick="deleteSub(this.dataset.sid)">' + escapeHtml(t('adminDelete')) + '</button></div></div>'
      ).join('');
    }
    function markSubReviewed(id) {
      submissions = submissions.map(s => s.id === id ? Object.assign({}, s, { status: 'تمت المراجعة' }) : s);
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
      renderAdminSubmissions();
    }
    function markSubDone(id) {
      submissions = submissions.map(s => s.id === id ? Object.assign({}, s, { status: 'مكتمل' }) : s);
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
      renderAdminSubmissions();
    }
    function deleteSub(id) {
      submissions = submissions.filter(s => s.id !== id);
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
      updateSubTabCount();
      renderAdminSubmissions();
    }

    function selectVideo(ytId) {
      const videos = INITIAL_DATA.videos[currentLang] || INITIAL_DATA.videos.ar;
      activeVideoId = ytId;
      const active = videos.find(v => v.youtubeId === ytId) || videos[0];
      document.getElementById('yt-frame').src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(active.youtubeId) + '?rel=0';
      document.getElementById('video-meta-bar').innerHTML =
        '<div><strong style="font-size:15px;display:block;">' + escapeHtml(active.title) + '</strong><span class="meta">' + escapeHtml(active.description) + '</span></div>' +
        '<a href="' + escapeHtml(active.watchUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline">' + escapeHtml(t('videoWatchYt')) + '</a>';
      document.getElementById('video-tabs').innerHTML = videos
        .map((v, i) => '<button type="button" class="btn ' + (v.youtubeId === active.youtubeId ? 'btn-primary' : 'btn-outline') + '" data-yt="' + escapeHtml(v.youtubeId) + '" onclick="selectVideo(this.dataset.yt)">0' + (i + 1) + ' · ' + escapeHtml(v.channel) + '</button>')
        .join('');
    }

    function renderFilters() {
      const cats = ['الكل', 'أخبار', 'مقالات', 'فعاليات', 'تراث'];
      document.getElementById('category-filters').innerHTML = cats
        .map(c => '<button type="button" class="filter-btn ' + (currentCategory === c ? 'active' : '') + '" data-cat="' + escapeHtml(c) + '" onclick="setCategory(this.dataset.cat)">' + escapeHtml(catLabel(c)) + '</button>')
        .join('');
    }
    function setCategory(c) { currentCategory = c; renderFilters(); renderNews(); }

    function renderNews() {
      const query = (document.getElementById('news-search').value || '').trim().toLowerCase();
      const displayList = getDisplayArticles();
      const filtered = displayList.filter(a => (currentCategory === 'الكل' || a.category === currentCategory) && (!query || a.title.toLowerCase().includes(query) || a.summary.toLowerCase().includes(query)));
      const grid = document.getElementById('news-grid');
      if (!filtered.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;padding:24px 0;"><p style="color:var(--muted);margin-bottom:10px;">' + escapeHtml(t('newsEmpty')) + '</p><button type="button" class="btn btn-outline" onclick="currentCategory=\\'الكل\\';document.getElementById(\\'news-search\\').value=\\'\\';renderFilters();renderNews();">' + escapeHtml(t('newsShowAll')) + '</button></div>';
        return;
      }
      grid.innerHTML = filtered.map((a, idx) => {
        const src = a.imageUrl ? (a.imageUrl.startsWith('/') ? '.' + a.imageUrl : a.imageUrl) : '';
        const imgTag = src ? '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(a.title) + '" />' : '';
        const isFeatured = idx === 0 && currentCategory === 'الكل' && !query;
        return '<article class="news-card ' + (isFeatured ? 'featured' : '') + '">' + imgTag + '<div class="news-body"><div class="meta">' + escapeHtml(catLabel(a.category)) + ' · <span class="tabular">' + escapeHtml(a.date) + '</span> · ' + escapeHtml(a.author) + '</div><h3>' + escapeHtml(a.title) + '</h3><p>' + escapeHtml(a.summary) + '</p><div><button type="button" class="btn btn-outline" data-aid="' + escapeHtml(a.id) + '" onclick="openArticle(this.dataset.aid)">' + escapeHtml(isFeatured ? t('newsReadFull') : t('newsReadMore')) + '</button></div></div></article>';
      }).join('');
    }

    function openArticle(id) {
      const a = getDisplayArticles().find(x => x.id === id);
      if (!a) return;
      document.getElementById('modal-article-meta').textContent = catLabel(a.category) + ' · ' + a.date + ' · ' + a.author;
      const src = a.imageUrl ? (a.imageUrl.startsWith('/') ? '.' + a.imageUrl : a.imageUrl) : '';
      const imgTag = src ? '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(a.title) + '" style="border-radius:8px;margin-bottom:18px;max-height:360px;width:100%;object-fit:cover;" />' : '';
      const paras = String(a.content || '').split(/\\n+/).filter(Boolean).map(p => '<p style="margin-bottom:14px;font-size:15px;">' + escapeHtml(p) + '</p>').join('');
      const srcBlock = a.sourceName ? '<div class="notice-box"><strong>' + escapeHtml(t('articleSourceLabel')) + '</strong> ' + (a.sourceUrl ? '<a href="' + escapeHtml(a.sourceUrl) + '" target="_blank" rel="noopener noreferrer" style="color:var(--palm);text-decoration:underline;">' + escapeHtml(a.sourceName) + '</a>' : escapeHtml(a.sourceName)) + '</div>' : '';
      document.getElementById('modal-article-body').innerHTML = imgTag + '<h2 style="font-size:30px;margin-bottom:14px;">' + escapeHtml(a.title) + '</h2>' + paras + srcBlock;
      document.getElementById('article-modal').classList.add('open');
    }
    function closeArticle() { document.getElementById('article-modal').classList.remove('open'); }
    function openTeam() { document.getElementById('team-modal').classList.add('open'); }
    function closeTeam() { document.getElementById('team-modal').classList.remove('open'); }

    function parseCsv(text) {
      const rows = []; let row = [], cell = '', q = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i], nx = text[i + 1];
        if (ch === '"' && q && nx === '"') { cell += '"'; i++; }
        else if (ch === '"') q = !q;
        else if (ch === ',' && !q) { row.push(cell); cell = ''; }
        else if ((ch === '\\n' || ch === '\\r') && !q) { if (ch === '\\r' && nx === '\\n') i++; row.push(cell); cell = ''; if (row.some(c => c.trim())) rows.push(row); row = []; }
        else cell += ch;
      }
      row.push(cell); if (row.some(c => c.trim())) rows.push(row);
      if (rows.length < 2) return [];
      const h = rows[0].map(x => x.trim().toLowerCase());
      const get = (r, k) => { const idx = h.indexOf(k); return idx >= 0 ? (r[idx] || '').trim() : ''; };
      return rows.slice(1).map((r, idx) => ({
        id: get(r, 'id') || 'sheet-' + idx, title: get(r, 'title'), summary: get(r, 'summary'),
        content: get(r, 'content') || get(r, 'summary'), category: get(r, 'category') || 'أخبار',
        date: get(r, 'date') || new Date().toISOString().slice(0, 10), author: get(r, 'author') || 'Google Sheets',
        imageUrl: get(r, 'imageurl') || undefined
      })).filter(x => x.title);
    }

    async function syncNews(forceFail) {
      const banner = document.getElementById('news-error-banner');
      const note = document.getElementById('data-source-note');
      const fb = document.getElementById('source-feedback');
      if (forceFail) {
        articles = loadLocalArticles(); renderNews();
        banner.style.display = 'block'; banner.innerHTML = '<strong>' + escapeHtml(t('newsErrHeading')) + ':</strong> ' + escapeHtml(t('newsErrFallbackMsg'));
        note.textContent = t('newsModeFallback');
        if (fb) { fb.style.display = 'block'; fb.textContent = t('newsErrFallbackMsg'); }
        return;
      }
      if (!sheetUrl) { banner.style.display = 'none'; articles = loadLocalArticles(); note.textContent = t('newsModeLocal'); renderNews(); return; }
      try {
        const res = await fetch(sheetUrl);
        if (!res.ok) throw new Error('HTTP');
        const txt = await res.text();
        const parsed = txt.trim().startsWith('[') ? JSON.parse(txt) : parseCsv(txt);
        if (!parsed.length) throw new Error('Empty');
        articles = parsed; banner.style.display = 'none';
        note.textContent = t('newsModeSheet');
        if (fb) { fb.style.display = 'block'; fb.textContent = t('newsModeSheet'); }
        renderNews(); renderAdminArticles();
      } catch (err) {
        articles = loadLocalArticles(); renderNews();
        banner.style.display = 'block'; banner.innerHTML = '<strong>' + escapeHtml(t('newsErrHeading')) + ':</strong> ' + escapeHtml(t('newsErrFallbackMsg'));
        note.textContent = t('newsModeFallback');
        if (fb) { fb.style.display = 'block'; fb.textContent = t('newsErrFallbackMsg'); }
      }
    }
    function saveSheetAndSync() {
      sheetUrl = document.getElementById('sheet-url-input').value.trim();
      localStorage.setItem(SHEET_KEY, sheetUrl);
      syncNews(false);
    }

    async function sha256Hex(str) {
      if (window.crypto && crypto.subtle) {
        const buf = new TextEncoder().encode(str);
        const hash = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      return '';
    }

    function openAdmin() {
      document.getElementById('admin-modal').classList.add('open');
      const isOpen = sessionStorage.getItem(SESSION_KEY) === '1';
      document.getElementById('admin-lock').style.display = isOpen ? 'none' : 'block';
      document.getElementById('admin-panel').style.display = isOpen ? 'block' : 'none';
      if (isOpen) { renderAdminArticles(); renderAdminSubmissions(); }
    }
    function closeAdmin() { document.getElementById('admin-modal').classList.remove('open'); }
    function lockAdmin() {
      sessionStorage.removeItem(SESSION_KEY);
      document.getElementById('admin-lock').style.display = 'block';
      document.getElementById('admin-panel').style.display = 'none';
    }
    async function unlockAdmin(e) {
      e.preventDefault();
      const val = document.getElementById('admin-code-input').value.trim();
      const errEl = document.getElementById('admin-lock-error');
      errEl.textContent = t('adminVerifying');
      const digest = await sha256Hex(ADMIN_SALT + val);
      if (digest === ADMIN_DIGEST) {
        sessionStorage.setItem(SESSION_KEY, '1');
        errEl.textContent = '';
        document.getElementById('admin-code-input').value = '';
        document.getElementById('admin-lock').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        renderAdminArticles(); renderAdminSubmissions();
      } else { errEl.textContent = t('adminWrongPass'); }
    }
    function switchAdminTab(name, btn) {
      document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-articles').style.display = name === 'articles' ? 'block' : 'none';
      document.getElementById('tab-submissions').style.display = name === 'submissions' ? 'block' : 'none';
      document.getElementById('tab-source').style.display = name === 'source' ? 'block' : 'none';
      if (name === 'submissions') renderAdminSubmissions();
    }
    function saveNewArticle(e) {
      e.preventDefault();
      const title = document.getElementById('new-title').value.trim();
      const summary = document.getElementById('new-summary').value.trim();
      const content = document.getElementById('new-content').value.trim();
      const fb = document.getElementById('article-feedback');
      if (!title || !summary || !content) { fb.textContent = t('adminErrRequired'); return; }
      articles.unshift({
        id: 'local-' + Date.now(),
        title,
        category: document.getElementById('new-category').value,
        date: document.getElementById('new-date').value,
        author: document.getElementById('new-author').value.trim() || t('teamSubtitle'),
        summary,
        content,
        imageUrl: document.getElementById('new-image').value.trim() || undefined
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
      e.target.reset();
      populateSelects();
      document.getElementById('new-date').value = new Date().toISOString().slice(0, 10);
      fb.textContent = t('adminAddedMsg');
      renderNews(); renderAdminArticles();
    }
    function deleteArticle(id) {
      articles = articles.filter(a => a.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
      renderNews(); renderAdminArticles();
    }
    function renderAdminArticles() {
      const displayList = getDisplayArticles();
      document.getElementById('admin-articles-list').innerHTML = displayList.map(a =>
        '<div class="article-row"><div><strong style="font-size:15px;">' + escapeHtml(a.title) + '</strong><div class="meta">' + escapeHtml(catLabel(a.category)) + ' · ' + escapeHtml(a.date) + '</div></div><button type="button" class="btn btn-danger" data-aid="' + escapeHtml(a.id) + '" onclick="deleteArticle(this.dataset.aid)">' + escapeHtml(t('adminDelete')) + '</button></div>'
      ).join('');
    }
    function resetDefaults() {
      articles = INITIAL_DATA.articles.slice();
      sheetUrl = '';
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
      localStorage.removeItem(SHEET_KEY);
      document.getElementById('sheet-url-input').value = '';
      const fb = document.getElementById('source-feedback');
      if (fb) { fb.style.display = 'block'; fb.textContent = t('adminResetMsg'); }
      renderNews(); renderAdminArticles();
    }

    let bulbulMessages = [{ role: 'assistant', text: '', isWelcome: true }];
    let bulbulLoading = false;
    function renderBulbulSugs() {
      const box = document.getElementById('bulbul-sugs');
      if (!box) return;
      const list = [t('bulbulSug1'), t('bulbulSug2'), t('bulbulSug3'), t('bulbulSug4')];
      box.innerHTML = list.map(s => '<button type="button" class="bulbul-sug-btn" data-q="' + escapeHtml(s) + '" onclick="askBulbul(this.dataset.q)">' + escapeHtml(s) + '</button>').join('');
    }
    function formatBulbulSafe(raw) {
      return String(raw || '').split('\\n').map(line => {
        const tLine = line.trim();
        if (!tLine) return '<div style="height:6px;"></div>';
        const isBullet = tLine.startsWith('* ') || tLine.startsWith('- ');
        const safe = escapeHtml(isBullet ? tLine.slice(2) : line).replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
        return isBullet
          ? '<div style="display:flex;gap:8px;align-items:flex-start;"><span style="color:#8A6035;font-weight:700;">•</span><span>' + safe + '</span></div>'
          : '<p style="margin-bottom:4px;">' + safe + '</p>';
      }).join('');
    }
    function renderBulbulMessages() {
      const box = document.getElementById('bulbul-messages');
      if (!box) return;
      const PALM_ICON = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F8F7F4"/><ellipse cx="50" cy="83" rx="26" ry="8" fill="#C9A46C"/><path d="M46 82 C47 68,49 54,48 40 L54 40 C55 54,54 68,56 82 Z" fill="#7A512E"/><g class="palm-svg-crown"><circle cx="40" cy="52" r="2.6" fill="#D99B26"/><circle cx="62" cy="52" r="2.6" fill="#D99B26"/><path d="M51 39 C38 25,22 24,15 35 C25 32,38 33,51 39 Z" fill="#2D6A4F"/><path d="M51 39 C64 25,80 24,87 35 C77 32,64 33,51 39 Z" fill="#2D6A4F"/><path d="M51 40 C36 36,20 42,16 54 C27 46,39 43,51 40 Z" fill="#1B4332"/><path d="M51 40 C66 36,82 42,86 54 C75 46,63 43,51 40 Z" fill="#1B4332"/><path d="M51 38 C42 21,30 16,22 21 C32 22,42 27,51 38 Z" fill="#40916C"/><path d="M51 38 C60 21,72 16,80 21 C70 22,60 27,51 38 Z" fill="#40916C"/><path d="M51 38 C48 22,49 12,51 9 C53 12,54 22,51 38 Z" fill="#52B788"/><circle cx="51" cy="39" r="3.4" fill="#6F4827"/></g></svg>';
      box.innerHTML = bulbulMessages.map(m => {
        if (m.role === 'assistant') {
          return '<div class="bulbul-row"><div class="bulbul-avatar-sm">' + PALM_ICON + '</div><div class="bulbul-bubble bot">' + formatBulbulSafe(m.text) + '</div></div>';
        }
        return '<div class="bulbul-row user"><div class="bulbul-bubble user">' + escapeHtml(m.text) + '</div></div>';
      }).join('');
      if (bulbulLoading) {
        box.innerHTML += '<div class="bulbul-row"><div class="bulbul-avatar-sm">' + PALM_ICON + '</div><div class="bulbul-bubble bot" style="color:var(--muted);">' + escapeHtml(t('bulbulThinking')) + '</div></div>';
      }
      box.scrollTop = box.scrollHeight;
    }
    function resetBulbul() {
      bulbulMessages = [{ role: 'assistant', text: t('bulbulWelcome'), isWelcome: true }];
      bulbulLoading = false;
      renderBulbulMessages();
    }
    function submitBulbul(e) {
      e.preventDefault();
      const inp = document.getElementById('bulbul-input');
      const val = (inp.value || '').trim();
      if (!val) return;
      inp.value = '';
      askBulbul(val);
    }
    async function askBulbul(text) {
      if (!text || bulbulLoading) return;
      bulbulMessages.push({ role: 'user', text: text });
      if (window.location.protocol === 'file:') {
        const offlineMsg = currentLang === 'ar'
          ? 'يعمل مرسال الخبراء عبر رابط الموقع المنشور مباشرةً على المتصفح (لا يعمل عند فتح ملف HTML بدون خادم).'
          : 'Mersal Al-Khabra requires the live published site URL to reply (it cannot call the server when opened as a local file).';
        bulbulMessages.push({ role: 'assistant', text: offlineMsg });
        renderBulbulMessages();
        return;
      }
      bulbulLoading = true;
      document.getElementById('bulbul-avatar').classList.add('thinking');
      document.getElementById('bulbul-status').textContent = t('bulbulThinking');
      document.getElementById('bulbul-send-btn').disabled = true;
      renderBulbulMessages();

      const attempt = async () => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);
        try {
          const res = await fetch('/api/bulbul/chat', {
            method: 'POST',
            credentials: 'same-origin',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              messages: bulbulMessages.filter(m => !m.isWelcome).map(m => ({ role: m.role, text: m.text })),
              lang: currentLang
            }),
            signal: controller.signal
          });
          const raw = await res.text().catch(() => '');
          let data = null;
          const trimmed = raw.trim();
          if (trimmed && (trimmed.startsWith('{') || trimmed.startsWith('['))) {
            try { data = JSON.parse(trimmed); } catch (e) { data = null; }
          }
          if (res.ok && data && data.reply) return { ok: true, reply: data.reply, followUps: Array.isArray(data.followUps) ? data.followUps : [], section: data.section || 'none', status: res.status };
          if (data && data.error) return { ok: false, error: data.error, status: res.status };
          if (res.status === 404 || res.status === 405) {
            return { ok: false, status: res.status, error: currentLang === 'ar' ? 'خادم مرسال الخبراء غير متاح على هذا الرابط. افتح رابط الموقع المنشور الكامل.' : 'Mersal Al-Khabra server endpoint is unavailable on this URL.' };
          }
          if (res.redirected || res.status === 401 || res.status === 403) {
            return { ok: false, status: res.status, error: currentLang === 'ar' ? 'انتهت جلسة المتصفح مؤقتاً. أعد تحميل الصفحة ثم جرّب مرة أخرى.' : 'Your browser session expired. Please refresh and try again.' };
          }
          return { ok: false, status: res.status, error: t('bulbulErrorFallback') };
        } catch (err) {
          if (err && err.name === 'AbortError') {
            return { ok: false, status: 408, error: currentLang === 'ar' ? 'استغرق الرد وقتاً أطول من المعتاد. حاول مرة أخرى.' : 'Request timed out. Please try again.' };
          }
          return { ok: false, status: 0, error: t('bulbulErrorFallback') };
        } finally {
          clearTimeout(timeoutId);
        }
      };

      try {
        let result = await attempt();
        if (!result.ok && (result.status === 0 || result.status === 408 || result.status === 429 || result.status >= 500)) {
          await new Promise(r => setTimeout(r, 450));
          result = await attempt();
        }
        bulbulMessages.push({ role: 'assistant', text: result.ok && result.reply ? result.reply : (result.error || t('bulbulErrorFallback')) });
      } finally {
        bulbulLoading = false;
        document.getElementById('bulbul-avatar').classList.remove('thinking');
        document.getElementById('bulbul-status').textContent = t('bulbulStatusReady');
        document.getElementById('bulbul-send-btn').disabled = false;
        renderBulbulMessages();
      }
    }

    let heroIndex = 0;
    let heroPaused = false;
    function renderHeroSlides() {
      const slides = INITIAL_DATA.heroSlides || [];
      const wrap = document.getElementById('hero-slides-wrap');
      const dots = document.getElementById('hero-dots');
      if (!wrap || !slides.length) return;
      if (!wrap.children.length) {
        wrap.innerHTML = slides.map((s, i) =>
          '<img class="hero-bg ' + (i === heroIndex ? 'active' : '') + '" style="object-position:' + escapeHtml(s.objectPosition || 'center center') + ';" src=".' + escapeHtml(s.src) + '" alt="' + escapeHtml((s.caption && s.caption[currentLang]) || '') + '" />'
        ).join('');
      } else {
        Array.from(wrap.children).forEach((el, i) => {
          el.classList.toggle('active', i === heroIndex);
        });
      }
      if (dots) {
        dots.innerHTML = slides.map((s, i) =>
          '<button type="button" class="hero-dot ' + (i === heroIndex ? 'active' : '') + '" data-hi="' + i + '" onclick="heroGo(Number(this.dataset.hi))" aria-label="' + escapeHtml((s.caption && s.caption[currentLang]) || '') + '"></button>'
        ).join('');
      }
      const cap = document.getElementById('hero-slide-caption');
      const active = slides[heroIndex];
      if (cap && active) {
        cap.textContent = '0' + (heroIndex + 1) + ' / 0' + slides.length + ' · ' + ((active.caption && active.caption[currentLang]) || '');
      }
    }
    function heroGo(i) {
      const len = (INITIAL_DATA.heroSlides || []).length;
      if (!len) return;
      heroIndex = (i + len) % len;
      renderHeroSlides();
    }
    function heroStep(delta) { heroGo(heroIndex + delta); }
    function heroToggle() {
      heroPaused = !heroPaused;
      const btn = document.getElementById('hero-toggle-btn');
      if (btn) btn.innerHTML = heroPaused ? '&#9654;' : '&#10074;&#10074;';
    }
    setInterval(() => { if (!heroPaused) heroStep(1); }, 3000);

    bulbulMessages = [{ role: 'assistant', text: t('bulbulWelcome'), isWelcome: true }];
    applyTranslations();
    renderHeroSlides();
    renderBulbulMessages();
    renderStatic();
  </script>
</body>
</html>`;
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
