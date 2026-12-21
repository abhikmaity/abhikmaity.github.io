(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const mobileTheme = document.getElementById('mobileTheme');
  const saved = localStorage.getItem('abhik-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = saved || (systemDark ? 'dark' : 'light');
  const applyTheme = () => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#121311' : '#f1f0ec';
    const label = theme === 'dark' ? 'Light theme' : 'Dark theme';
    if (toggle) { toggle.querySelector('.theme-label').textContent = label; toggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '☼' : '◐'; }
    if (mobileTheme) mobileTheme.textContent = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme ◐`;
  };
  const flipTheme = () => { theme = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('abhik-theme', theme); applyTheme(); };
  toggle?.addEventListener('click', flipTheme); mobileTheme?.addEventListener('click', flipTheme); applyTheme();

  document.getElementById('year').textContent = new Date().getFullYear();
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const setMobileMenu = open => {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuToggle.innerHTML = open ? 'Close <span>×</span>' : 'Menu <span>＋</span>';
    mobileNav.setAttribute('aria-hidden', String(!open));
  };
  menuToggle?.addEventListener('click', () => setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMobileMenu(false)));
  document.addEventListener('click', event => {
    if (mobileNav?.classList.contains('open') && !mobileNav.contains(event.target) && !menuToggle?.contains(event.target)) setMobileMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNav?.classList.contains('open')) {
      setMobileMenu(false);
      menuToggle?.focus();
    }
  });
  setMobileMenu(false);

  // Reveal elements as they enter the viewport; reduced-motion users see content immediately.
  const revealEls = [...document.querySelectorAll('.reveal')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
    document.documentElement.classList.add('js-motion');
    revealEls.forEach((el, index) => { el.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`; observer.observe(el); });
    // Fallback: never leave content hidden if an observer callback is missed.
    const revealVisible = () => revealEls.forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight * 1.12) el.classList.add('visible'); });
    window.addEventListener('load', () => window.setTimeout(revealVisible, 250), { once: true });
    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();
  } else revealEls.forEach(el => el.classList.add('visible'));

  // Active section indicator.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // A small, non-intrusive cursor dot on pointer devices.
  const dot = document.querySelector('.cursor-dot');
  if (dot && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    window.addEventListener('pointermove', e => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }, { passive: true });
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left - r.width/2) * .08, y = (e.clientY - r.top - r.height/2) * .08;
        el.style.transform = `translate(${x}px,${y}px)`;
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    });
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dateLabel = date => {
    const d = new Date(date);
    return Number.isNaN(d.getTime()) ? 'Recently updated' : `UPDATED ${d.toLocaleDateString(undefined,{day:'2-digit',month:'short',year:'numeric'}).toUpperCase()}`;
  };
  const status = document.getElementById('repoStatus');
  const list = document.getElementById('repoList');
  const CACHE_KEY = 'abhik-public-repos-v1';
  const CACHE_MAX_AGE = 1000 * 60 * 60 * 6;
  const renderRepos = repos => {
    const sorted = [...repos].filter(repo => repo.name.toLowerCase() !== 'abhikflow').sort((a,b) => new Date(b.updated_at) - new Date(a.updated_at));
    if (!sorted.length) {
      status.textContent = 'NO PUBLIC REPOSITORIES FOUND';
      list.innerHTML = '<div class="repo-empty">Nothing public here just yet. New work will appear automatically when public repositories are added to GitHub.</div>';
      return;
    }
    status.textContent = `${sorted.length} PUBLIC ${sorted.length === 1 ? 'REPOSITORY' : 'REPOSITORIES'} / SORTED BY RECENT ACTIVITY`;
    list.innerHTML = sorted.map((r,i) => `
      <a class="repo-item" href="${esc(r.html_url)}" target="_blank" rel="noreferrer">
        <span class="repo-number">${String(i+1).padStart(2,'0')}</span>
        <span><span class="repo-name">${esc(r.name)}</span>
        <span class="repo-desc">${esc(r.description || 'A public repository by Abhik Maity.')}${r.fork ? ' · FORK' : ''}</span></span>
        <span class="repo-meta"><span>${esc(r.language || 'CODE')}</span><span>${dateLabel(r.updated_at)}</span><b class="repo-arrow">↗</b></span>
      </a>`).join('');
  };
  async function loadRepos() {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch {}
    if (cached?.data && Date.now() - cached.savedAt < CACHE_MAX_AGE) renderRepos(cached.data);
    try {
      const response = await fetch('https://api.github.com/users/abhikmaity/repos?per_page=100&sort=updated', {
        headers: { 'Accept': 'application/vnd.github+json' }, cache: 'no-store'
      });
      if (!response.ok) {
        const detail = response.status === 403 || response.status === 429 ? 'GitHub rate limit reached' : 'GitHub returned ' + response.status;
        throw new Error(detail);
      }
      const repos = await response.json();
      if (!Array.isArray(repos)) throw new Error('Unexpected GitHub response');
      const publicRepos = repos.filter(repo => repo && !repo.private && !repo.archived);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: publicRepos }));
      renderRepos(publicRepos);
    } catch (error) {
      if (cached?.data) {
        renderRepos(cached.data);
        status.textContent = 'SHOWING SAVED REPOSITORIES · LIVE GITHUB DATA UNAVAILABLE';
      } else {
        status.textContent = 'COULD NOT LOAD GITHUB REPOSITORIES';
        list.innerHTML = '<div class="repo-empty">GitHub could not be reached or has temporarily limited requests. Your portfolio is still available. <a class="text-link" href="https://github.com/abhikmaity?tab=repositories" target="_blank" rel="noreferrer">Browse repositories on GitHub ↗</a></div>';
      }
    }
  }
  loadRepos();

  // Currently Building: create a public repository named "currently-building",
  // add the GitHub topic "currently-building", then add a README with:
  // ## Project name / one-line description / Status: ... . This section finds it by topic.
  async function loadBuilding() {
    const container = document.getElementById('buildingContent');
    try {
      const res = await fetch('https://api.github.com/search/repositories?q=user:abhikmaity+topic:currently-building&sort=updated&per_page=1', {headers:{'Accept':'application/vnd.github+json'}});
      if (!res.ok) throw new Error('Could not read building repository');
      const data = await res.json();
      const repo = data.items?.[0];
      if (!repo) return;
      const readmeRes = await fetch(`https://api.github.com/repos/abhikmaity/${encodeURIComponent(repo.name)}/readme`, {headers:{'Accept':'application/vnd.github+json'}});
      if (!readmeRes.ok) throw new Error('No README');
      const readme = await readmeRes.json();
      const markdown = atob(readme.content.replace(/\n/g,''));
      const lines = markdown.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
      const heading = lines.find(s=>s.startsWith('#'))?.replace(/^#+\s*/,'') || repo.name;
      const description = lines.find(s=>!s.startsWith('#') && !/^status:/i.test(s)) || repo.description || 'A project currently in progress.';
      const statusLine = lines.find(s=>/^status:/i.test(s))?.replace(/^status:\s*/i,'') || 'In progress';
      container.innerHTML = `<div class="building-mark">↗</div><article class="building-project"><p class="eyebrow">${esc(statusLine.toUpperCase())}</p><h3>${esc(heading)}</h3><p>${esc(description)}</p><a class="text-link" href="${esc(repo.html_url)}" target="_blank" rel="noreferrer">View on GitHub <span>↗</span></a></article>`;
    } catch { /* Keep the designed empty state if metadata is absent or API is unavailable. */ }
  }
  loadBuilding();


  // Animate each major section as it enters the viewport.
  const motionSections = document.querySelectorAll('main > section:not(.hero)');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    motionSections.forEach(section => section.classList.add('section-motion'));
    const motionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-inview');
          motionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    motionSections.forEach(section => motionObserver.observe(section));
  }

  // Copy email address when the contact email control is clicked.
  const copyEmail = document.getElementById('copyEmail');
  const copyStatus = document.getElementById('copyStatus');
  copyEmail?.addEventListener('click', async () => {
    const address = 'abhikmaity418@gmail.com';
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(address);
        copied = true;
      } else {
        const helper = document.createElement('textarea');
        helper.value = address;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        helper.remove();
      }
    } catch (_) { copied = false; }
    if (copyStatus) copyStatus.textContent = copied ? 'EMAIL ADDRESS COPIED TO CLIPBOARD' : 'COPY FAILED — abhikmaity418@gmail.com';
    const label = copyEmail.querySelector('.email-action');
    if (label) label.textContent = copied ? 'COPIED ✓' : 'TRY AGAIN';
  });
})();
