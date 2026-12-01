/**
 * ============================================================================
 * JASIQ Labs — Portfolio Data & Interactive Controller
 * ============================================================================
 * Edit the `projectsData` array below to add, update, or reorder projects.
 * Replace placeholder images in `/assets/projects/` with your real UI screens.
 */

const projectsData = [
  // =========================================================================
  // DELIVERED PROJECTS
  // =========================================================================
  {
    id: 'brickops-erp',
    title: 'BrickOps — Brick & Block Factory ERP',
    status: 'Delivered',
    category: 'SaaS / Web & Android App',
    isMobileApp: true,
    shortSummary:
      'Manufacturing, raw-material inventory, labour, sales, and fleet dispatch ERP built for Fly Ash Brick, Concrete Block, and Paver plants across India.',
    fullDescription:
      'BrickOps digitizes end-to-end plant operations for Fly Ash Brick, Concrete Block, and Paver manufacturers. Paired with a dedicated Android companion app on Google Play, it tracks daily batch production, raw material stock, labour, fleet dispatches, and GST billing in real time.',
    features: [
      'Real-time daily production batch tracking & curing yard inventory',
      'Raw material stock monitoring (Fly Ash, Cement, Aggregate, Admixtures)',
      'Fleet dispatch scheduling, delivery challans, and labour management',
      'Dedicated Android app on Google Play for plant & field operations',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Android', 'Google Play'],
    liveUrl: 'https://brickops.co.in/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jasiqlabs.brickops',
    screenshots: [
      {
        src: 'assets/projects/brickops-web.png',
        alt: 'BrickOps Manufacturing ERP Web Platform',
        caption: 'BrickOps Web Platform (brickops.co.in)',
      },
      {
        src: 'assets/projects/brickops-play.png',
        alt: 'BrickOps Android App on Google Play Store',
        caption: 'BrickOps Android App on Google Play',
      },
    ],
  },
  {
    id: 'flyrent',
    title: 'FlyRent — Smart Rental & Customer Platform',
    status: 'Delivered',
    category: 'Web & Android App',
    isMobileApp: true,
    shortSummary:
      'Full-stack rental discovery and customer booking platform with a live web portal and production Android application on Google Play.',
    fullDescription:
      'FlyRent streamlines rental discovery, customer onboarding, and booking workflows across web and mobile. Built for high-availability customer self-service with real-time availability, order tracking, and seamless Play Store distribution.',
    features: [
      'Responsive customer web portal with fast search & booking flows',
      'Production Android customer app published on Google Play',
      'Real-time booking status updates and customer notifications',
      'Centralized catalog, pricing, and customer support management',
    ],
    techStack: ['Web Platform', 'Android', 'REST API', 'Cloud Hosting', 'Google Play'],
    liveUrl: 'https://flyrent.in/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.smart365.customer',
    screenshots: [
      {
        src: 'assets/projects/flyrent-web.png',
        alt: 'FlyRent Web Platform',
        caption: 'FlyRent Web Platform (flyrent.in)',
      },
      {
        src: 'assets/projects/flyrent-play.png',
        alt: 'FlyRent Customer App on Google Play Store',
        caption: 'FlyRent Android App on Google Play',
      },
    ],
  },
  {
    id: 'anjuman-app',
    title: 'Anjuman — Trust, Masjid & Madrasa Management',
    status: 'Delivered',
    category: 'SaaS / Web & Android App',
    isMobileApp: true,
    shortSummary:
      'Comprehensive management software helping charitable trusts, masjids, and madrasas manage staff, donations, Chanda, expenses, and community records.',
    fullDescription:
      'Anjuman empowers charitable trusts, masjids, and madrasas with transparent financial and administrative governance. It unifies donation & Chanda collection, staff payroll, expense tracking, and community reporting across web and Android.',
    features: [
      'Transparent donation, Zakat, and Chanda receipting & ledgers',
      'Staff, imam, and teacher attendance & payroll management',
      'Expense approvals, audit-ready financial statements, and reports',
      'Official Android app published on Google Play Store',
    ],
    techStack: ['Web App', 'Android', 'Cloud Database', 'Automated Receipts', 'Google Play'],
    liveUrl: 'https://anjumanapp.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jasiqlabs.anjuman',
    screenshots: [
      {
        src: 'assets/projects/anjuman-web.png',
        alt: 'Anjuman Trust and Masjid Management Web Portal',
        caption: 'Anjuman Web Portal (anjumanapp.com)',
      },
      {
        src: 'assets/projects/anjuman-play.png',
        alt: 'Anjuman Android App on Google Play Store',
        caption: 'Anjuman Android App on Google Play',
      },
    ],
  },
  {
    id: 'jasiq-coreops',
    title: 'JASIQ CoreOps — Enterprise Operations Suite',
    status: 'Delivered',
    category: 'SaaS / Web App',
    isMobileApp: false,
    shortSummary:
      'Centralized enterprise operations and workflow orchestration portal engineered for internal team governance, project tracking, and operational visibility.',
    fullDescription:
      'JASIQ CoreOps serves as a unified operational backbone for managing workflows, team tasks, client deliverables, and real-time KPIs from a single high-speed web interface.',
    features: [
      'Role-based operational dashboards and workflow tracking',
      'Project milestone governance and team resource allocation',
      'Centralized audit trails and automated status reporting',
      'High-availability cloud deployment at coreops.jasiqlabs.com',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://coreops.jasiqlabs.com/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/coreops-web.png',
        alt: 'JASIQ CoreOps Web Dashboard',
        caption: 'JASIQ CoreOps Portal (coreops.jasiqlabs.com)',
      },
    ],
  },
  {
    id: 'jasiq-lms',
    title: 'JASIQ LMS — Learning Management System',
    status: 'Delivered',
    category: 'SaaS / EdTech Platform',
    isMobileApp: false,
    shortSummary:
      'Modern learning management portal enabling structured course delivery, student enrollment, progress tracking, and academic administration.',
    fullDescription:
      'JASIQ LMS provides institutions and training teams with a clean, scalable platform for hosting curriculum, tracking learner progress, managing cohorts, and issuing assessments.',
    features: [
      'Structured course modules, video/document lessons, and cohorts',
      'Student enrollment, attendance, and completion tracking',
      'Instructor management and automated assessment workflows',
      'Responsive web experience hosted at lms.jasiqlabs.com',
    ],
    techStack: ['Next.js', 'TypeScript', 'Cloud Storage', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://lms.jasiqlabs.com/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/lms-web.png',
        alt: 'JASIQ LMS Learning Management Portal',
        caption: 'JASIQ LMS Portal (lms.jasiqlabs.com)',
      },
    ],
  },
  {
    id: 'kisan-pure-milk',
    title: 'Kisan Pure Milk — Dairy Delivery & Operations',
    status: 'Delivered',
    category: 'SaaS / Web App',
    isMobileApp: false,
    shortSummary:
      'Fresh milk delivery management system built for customers, dairy staff, and delivery partners to coordinate daily subscriptions and route fulfillment.',
    fullDescription:
      'Kisan Pure Milk digitizes daily farm-to-home dairy logistics. Customers manage subscriptions and schedules while staff and delivery riders track morning routes, quantities, and billing effortlessly.',
    features: [
      'Customer subscription scheduling, pauses, and quantity adjustments',
      'Delivery partner route sheets and daily fulfillment tracking',
      'Automated customer billing, wallet/payment logs, and staff portals',
      'Live web platform deployed at kisanpuremilk.com',
    ],
    techStack: ['Web Platform', 'Node.js', 'Database', 'Route Management', 'Billing'],
    liveUrl: 'https://www.kisanpuremilk.com/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/kisanpuremilk-web.png',
        alt: 'Kisan Pure Milk Delivery Management Platform',
        caption: 'Kisan Pure Milk (kisanpuremilk.com)',
      },
    ],
  },
  {
    id: 'labelally',
    title: 'LabelAlly Entertainment — Music & Rights Platform',
    status: 'Delivered',
    category: 'Web Platform',
    isMobileApp: false,
    shortSummary:
      'Digital music distribution, YouTube channel management, and rights administration platform built for artists, labels, and content creators.',
    fullDescription:
      'LabelAlly Entertainment provides end-to-end YouTube channel management, Content ID rights protection, and global music distribution services through a sleek corporate web platform.',
    features: [
      'YouTube channel growth, monetization, and Content ID rights management',
      'Artist & label onboarding workflows for global music distribution',
      'Clean editorial showcase highlighting catalog and partner services',
      'Production deployment at labelally.in',
    ],
    techStack: ['Modern Web', 'Responsive UI', 'SEO Optimized', 'Cloud Hosting'],
    liveUrl: 'https://www.labelally.in/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/labelally-web.png',
        alt: 'LabelAlly Entertainment Web Platform',
        caption: 'LabelAlly Entertainment (labelally.in)',
      },
    ],
  },
  {
    id: 'scentops',
    title: 'ScentOps — Commercial Scent Marketing',
    status: 'Delivered',
    category: 'E-Commerce / Web App',
    isMobileApp: false,
    shortSummary:
      'B2B commercial scent marketing and fragrance hardware storefront designed for hospitality, retail, and enterprise spaces.',
    fullDescription:
      'ScentOps delivers a high-trust digital storefront and B2B inquiry platform for commercial scent diffusers and signature fragrance solutions tailored to hotels, offices, and retail brands.',
    features: [
      'Product catalog for commercial scent diffusers and essential blends',
      'Enterprise consultation & space-sizing inquiry flows',
      'Fast, conversion-focused storefront deployed at scentops.shop',
      'Mobile-responsive browsing and clean brand presentation',
    ],
    techStack: ['E-Commerce', 'Responsive Web', 'Tailwind CSS', 'Cloud Hosting'],
    liveUrl: 'https://www.scentops.shop',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/scentops-web.png',
        alt: 'ScentOps Commercial Scent Marketing Storefront',
        caption: 'ScentOps Storefront (scentops.shop)',
      },
    ],
  },
  {
    id: 'pizzario',
    title: 'Pizzario — QSR & Franchise Network Platform',
    status: 'Delivered',
    category: 'Web Platform',
    isMobileApp: false,
    shortSummary:
      'Restaurant brand and franchise expansion portal showcasing Cloud Kitchen and Dine-In franchise models with direct investor lead capture.',
    fullDescription:
      'Pizzario connects prospective hospitality investors with structured Cloud Kitchen and Dine-In franchise opportunities, presenting unit economics, menu highlights, and streamlined franchise application flows.',
    features: [
      'Cloud Kitchen and Dine-In franchise model breakdowns',
      'Interactive menu showcase and brand storytelling',
      'Direct franchise inquiry and lead capture workflows',
      'Cloud-hosted web application on Render',
    ],
    techStack: ['React', 'Responsive Web', 'Lead Capture', 'Cloud Hosting'],
    liveUrl: 'https://pizzario-website.onrender.com',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/pizzario-web.png',
        alt: 'Pizzario Franchise Web Platform',
        caption: 'Pizzario Franchise Portal',
      },
    ],
  },

  // =========================================================================
  // IN PROGRESS / ABOUT TO PUBLISH
  // =========================================================================
  {
    id: 'hashqart-ecosystem',
    title: 'Hashqart — On-Demand Home Services Ecosystem',
    status: 'In Progress',
    deliveryNote: 'APK in Testing',
    category: 'Web & Android Ecosystem',
    isMobileApp: true,
    shortSummary:
      'On-demand home services marketplace connecting customers with verified professionals across web and mobile. Currently in final APK testing.',
    fullDescription:
      'Hashqart is a multi-surface home services marketplace featuring a customer web frontend, Customer & Service Provider Android apps (currently in APK testing), and centralized dispatch governance.',
    features: [
      'On-demand home service booking with verified local professionals',
      'Customer & Service Provider Android APKs currently in QA testing',
      'Live web frontend deployed for booking and service discovery',
      'Centralized dispatch, pricing, and SLA monitoring console',
    ],
    techStack: ['React', 'Android APK', 'Node.js', 'Cloud API', 'Real-Time Dispatch'],
    liveUrl: 'https://all-care-mint-frontend.onrender.com/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/hashqart-web.png',
        alt: 'Hashqart On-Demand Home Services Web Platform',
        caption: 'Hashqart Web Frontend (APK in Testing)',
      },
    ],
  },
  {
    id: 'careganga-healthcare',
    title: 'CareGanga Foundation & Healthcare System',
    status: 'In Progress',
    deliveryNote: 'Delivering End of December',
    category: 'Healthcare / NGO Platform',
    isMobileApp: false,
    shortSummary:
      'Integrated NGO foundation portal and healthcare management system empowering community care, donor transparency, and patient outreach.',
    fullDescription:
      'Built for CareGanga Foundation, this platform unifies NGO outreach, community healthcare coordination, and campaign management. Scheduled for full delivery at the end of December.',
    features: [
      'Foundation outreach portal highlighting healthcare & social programs',
      'Patient care coordination and healthcare camp management workflows',
      'Donor engagement and transparent impact reporting',
      'Scheduled for full production delivery at the end of December',
    ],
    techStack: ['Web Platform', 'Healthcare Workflows', 'Cloud Database', 'Tailwind CSS'],
    liveUrl: 'https://careganga.com/',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/careganga-web.png',
        alt: 'CareGanga Foundation and Healthcare System',
        caption: 'CareGanga Foundation (careganga.com)',
      },
    ],
  },
  {
    id: 'beaha-erp',
    title: 'BEAHA ERP — Bhadani Electronics & Appliances',
    status: 'In Progress',
    deliveryNote: 'Delivering End of January',
    category: 'Enterprise ERP',
    isMobileApp: false,
    shortSummary:
      'Custom enterprise resource planning system for Bhadani Electronics & Home Appliances covering inventory, multi-branch sales, and billing.',
    fullDescription:
      'BEAHA ERP is a tailored retail and distribution management system engineered for Bhadani Electronics & Home Appliances. It streamlines SKU-level serial tracking, invoicing, and branch operations, with delivery scheduled for the end of January.',
    features: [
      'Electronics & home appliance inventory with serial/warranty tracking',
      'Role-based ERP login for store managers, billing, and administration',
      'GST invoicing, supplier purchase orders, and stock transfers',
      'Scheduled for full production delivery at the end of January',
    ],
    techStack: ['ERP Architecture', 'Node.js', 'PostgreSQL', 'Role-Based Auth'],
    liveUrl: 'https://beaha-erp-backend.onrender.com/login',
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/beaha-web.png',
        alt: 'BEAHA ERP Login and System Portal',
        caption: 'BEAHA ERP Portal (Delivering End of January)',
      },
    ],
  },
  {
    id: 'rivv8-music',
    title: 'Rivv8 — Music Streaming App',
    status: 'In Progress',
    deliveryNote: 'APK in Testing • Dec 2026',
    category: 'Mobile App (Android)',
    isMobileApp: true,
    shortSummary:
      'Next-generation mobile music streaming application featuring curated mixes, offline caching, and high-efficiency audio playback. APK currently in testing.',
    fullDescription:
      'Rivv8 is a mobile-first music streaming platform engineered for smooth audio playback, curated discovery, and offline library management. Currently in APK testing ahead of its end-of-December 2026 release.',
    features: [
      'Low-latency adaptive audio streaming and background playback',
      'Curated discovery playlists, artist channels, and offline downloads',
      'Android APK currently undergoing internal QA & performance testing',
      'Targeted for public release at the end of December 2026',
    ],
    techStack: ['Android', 'Audio Streaming', 'Offline Cache', 'Cloud Media CDN'],
    liveUrl: null,
    playStoreUrl: null,
    screenshots: [
      {
        src: 'assets/projects/rivv8-artist-studio.jpg',
        alt: 'Rivv8 Artist Studio — Your Music. Global Stage.',
        caption: 'Rivv8 Artist Studio (APK in Testing • Dec 2026)',
      },
      {
        src: 'assets/projects/rivv8-admin-dashboard.jpg',
        alt: 'Rivv8 Control Dashboard — Admin Portal',
        caption: 'Rivv8 Enterprise Control Dashboard',
      },
      {
        src: 'assets/projects/rivv8-fan-app.jpg',
        alt: 'Rivv8 Fan App Mobile Login',
        caption: 'Rivv8 Fan App (Android APK in Testing)',
      },
    ],
  },
];

/* ============================================================================
 * DOM References & State
 * ========================================================================== */
const projectsGrid = document.getElementById('projects-grid');
const filterButtons = Array.from(document.querySelectorAll('.filter-tab'));
const heroViewAppsBtn = document.getElementById('hero-view-apps-btn');
const footerFilterBtns = Array.from(document.querySelectorAll('[data-footer-filter]'));

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

const modal = document.getElementById('project-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-title');
const modalBadges = document.getElementById('modal-badges');
const modalMainImage = document.getElementById('modal-main-image');
const modalImageCaption = document.getElementById('modal-image-caption');
const modalImageCounter = document.getElementById('modal-image-counter');
const modalThumbnails = document.getElementById('modal-thumbnails');
const modalDescription = document.getElementById('modal-description');
const modalFeatures = document.getElementById('modal-features');
const modalTechStack = document.getElementById('modal-tech-stack');
const modalLinks = document.getElementById('modal-links');
const galleryPrevBtn = document.getElementById('gallery-prev-btn');
const galleryNextBtn = document.getElementById('gallery-next-btn');

let activeFilter = 'all';
let activeProject = null;
let activeSlideIndex = 0;

/* ============================================================================
 * Helper Templates
 * ========================================================================== */
function getStatusBadgeMarkup(status, deliveryNote) {
  if (status === 'Delivered') {
    return `<span class="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#059669] dark:bg-emerald-950/70 dark:text-emerald-300">
      <span class="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-emerald-400" aria-hidden="true"></span>
      Delivered
    </span>`;
  }
  const label = deliveryNote ? `In Progress &bull; ${deliveryNote}` : 'In Progress';
  return `<span class="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#D97706] dark:bg-amber-950/70 dark:text-amber-300">
    <span class="h-1.5 w-1.5 rounded-full bg-[#D97706] dark:bg-amber-400" aria-hidden="true"></span>
    ${label}
  </span>`;
}

function getCategoryBadgeMarkup(category) {
  return `<span class="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
    ${category}
  </span>`;
}

const externalLinkIcon = `<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
</svg>`;

const playStoreIcon = `<svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
</svg>`;

/* ============================================================================
 * Portfolio Grid Rendering & Filtering
 * ========================================================================== */
function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  if (filter === 'Delivered' || filter === 'In Progress') {
    return project.status === filter;
  }
  if (filter === 'Mobile Apps (Play Store)') {
    return Boolean(project.isMobileApp || project.playStoreUrl);
  }
  return true;
}

function renderProjects(filter = 'all') {
  const filtered = projectsData.filter((p) => matchesFilter(p, filter));

  if (filtered.length === 0) {
    projectsGrid.innerHTML = `
      <div class="col-span-full rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
        <p class="text-sm font-medium text-[#475569] dark:text-slate-300">No projects match this filter yet.</p>
      </div>
    `;
    return;
  }

  projectsGrid.innerHTML = filtered
    .map((project) => {
      const cover = project.screenshots[0];
      const liveBtn = project.liveUrl
        ? `<a
            href="${project.liveUrl}"
            target="_blank"
            rel="noopener noreferrer"
            data-stop-card-open
            class="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
          >
            Live Website
            ${externalLinkIcon}
          </a>`
        : '';

      const playBtn = project.playStoreUrl
        ? `<a
            href="${project.playStoreUrl}"
            target="_blank"
            rel="noopener noreferrer"
            data-stop-card-open
            class="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            ${playStoreIcon}
            Get it on Google Play
          </a>`
        : '';

      return `
        <article
          class="enterprise-card group flex flex-col overflow-hidden rounded-2xl cursor-pointer"
          data-project-id="${project.id}"
        >
          <!-- 16:10 High-Resolution Screenshot Frame -->
          <div class="p-4 pb-0 sm:p-5 sm:pb-0">
            <div class="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] dark:border-slate-800 dark:bg-slate-900">
              <img
                src="${cover.src}"
                alt="${cover.alt}"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <!-- Card Body -->
          <div class="flex flex-1 flex-col p-5 sm:p-6">
            <!-- Status & Category Badges -->
            <div class="flex flex-wrap items-center justify-between gap-2">
              ${getStatusBadgeMarkup(project.status, project.deliveryNote)}
              ${getCategoryBadgeMarkup(project.category)}
            </div>

            <!-- Title & Concise Summary -->
            <h3 class="heading-tight mt-4 font-display text-xl font-bold text-[#0F172A] transition-colors group-hover:text-[#1E3A8A] dark:text-white dark:group-hover:text-blue-400">
              ${project.title}
            </h3>
            <p class="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
              ${project.shortSummary}
            </p>

            <!-- Action Links Row -->
            <div class="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
              ${liveBtn}
              ${playBtn}
              <button
                type="button"
                data-open-modal="${project.id}"
                class="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#EFF6FF] px-3.5 py-2.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:bg-[#1E3A8A] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300 dark:hover:bg-[#2563EB] dark:hover:text-white sm:ml-auto sm:w-auto sm:py-2"
              >
                View Details &amp; Screens
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function setActiveFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((btn) => {
    const isSelected = btn.dataset.filter === filter;
    btn.setAttribute('aria-pressed', String(isSelected));
    if (isSelected) {
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  });
  renderProjects(filter);
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveFilter(btn.dataset.filter);
  });
});

// Hero "View Live Apps" button -> scroll to portfolio and filter to Play Store apps
if (heroViewAppsBtn) {
  heroViewAppsBtn.addEventListener('click', () => {
    setActiveFilter('Mobile Apps (Play Store)');
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });
}

// Footer quick filter links -> scroll to portfolio and apply filter
footerFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveFilter(btn.dataset.footerFilter);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ============================================================================
 * Mobile Navigation Drawer
 * ========================================================================== */
if (mobileMenuBtn && mobileNavDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNavDrawer.hasAttribute('hidden');
    if (isHidden) {
      mobileNavDrawer.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileNavDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileNavDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ============================================================================
 * Interactive Project Case Study Modal (<dialog>)
 * ========================================================================== */
function renderModalSlide(index) {
  if (!activeProject || !activeProject.screenshots.length) return;
  const total = activeProject.screenshots.length;
  activeSlideIndex = ((index % total) + total) % total;

  const shot = activeProject.screenshots[activeSlideIndex];
  modalMainImage.src = shot.src;
  modalMainImage.alt = shot.alt;
  modalImageCaption.textContent = shot.caption || activeProject.title;
  modalImageCounter.textContent = `${activeSlideIndex + 1} / ${total}`;

  // Update thumbnail active states
  const thumbs = modalThumbnails.querySelectorAll('button');
  thumbs.forEach((thumb, idx) => {
    thumb.setAttribute('aria-current', idx === activeSlideIndex ? 'true' : 'false');
  });

  // Hide prev/next arrows if only 1 screenshot exists
  const showArrows = total > 1;
  galleryPrevBtn.style.display = showArrows ? '' : 'none';
  galleryNextBtn.style.display = showArrows ? '' : 'none';
}

function openProjectModal(projectId) {
  const project = projectsData.find((p) => p.id === projectId);
  if (!project || !modal) return;

  activeProject = project;
  activeSlideIndex = 0;

  modalTitle.textContent = project.title;
  modalBadges.innerHTML = `${getStatusBadgeMarkup(project.status, project.deliveryNote)} ${getCategoryBadgeMarkup(project.category)}`;
  modalDescription.textContent = project.fullDescription;

  // Key Features
  modalFeatures.innerHTML = project.features
    .map(
      (feat) => `<li class="flex items-start gap-2.5">
        <svg class="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span>${feat}</span>
      </li>`
    )
    .join('');

  // Tech Stack Pills
  modalTechStack.innerHTML = project.techStack
    .map(
      (tech) => `<span class="inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
        ${tech}
      </span>`
    )
    .join('');

  // Action Links
  const linksHtml = [];
  if (project.liveUrl) {
    linksHtml.push(`
      <a
        href="${project.liveUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-blue-500"
      >
        Visit Live Website
        ${externalLinkIcon}
      </a>
    `);
  }
  if (project.playStoreUrl) {
    linksHtml.push(`
      <a
        href="${project.playStoreUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
      >
        ${playStoreIcon}
        Get it on Google Play
      </a>
    `);
  }
  if (linksHtml.length === 0) {
    linksHtml.push(`<p class="text-xs text-[#94A3B8]">Private enterprise deployment — contact us for a live walkthrough.</p>`);
  }
  modalLinks.innerHTML = linksHtml.join('');

  // Thumbnails
  modalThumbnails.innerHTML = project.screenshots
    .map(
      (shot, idx) => `
      <button
        type="button"
        data-slide-index="${idx}"
        aria-label="View screenshot ${idx + 1}: ${shot.caption || ''}"
        aria-current="${idx === 0 ? 'true' : 'false'}"
        class="gallery-thumb aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9] transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
      >
        <img src="${shot.src}" alt="" class="h-full w-full object-cover" />
      </button>
    `
    )
    .join('');

  renderModalSlide(0);

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  }
}

// Delegated card click handler
projectsGrid.addEventListener('click', (event) => {
  if (event.target.closest('[data-stop-card-open]')) {
    return;
  }
  const modalBtn = event.target.closest('[data-open-modal]');
  if (modalBtn) {
    openProjectModal(modalBtn.dataset.openModal);
    return;
  }
  const card = event.target.closest('[data-project-id]');
  if (card) {
    openProjectModal(card.dataset.projectId);
  }
});

// Gallery Controls
galleryPrevBtn.addEventListener('click', () => renderModalSlide(activeSlideIndex - 1));
galleryNextBtn.addEventListener('click', () => renderModalSlide(activeSlideIndex + 1));

modalThumbnails.addEventListener('click', (event) => {
  const thumb = event.target.closest('[data-slide-index]');
  if (thumb) {
    renderModalSlide(Number(thumb.dataset.slideIndex));
  }
});

// Keyboard navigation for gallery when modal is open
modal.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    renderModalSlide(activeSlideIndex - 1);
  } else if (event.key === 'ArrowRight') {
    renderModalSlide(activeSlideIndex + 1);
  }
});

// Close button
modalCloseBtn.addEventListener('click', () => {
  modal.close();
});

// Reset returnValue on close
modal.addEventListener('close', () => {
  modal.returnValue = '';
});

// Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g., Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutsideDialog = (event, dialogEl) => {
    const rect = dialogEl.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  modal.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutsideDialog(event, modal);
  });
  modal.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutsideDialog(event, modal)) {
      modal.close();
    }
    pressedOutside = false;
  });
}

/* ============================================================================
 * Light / Dark Theme Toggle
 * ========================================================================== */
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeIconSun = document.getElementById('theme-icon-sun');
const themeIconMoon = document.getElementById('theme-icon-moon');

function syncThemeUI(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (themeIconSun && themeIconMoon) {
    themeIconSun.classList.toggle('hidden', !isDark);
    themeIconMoon.classList.toggle('hidden', isDark);
  }
}

syncThemeUI(document.documentElement.classList.contains('dark'));

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    syncThemeUI(nextDark);
    try {
      localStorage.setItem('jasiq-theme', nextDark ? 'dark' : 'light');
    } catch (e) {}
  });
}

if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try {
      if (!localStorage.getItem('jasiq-theme')) {
        syncThemeUI(e.matches);
      }
    } catch (err) {}
  });
}

/* ============================================================================
 * Initial Render
 * ========================================================================== */
renderProjects('all');

