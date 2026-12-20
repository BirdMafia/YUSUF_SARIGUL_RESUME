import type { ImageMetadata } from 'astro';
import pchealthOverview from '../assets/projects/pchealth-overview.png';
import pchealthChecks from '../assets/projects/pchealth-checks.png';
import pchealthHistory from '../assets/projects/pchealth-history.png';
import guardianHome from '../assets/projects/guardian-home.png';
import guardianDevice from '../assets/projects/guardian-device.png';
import guardianPairing from '../assets/projects/guardian-pairing.png';
import shoebaeDashboard from '../assets/projects/shoebae-dashboard.png';
import shoebaePhonePairs from '../assets/projects/shoebae-phone-pairs.png';
import shoebaePhoneSell from '../assets/projects/shoebae-phone-sell.png';
import shoebaeTaxes from '../assets/projects/shoebae-taxes.png';
import drivenav from '../assets/projects/drivenav.png';

export type Shot = { src: ImageMetadata; alt: string; phone?: boolean };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  kind: 'product' | 'lab' | 'academic' | 'personal';
  platforms?: string;
  tech: string[];
  summary: string;
  problem: string;
  built: string[];
  highlights?: { label: string; value: string }[];
  next?: string;
  links: Link[];
  shots: Shot[];
  terminal?: string;
};

const GH = 'https://github.com/BirdMafia';

export const projects: Project[] = [
  {
    slug: 'pc-health',
    name: 'PC Health',
    tagline: 'Checks your computer, explains problems in plain words, and keeps drivers up to date.',
    status: 'v0.2 · early builds',
    kind: 'product',
    platforms: 'Windows · macOS · Linux',
    tech: ['Rust', 'Tauri 2', 'PowerShell / CIM', 'Windows Update API', 'fwupd', 'GitHub Actions'],
    summary:
      'A tray app and command line tool that runs health checks on a schedule and warns about problems before they matter, such as a drive that will be full in a few weeks, a device without a working driver, or security updates that have been waiting too long.',
    problem:
      'Most people only find out their computer has a problem when it breaks. Remote monitoring tools exist for IT shops, but they are priced per device and built for experts, and quick health scripts often report a check that could not run as healthy.',
    built: [
      'Rust core with collectors for Windows, macOS and Linux: storage with a "full in N days" forecast, memory and CPU, pending updates, drivers, firewall and encryption, antivirus, crashed services, crash logs, battery wear and startup apps.',
      'Every finding has a severity and a "What to do" step written for non-experts. A check that could not run is shown as unknown, never as healthy.',
      'Automatic driver updates from trusted sources only: Windows Update, then the PC maker\'s own signed tool (Dell, Lenovo, HP), then NVIDIA and AMD directly, with a restore point, driver backup, post-install device check and automatic rollback.',
      'Desktop app built with Tauri 2 (tray icon, scheduled checks, notifications) plus a `pchealth` CLI with JSON and HTML reports and exit codes for monitoring.',
      'CI runs tests and live checks on Windows, macOS and Linux, and builds installers for all three on every release tag.',
    ],
    highlights: [
      { label: 'Platforms', value: '3' },
      { label: 'Health checks', value: '11' },
      { label: 'Driver sources', value: '4 trusted' },
    ],
    next: 'Testing on real hardware, a public release with installers, then a Pro tier and a helper for checking family PCs.',
    links: [{ label: 'Code', href: `${GH}/Windows-Diagnostics-Toolkit` }],
    shots: [
      { src: pchealthOverview, alt: 'PC Health overview with a health score and findings' },
      { src: pchealthChecks, alt: 'Table of all checks and their results' },
      { src: pchealthHistory, alt: 'History charts with a disk-full forecast' },
    ],
  },
  {
    slug: 'home-guardian',
    name: 'Home Guardian',
    tagline: 'Secure, local-first home sensor hub for leaks, temperature and doors.',
    status: 'v0.2 · software release',
    kind: 'product',
    platforms: 'Raspberry Pi · Windows · macOS · Linux · phone app',
    tech: ['Python', 'FastAPI', 'HMAC-SHA256', 'TLS / local CA', 'Web Push', 'PWA', 'Docker', 'ESP32'],
    summary:
      'Cheap ESP32 sensors send signed readings to a small hub on a Raspberry Pi or any computer. A phone dashboard shows every room and sends alerts for leaks, freezing pipes, doors left open and sensors that go quiet. No cloud account needed.',
    problem:
      'Most DIY sensor setups trust anything on the Wi-Fi, so a spoofed or replayed message looks real, and a sensor that dies silently keeps showing its last reading.',
    built: [
      'One-time pairing codes (typed or scanned as a QR code) give each sensor its own 256-bit key. Every request is signed over method, path, sensor ID, timestamp, nonce and body hash, so replays, tampering and impersonation are refused.',
      'Alert engine for water, freeze risk, heat, humidity, low battery, open doors, away-mode activity and offline sensors, with one open alert per problem so a sensor cannot spam your phone.',
      'Installable phone dashboard (PWA) with rooms, history charts, an alert inbox and away mode, plus Web Push and ntfy notifications.',
      'Password sign-in with scrypt, CSRF protection, a strict Content Security Policy, and a tamper-evident audit log kept in a hash chain.',
      '`iot-guardian try` starts a simulated house where you can watch a leak, a freeze warning and a forged message being refused, all in one command.',
    ],
    highlights: [
      { label: 'Cloud account needed', value: 'None' },
      { label: 'Alert types', value: '9' },
      { label: 'Tested on', value: '3 OSes' },
    ],
    next: 'ESP32 firmware for real leak, temperature and door sensors, then measurements on real hardware.',
    links: [{ label: 'Code', href: `${GH}/IoT-Guardian` }],
    shots: [
      { src: guardianHome, alt: 'Phone home screen with an urgent leak alert and sensors grouped by room', phone: true },
      { src: guardianDevice, alt: 'Sensor detail with 24-hour temperature and humidity charts', phone: true },
      { src: guardianPairing, alt: 'Adding a sensor with a one-time pairing code and QR code', phone: true },
    ],
  },
  {
    slug: 'storm-risk',
    name: 'Storm Risk',
    tagline: 'How likely is a tornado, large hail or damaging wind near this address?',
    status: 'v0.2 · website built',
    kind: 'product',
    platforms: 'Web · command line',
    tech: ['Python', 'pandas', 'SciPy', 'H3 grid', 'Astro', 'MapLibre', 'NOAA data'],
    summary:
      'Yearly odds of six severe-weather hazards for any US address, built from 70+ years of NOAA Storm Prediction Center reports, with uncertainty ranges and a method tested on years the model never saw.',
    problem:
      'Home buyers and renters have no simple way to see storm history for an address. My original tornado model also claimed about 90% accuracy, but it was tuned on the same data it was tested on. Re-tested honestly, it barely beat guessing the most common class.',
    built: [
      'Data pipeline over 1.05 million NOAA tornado, hail and wind reports, gridded into hexagons over the contiguous US.',
      'Risk model fitted only on years up to 2012 and scored on 2013–2025: it beats both a single national rate and raw local history for all six hazards (AUC 0.80–0.93).',
      'Static website with address search, a map of nearby tornado tracks, live warnings, and a page for every county and state.',
      'The original class model is kept in the repo with an honest re-evaluation and credit to the original team.',
    ],
    highlights: [
      { label: 'NOAA reports', value: '1.05M' },
      { label: 'Hazards', value: '6' },
      { label: 'Held-out AUC', value: '0.80–0.93' },
    ],
    next: 'Free public hosting, then a detailed paid report and a small data API.',
    links: [{ label: 'Code', href: `${GH}/Tornado_Prediction_Model` }],
    shots: [],
    terminal: `$ stormrisk lookup 35.34 -97.49
Storm risk near 35.3400, -97.4900 (OK)
Chance of a report within 25 miles, typical year:

  Any tornado               68.3%   2.4x US avg
  Strong tornado (EF2+)     21.4%   2.7x US avg
  Hail 1 inch or larger     99.5%   3.4x US avg
  Hail 2 inches or larger   59.4%   3.8x US avg
  Damaging wind (58 mph+)  100.0%   2.4x US avg
  Severe wind (75 mph+)     67.5%   2.9x US avg`,
  },
  {
    slug: 'shoebae',
    name: 'ShoeBae',
    tagline: 'Profit tracker for sneaker resellers: know what every flip really made.',
    status: 'v0.1 · working app',
    kind: 'product',
    platforms: 'Web app · installs on iPhone, Android, Windows, Mac, Linux',
    tech: ['Python', 'Django', 'htmx', 'PWA', 'PostgreSQL / SQLite', 'Docker', 'TOTP 2FA'],
    summary:
      'Tracks the pairs you buy, where they are listed and what they sold for, then works out real profit after StockX, GOAT, eBay and every other marketplace takes its cut, with a tax summary at the end of the year.',
    problem:
      'Resale margins have shrunk, so resellers need volume and exact numbers. Fees differ by marketplace, seller level and price, and spreadsheets get them wrong. ShoeBae started as a class marketplace project; I rebuilt it into a tool resellers actually need.',
    built: [
      'Fee engine for 11 marketplaces and sale types (StockX seller levels, GOAT tiers, eBay\'s $150+ sneaker rule, Grailed, Mercari, Poshmark and more). Each sale stores the breakdown it used, so old sales do not change when fees do.',
      'Inventory by pair with lots, barcode scanning, listings, expenses and mileage, and a dashboard with net profit, sell-through and days to sell.',
      'Schedule C style tax summary with per-marketplace totals to check against each 1099-K, plus CSV import and export.',
      'Works offline at sneaker shows and syncs later; two-factor sign-in; self-host with Docker. 58 automated tests in CI on three operating systems.',
    ],
    highlights: [
      { label: 'Marketplaces', value: '11' },
      { label: 'Automated tests', value: '58' },
      { label: 'Works offline', value: 'Yes' },
    ],
    next: 'eBay sync through the official API, then hosted Free, Pro and Shop plans.',
    links: [{ label: 'Code', href: `${GH}/ShoeBae` }],
    shots: [
      { src: shoebaeDashboard, alt: 'ShoeBae dashboard with profit, fees and sell-through' },
      { src: shoebaePhonePairs, alt: 'List of pairs on a phone', phone: true },
      { src: shoebaePhoneSell, alt: 'Recording a sale on a phone with a live fee breakdown', phone: true },
      { src: shoebaeTaxes, alt: 'Tax summary with cost of goods sold and marketplace totals' },
    ],
  },
  {
    slug: 'alert-triage',
    name: 'Alert Triage Automation',
    tagline: 'Security alert pipeline with durable queues, retries and explainable priorities.',
    status: 'Lab · tested',
    kind: 'lab',
    tech: ['Python', 'SQLite', 'HTTP APIs', 'JSON', 'GitHub Actions'],
    summary:
      'Ingests synthetic security alerts, enriches them through mock APIs, deduplicates and ranks them, and writes investigation reports, without losing work when a step fails.',
    problem:
      'Security teams lose time to duplicate alerts, flaky enrichment APIs and work that disappears when a step fails halfway.',
    built: [
      'Durable SQLite queue with atomic claims, expiring leases, bounded retries and an audit log.',
      'Explainable priority scoring and JSON and Markdown reports.',
      'One-command demo that injects HTTP 429 and 503 failures and shows recovery.',
    ],
    links: [{ label: 'Code', href: `${GH}/Alert-Triage-Automation` }],
    shots: [],
  },
  {
    slug: 'drivenav',
    name: 'DriveNav',
    tagline: 'Assistive driving system that alerts deaf and hard-of-hearing drivers to emergency vehicles.',
    status: 'Senior design · 2025',
    kind: 'academic',
    tech: ['Python', 'YOLOv5', 'YAMNet', 'TensorFlow Lite', 'BLE', 'Raspberry Pi', 'ESP32'],
    summary:
      'Senior design capstone that combines emergency-light recognition and siren detection with visual and haptic alerts in the car.',
    problem: 'Drivers who are deaf or hard of hearing can miss sirens and approaching emergency vehicles.',
    built: [
      'Emergency-light recognition (YOLOv5) and siren detection (YAMNet) on a Raspberry Pi 5 with TensorFlow Lite.',
      'Touchscreen interface, Bluetooth sensor inputs and GPIO haptic alerts.',
      'I coordinated the team as project manager.',
    ],
    links: [
      { label: 'Case study', href: 'https://yas272.wixsite.com/drivenav-1' },
      { label: 'Repo', href: `${GH}/DriveNAV` },
    ],
    shots: [{ src: drivenav, alt: 'DriveNav touchscreen showing the DN logo' }],
  },
  {
    slug: 'pocket-lab',
    name: 'Pocket Lab',
    tagline: 'iPhone-focused coding workspace for GitHub projects.',
    status: 'In progress',
    kind: 'personal',
    tech: ['Mobile web', 'GitHub workflows', 'Script editing', 'Project testing'],
    summary:
      'A mobile web app that brings GitHub workflows, script editing, code execution and project testing into one phone-friendly interface.',
    problem: 'Editing, running and testing project code away from a laptop is awkward on a phone.',
    built: ['Mobile interface for browsing GitHub projects, editing scripts, running code and testing projects on the go.'],
    links: [],
    shots: [],
  },
  {
    slug: 'workflow-automation',
    name: 'Local Workflow Automation',
    tagline: 'Self-hosted n8n stack with sandboxed execution and private web search.',
    status: 'Personal',
    kind: 'personal',
    tech: ['n8n', 'Docker Compose', 'Ubuntu', 'VirtualBox', 'OpenAI API', 'SearXNG'],
    summary:
      'Self-hosted workflow orchestration on an Ubuntu VM, with sandboxed code execution and SearXNG web search.',
    problem: 'Running AI-assisted automations without sending every workflow through third-party hosted tools.',
    built: [
      'n8n, a code sandbox and SearXNG in Docker Compose on an Ubuntu VM.',
      'API-key authentication, VM port forwarding, container networking, startup procedures and service health checks.',
    ],
    links: [],
    shots: [],
  },
];

export const products = projects.filter((p) => p.kind === 'product');
export const otherProjects = projects.filter((p) => p.kind !== 'product');
export const projectsWithPages = projects.filter((p) => p.kind === 'product' || p.slug === 'alert-triage' || p.slug === 'drivenav');

export const earlierWork: { name: string; note: string; href?: string }[] = [
  { name: 'Apollo Threads', note: 'Shopify storefront for custom apparel', href: 'http://www.apollo-threads.com/' },
  { name: 'FPGA digital signal processor', note: 'Verilog audio DSP pipeline on a Basys3 board' },
  { name: 'TI-30XIIS teardown', note: 'Hardware reverse engineering of a scientific calculator', href: 'https://yas272.wixsite.com/yusuf-sarigul' },
  { name: 'Original portfolio site', note: 'React site this one replaced, kept in the repo', href: 'https://github.com/BirdMafia/YUSUF_SARIGUL_RESUME/tree/main/legacy' },
];
