const { createApp } = Vue;

createApp({
  data() {
    return {
      // Theme, Language & Nav
      isDark: true,
      lang: 'en',
      isCvModalOpen: false,
      activeNav: 'home',
      isMobileMenuOpen: false,
      navItems: [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'works', label: 'Works' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'organizations', label: 'Organizations', hideMobile: true },
        { id: 'education', label: 'Education' },
        { id: 'contact', label: 'Contact' }
      ],

      // Intro Loader
      showLoader: true,
      loaderHiding: false,
      loaderProgress: 0,
      loaderTimer: null,

      // Photos
      heroPhotoUrl: '',
      lanyardPhotoUrl: '',

      // Lanyard Physics
      isLanyardFlipped: false,
      lanyard: {
        dragging: false,
        hasDragged: false,
        startX: 0,
        startY: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0
      },

      // Stats
      statGpa: '0.00',
      statAreas: 0,
      statWorks: 0,
      statsAnimated: false,

      // Portfolio Data (from data.js)
      toolLogos: PORTFOLIO_DATA_I18N.toolLogos,

      // Interactive States
      activeFolder: null,
      projectView: 'carousel',
      activeProjectIdx: 0,
      expandedEdu: 0,

      // Contact & Modals
      contactEmail: 'marshelinda03@gmail.com',
      isInquiryOpen: false,
      scopeOptions: [
        'UX / UI Design',
        'Project Coordination',
        'Creative & Digital Content',
        'Web Portfolio / Redesign',
        'Internship / Role'
      ],
      inquiry: {
        name: '',
        email: '',
        company: '',
        timeline: '1-2 Months',
        scopes: ['UX / UI Design'],
        message: ''
      },
      detailModal: { open: false, badge: '', title: '', html: '' },
      toast: { visible: false, message: '', timer: null }
    };
  },

  computed: {
    briefReadiness() {
      let score = 0;
      if (this.inquiry.name.trim().length > 1) score += 30;
      if (this.inquiry.email.includes('@')) score += 30;
      if (this.inquiry.scopes.length > 0) score += 15;
      if (this.inquiry.message.trim().length > 10) score += 25;
      return score;
    },
    currentData() {
      return PORTFOLIO_DATA_I18N[this.lang] || PORTFOLIO_DATA_I18N.en;
    },
    works() { return this.currentData.works || []; },
    skillFolders() { return this.currentData.skillFolders || []; },
    skills() { return this.currentData.skills || {}; },
    projects() { return this.currentData.projects || []; },
    organizations() { return this.currentData.organizations || []; },
    educations() { return this.currentData.educations || []; }
  },

  mounted() {
    this.initTheme();
    this.startLoader();
    this.initObservers();
    this.initLanyardLoop();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.onKeydown);
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKeydown);
    if (this.loaderTimer) clearInterval(this.loaderTimer);
  },

  methods: {
    // Theme
    initTheme() {
      let saved = 'dark';
      try {
        saved = localStorage.getItem('mr-portfolio-theme') || 'dark';
      } catch (_) {}
      this.isDark = saved === 'dark';
      document.documentElement.classList.toggle('dark', this.isDark);
    },

    toggleTheme() {
      this.isDark = !this.isDark;
      document.documentElement.classList.toggle('dark', this.isDark);
      try {
        localStorage.setItem('mr-portfolio-theme', this.isDark ? 'dark' : 'light');
      } catch (_) {}
      this.showToast(
        this.isDark
          ? (this.lang === 'id' ? 'Beralih ke Mode Gelap' : 'Switched to Dark Mode')
          : (this.lang === 'id' ? 'Beralih ke Mode Terang' : 'Switched to Light Mode')
      );
    },

    // Language (EN / ID)
    toggleLang() {
      this.lang = this.lang === 'en' ? 'id' : 'en';
      document.documentElement.lang = this.lang;
      this.showToast(this.lang === 'id' ? 'Bahasa diubah ke Indonesia' : 'Language switched to English');
    },

    // CV Modal
    openCvModal() {
      this.isCvModalOpen = true;
      document.body.style.overflow = 'hidden';
    },

    closeCvModal() {
      this.isCvModalOpen = false;
      document.body.style.overflow = '';
    },

    // Loader
    startLoader() {
      this.loaderTimer = setInterval(() => {
        const step = this.loaderProgress < 70 ? 6 : 4;
        this.loaderProgress = Math.min(100, this.loaderProgress + step);
        if (this.loaderProgress >= 100) this.hideLoader();
      }, 42);
    },

    hideLoader() {
      if (this.loaderHiding) return;
      clearInterval(this.loaderTimer);
      this.loaderProgress = 100;
      setTimeout(() => {
        this.loaderHiding = true;
        setTimeout(() => {
          this.showLoader = false;
        }, 850);
      }, 250);
    },

    // Scroll & Reveal
    onScroll() {
      const scrollPos = window.scrollY + 180;
      for (const item of this.navItems) {
        const el = document.getElementById(item.id);
        if (el && scrollPos >= el.offsetTop) this.activeNav = item.id;
      }
    },

    initObservers() {
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      document.querySelectorAll('.reveal-up').forEach((el) => revealObs.observe(el));

      if (this.$refs.statsTrigger) {
        const statsObs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.statsAnimated) {
              this.statsAnimated = true;
              this.animateCounter('statGpa', 3.95, 1000, true);
              this.animateCounter('statAreas', 3, 750, false);
              this.animateCounter('statWorks', 5, 850, false);
            }
          });
        }, { threshold: 0.35 });
        statsObs.observe(this.$refs.statsTrigger);
      }
    },

    animateCounter(field, target, duration, isDecimal) {
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        this[field] = isDecimal ? (target * eased).toFixed(2) : Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },

    // Photo Uploads
    onHeroPhotoChange(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        this.heroPhotoUrl = evt.target.result;
        this.showToast('Hero portrait updated!');
      };
      reader.readAsDataURL(file);
    },

    onLanyardPhotoChange(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        this.lanyardPhotoUrl = evt.target.result;
        this.showToast('Committee lanyard photo updated!');
      };
      reader.readAsDataURL(file);
    },

    // Lanyard Spring Physics
    initLanyardLoop() {
      const tick = () => {
        const l = this.lanyard;
        if (!l.dragging) {
          l.vx = (l.vx - l.x * 0.085) * 0.84;
          l.vy = (l.vy - l.y * 0.085) * 0.84;
          l.x += l.vx;
          l.y += l.vy;
        }
        const el = this.$refs.lanyardPendulum;
        if (el) {
          const rz = Math.max(-24, Math.min(24, l.x * 0.14));
          const rx = Math.max(-16, Math.min(16, -l.y * 0.1));
          el.style.transform = `translate3d(${l.x}px, ${l.y}px, 0) rotateZ(${rz}deg) rotateX(${rx}deg)`;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },

    onLanyardDown(e) {
      if (e.target.closest('label') || e.target.closest('input')) return;
      this.lanyard.dragging = true;
      this.lanyard.hasDragged = false;
      this.lanyard.startX = e.clientX - this.lanyard.x;
      this.lanyard.startY = e.clientY - this.lanyard.y;
      e.currentTarget.setPointerCapture(e.pointerId);
    },

    onLanyardMove(e) {
      if (!this.lanyard.dragging) return;
      const nx = e.clientX - this.lanyard.startX;
      const ny = e.clientY - this.lanyard.startY;
      if (Math.hypot(nx - this.lanyard.x, ny - this.lanyard.y) > 4) {
        this.lanyard.hasDragged = true;
      }
      this.lanyard.x = Math.max(-120, Math.min(120, nx));
      this.lanyard.y = Math.max(-60, Math.min(85, ny));
    },

    onLanyardUp(e) {
      if (!this.lanyard.dragging) return;
      this.lanyard.dragging = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch (_) {}
      if (!this.lanyard.hasDragged) {
        this.isLanyardFlipped = !this.isLanyardFlipped;
      }
    },

    // Skills Folder
    toggleSkillFolder(key) {
      this.activeFolder = this.activeFolder === key ? null : key;
    },

    // Works SVG Helper
    getPillarSvg(pillar, strokeColor) {
      if (pillar === 'Project Coordination' || pillar === 'Koordinasi Proyek') {
        return `<svg class="w-16 h-16" viewBox="0 0 100 100" fill="none" stroke="${strokeColor}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="22" width="26" height="56" rx="5"/><rect x="56" y="22" width="26" height="36" rx="5"/><path d="M25 36h12M25 48h12M63 36h12"/><circle cx="69" cy="72" r="9"/></svg>`;
      }
      return `<svg class="w-16 h-16" viewBox="0 0 100 100" fill="none" stroke="${strokeColor}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 24h40l14 14v38a6 6 0 01-6 6H24a6 6 0 01-6-6V30a6 6 0 016-6z"/><path d="M32 46h32M32 58h24M32 70h16"/><circle cx="72" cy="70" r="10" fill="${strokeColor}" fill-opacity="0.18"/></svg>`;
    },

    // Projects Coverflow
    getCoverflowStyle(idx) {
      const total = this.projects.length;
      let diff = idx - this.activeProjectIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      const absDiff = Math.abs(diff);
      const isCenter = diff === 0;
      const tx = diff * 210;
      const tz = isCenter ? 0 : -140 * absDiff;
      const ry = diff * -18;
      const scale = isCenter ? 1 : Math.max(0.72, 1 - absDiff * 0.14);
      const opacity = absDiff > 2 ? 0 : (isCenter ? 1 : 0.72 - (absDiff - 1) * 0.25);

      return {
        zIndex: 20 - absDiff,
        transform: `translate3d(${tx}px, 0px, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
        opacity,
        pointerEvents: absDiff > 2 ? 'none' : 'auto'
      };
    },

    prevProject() {
      this.activeProjectIdx = (this.activeProjectIdx - 1 + this.projects.length) % this.projects.length;
    },

    nextProject() {
      this.activeProjectIdx = (this.activeProjectIdx + 1) % this.projects.length;
    },

    // Modals (Bilingual EN / ID)
    openWorkModal(w) {
      const isId = this.lang === 'id';
      this.detailModal = {
        open: true,
        badge: `${w.pillar} // ${w.role}`,
        title: w.company,
        html: `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-borderLight dark:border-borderDark font-mono text-xs text-mutedLight dark:text-mutedDark">
            <span>${isId ? 'PERIODE' : 'PERIOD'}: ${w.period}</span>
            <span>${isId ? 'PILAR' : 'PILLAR'}: ${w.pillar}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
              <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-accentVermilion mb-2">${isId ? 'Ringkasan' : 'Overview'}</h4>
              <p class="text-sm leading-relaxed">${w.overview}</p>
            </div>
            <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
              <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-accentVermilion mb-2">${isId ? 'Latar Belakang &amp; Konteks' : 'Background &amp; Context'}</h4>
              <p class="text-sm leading-relaxed">${w.background}</p>
            </div>
          </div>
          <div class="space-y-4">
            <div>
              <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-2">${isId ? 'Tanggung Jawab Utama' : 'Key Responsibilities'}</h4>
              <ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed">
                ${w.responsibilities.map((r) => `<li>${r}</li>`).join('')}
              </ul>
            </div>
            <div>
              <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-1">${isId ? 'Hasil &amp; Deliverable' : 'Deliverables &amp; Output'}</h4>
              <p class="text-sm sm:text-base leading-relaxed">${w.output}</p>
            </div>
            <div>
              <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-1.5">${isId ? 'Contoh Karya' : 'Work Samples'}</h4>
              <a href="${w.workSampleUrl || '#'}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-mono text-xs font-bold px-4 py-2 rounded-full bg-accentVermilion/10 text-accentVermilion border border-accentVermilion/30 hover:bg-accentVermilion hover:text-white transition-colors">
                <span>[${w.workSample}]</span>
                <span>↗</span>
              </a>
            </div>
          </div>
          <div class="pt-4 border-t border-borderLight dark:border-borderDark">
            <span class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark block mb-2">${isId ? 'Tools yang Digunakan' : 'Tools Used'}</span>
            <div class="flex flex-wrap gap-2">
              ${w.tools.map((t) => `<span class="font-mono text-xs font-bold px-3 py-1 rounded-full bg-surfaceLight dark:bg-white/10">${t}</span>`).join('')}
            </div>
          </div>`
      };
    },

    openProjectModal(proj) {
      const isId = this.lang === 'id';
      const d = proj.details;
      const projectLinkHtml = proj.link && proj.link.trim() !== ''
        ? `
          <div class="pt-4 border-t border-borderLight dark:border-borderDark flex justify-end">
            <a
              href="${proj.link}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accentVermilion hover:opacity-90 text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
            >
              <span>${proj.linkLabel || (isId ? 'Buka Proyek' : 'Open Project')}</span>
              <span>↗</span>
            </a>
          </div>
        `
        : '';

      this.detailModal = {
        open: true,
        badge: proj.mockupLabel,
        title: proj.title,
        html: `
          <div class="rounded-2xl p-6 ${proj.cardTheme}">
            <span class="font-mono text-[10px] font-bold uppercase tracking-widest opacity-80 block mb-1">${proj.category}</span>
            <h4 class="font-extrabold text-2xl sm:text-3xl mb-2">${proj.title}</h4>
            <p class="text-sm sm:text-base opacity-95 leading-relaxed">${d.overview}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="p-4 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
              <h5 class="font-mono text-[11px] font-bold uppercase tracking-widest text-accentVermilion mb-1.5">01. ${isId ? 'Tantangan' : 'Challenge'}</h5>
              <p class="text-sm leading-relaxed text-mutedLight dark:text-mutedDark">${d.challenge}</p>
            </div>
            <div class="p-4 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
              <h5 class="font-mono text-[11px] font-bold uppercase tracking-widest text-accentVermilion mb-1.5">02. ${isId ? 'Proses' : 'Process'}</h5>
              <p class="text-sm leading-relaxed text-mutedLight dark:text-mutedDark">${d.process}</p>
            </div>
            <div class="p-4 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
              <h5 class="font-mono text-[11px] font-bold uppercase tracking-widest text-accentVermilion mb-1.5">03. ${isId ? 'Solusi' : 'Solution'}</h5>
              <p class="text-sm leading-relaxed text-mutedLight dark:text-mutedDark">${d.solution}</p>
            </div>
          </div>
          <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div><span class="font-mono text-[10px] font-bold uppercase tracking-wider text-mutedLight dark:text-mutedDark block mb-1">${isId ? 'Peran' : 'Role'}</span><p class="font-bold">${d.role}</p></div>
            <div><span class="font-mono text-[10px] font-bold uppercase tracking-wider text-mutedLight dark:text-mutedDark block mb-1">${isId ? 'Tools &amp; Teknologi' : 'Tools &amp; Tech'}</span><p class="font-bold">${proj.tools.join(', ')}</p></div>
            <div><span class="font-mono text-[10px] font-bold uppercase tracking-wider text-mutedLight dark:text-mutedDark block mb-1">${isId ? 'Hasil / Output' : 'Deliverables'}</span><p class="font-bold">${d.deliverables}</p></div>
          </div>
          ${projectLinkHtml}`
      };
    },

    openOrgModal(org) {
      const isId = this.lang === 'id';
      const hasLink = org.link && org.link.trim() !== '';
      const orgLinkHtml = `
        <div class="pt-4 border-t border-borderLight dark:border-borderDark flex justify-end">
          <a
            href="${hasLink ? org.link : '#'}"
            ${hasLink ? 'target="_blank" rel="noopener noreferrer"' : 'onclick="return false;"'}
            class="inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider shadow-lg transition-all ${hasLink ? 'bg-accentVermilion hover:opacity-90 text-white' : 'bg-zinc-200 dark:bg-white/10 text-mutedLight dark:text-mutedDark cursor-not-allowed'}"
          >
            <span>${org.linkLabel}</span>
            <span>${hasLink ? '↗' : (isId ? '(Tautan Segera Hadir)' : '(Link Coming Soon)')}</span>
          </a>
        </div>
      `;

      this.detailModal = {
        open: true,
        badge: `${isId ? 'ORGANISASI' : 'ORGANIZATION'} // ${org.role}`,
        title: org.name,
        html: `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-borderLight dark:border-borderDark font-mono text-xs text-mutedLight dark:text-mutedDark">
            <span>${isId ? 'PERIODE' : 'PERIOD'}: ${org.period}</span>
            <span>${isId ? 'PERAN' : 'ROLE'}: ${org.role}</span>
          </div>
          <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
            <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-accentVermilion mb-2">${isId ? 'Ringkasan' : 'Overview'}</h4>
            <p class="text-sm sm:text-base leading-relaxed">${org.overview}</p>
          </div>
          <div>
            <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-2">${isId ? 'Tanggung Jawab &amp; Kontribusi Utama' : 'Key Responsibilities &amp; Contributions'}</h4>
            <ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed">
              ${org.responsibilities.map((r) => `<li>${r}</li>`).join('')}
            </ul>
          </div>
          ${orgLinkHtml}`
      };
    },

    openEduModal(edu) {
      const isId = this.lang === 'id';
      const extraHtml = edu.extraItems && edu.extraItems.length
        ? `
          <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
            <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-3">${edu.extraTitle}</h4>
            <div class="flex flex-wrap gap-2">
              ${edu.extraItems.map((item) => `<span class="font-mono text-xs font-bold px-3 py-1.5 rounded-full bg-cardLight dark:bg-white/10 border border-borderLight dark:border-borderDark">${item}</span>`).join('')}
            </div>
          </div>
        `
        : '';

      this.detailModal = {
        open: true,
        badge: `${edu.badge} // ${edu.credentialLabel}`,
        title: edu.institution,
        html: `
          <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-borderLight dark:border-borderDark font-mono text-xs text-mutedLight dark:text-mutedDark">
            <span class="font-bold text-accentVermilion">${edu.degree}</span>
            <span>${edu.locationPeriod}</span>
          </div>
          <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
            <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-accentVermilion mb-2">${isId ? 'Ringkasan' : 'Overview'}</h4>
            <p class="text-sm sm:text-base leading-relaxed">${edu.summary}</p>
          </div>
          <div class="p-5 rounded-2xl bg-surfaceLight dark:bg-white/5 border border-borderLight dark:border-borderDark">
            <h4 class="font-mono text-xs font-bold uppercase tracking-widest text-mutedLight dark:text-mutedDark mb-3">${edu.highlightsTitle}</h4>
            <ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed">
              ${edu.highlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>
          </div>
          ${extraHtml}`
      };
    },

    // Inquiry
    toggleScope(scope) {
      const idx = this.inquiry.scopes.indexOf(scope);
      if (idx > -1) this.inquiry.scopes.splice(idx, 1);
      else this.inquiry.scopes.push(scope);
    },

    submitInquiry() {
      this.isInquiryOpen = false;
      this.inquiry = {
        name: '',
        email: '',
        company: '',
        timeline: '1-2 Months',
        scopes: ['UX / UI Design'],
        message: ''
      };
      this.showToast(
        this.lang === 'id'
          ? 'Pesan langsung terkirim ke Marshelinda Rukmana!'
          : 'Direct inquiry sent to Marshelinda Rukmana!'
      );
    },

    // Helpers
    copyEmail() {
      navigator.clipboard?.writeText(this.contactEmail).catch(() => {});
      this.showToast(this.lang === 'id' ? 'Email disalin!' : 'Email copied to clipboard!');
    },

    downloadCv() {
      const eduLines = (this.educations || []).map(
        (edu) => `- ${edu.institution} — ${edu.degree} (${edu.locationPeriod})`
      );
      const orgLines = (this.organizations || []).map(
        (org) => `- ${org.shortName || org.name} — ${org.role} (${org.period})`
      );

      const lines = [
        'MARSHELINDA RUKMANA',
        'UI/UX Design | Project Coordination | Creative & Digital Content',
        'Bogor, IDN | wa.me/6285882930501 | marshelindarukmana@cakrawala.ac.id',
        '==============================================================',
        'EDUCATION',
        ...(eduLines.length ? eduLines : [
          '- Cakrawala University — Bachelor of Information Systems Technology (March 2025 – Present)',
          '  Cumulative GPA: 3.95 / 4.00 | Jakarta, Indonesia',
          '- IPB University Vocational School — Digital Communication and Media (2022 – 2023)'
        ]),
        '',
        'WORK EXPERIENCES',
        ...this.works.map((w) => `- ${w.company} — ${w.role} (${w.period})`),
        '',
        'ORGANIZATIONS & LEADERSHIP',
        ...orgLines,
        '',
        `PROJECTS (${this.projects.length})`,
        ...this.projects.map((p) => `- ${p.title} (${p.category})${p.link ? ` — ${p.link}` : ''}`)
      ].join('\n');

      const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Marshelinda - Curriculum Vitae - 2026.txt';
      a.click();
      URL.revokeObjectURL(url);
      this.showToast(this.lang === 'id' ? 'Ringkasan CV diunduh!' : 'CV summary downloaded!');
    },

    showToast(message) {
      this.toast.message = message;
      this.toast.visible = true;
      if (this.toast.timer) clearTimeout(this.toast.timer);
      this.toast.timer = setTimeout(() => {
        this.toast.visible = false;
      }, 3200);
    },

    onKeydown(e) {
      if (e.key === 'Escape') {
        this.isInquiryOpen = false;
        this.detailModal.open = false;
        this.activeFolder = null;
        this.closeCvModal();
      }
    }
  }
}).mount('#app');