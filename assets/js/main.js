/* ==========================================================================
   FAKIAH. Purple Portfolio — Interactive Logic
   ========================================================================== */

const PROJECTS = {
  'the-rise': {
    title: 'THE RISE BY ADDAR',
    category: 'Web App',
    image: 'assets/images/projects/the-rise-homepage.png',
    desc: 'Luxury homestay booking platform built for ADDAR Global with dynamic date selection, guest capacity management, admin booking reports, and local Malaysian payment gateway integrations (ToyyibPay & Billplz).',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'ToyyibPay API', 'Billplz API'],
    repo: 'https://github.com/fakiah03'
  },
  'addar-crm': {
    title: 'CRM Analytics & Attribution System',
    category: 'Data & CRM',
    image: 'assets/images/projects/addar_crm_dashboard.png',
    desc: 'Proprietary in-house CRM & data engineering pipeline migrating legacy Excel customer records into MySQL via Python ETL scripts, synced with DigitalOcean cloud infrastructure and WhatsApp broadcast analytics.',
    tags: ['Python ETL', 'MySQL', 'DigitalOcean', 'SleekFlow', 'Analytics'],
    repo: 'https://github.com/fakiah03'
  },
  'paylens-ai': {
    title: 'PayLens AI — Payroll Analytics',
    category: 'AI Web App',
    image: 'assets/images/projects/paylens_ai.png',
    desc: 'Intelligent payroll analytics dashboard featuring automated anomaly detection, expense forecasting, and an AI assistant to help finance teams spot irregularities in seconds.',
    tags: ['JavaScript', 'AI Integration', 'Data Visualization', 'Responsive UI'],
    repo: 'https://github.com/fakiah03'
  },
  'phishguard-ai': {
    title: 'PhishGuard AI — Phishing Detection',
    category: 'Security AI',
    image: 'assets/images/projects/phishguard_ai.png',
    desc: 'AI-assisted cybersecurity web application that scans suspicious URLs in real time, evaluates risk heuristics, and provides clear threat verdicts to protect everyday users.',
    tags: ['Python', 'JavaScript', 'AI / ML', 'Cybersecurity'],
    repo: 'https://github.com/fakiah03'
  },
  'dreambound': {
    title: 'DreamBound Bookstore System',
    category: 'E-Commerce',
    image: 'assets/images/projects/dreambound.png',
    desc: 'Full-stack e-commerce bookstore platform with catalog management, shopping cart, order checkout workflow, and real-time sales analytics.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    repo: 'https://github.com/fakiah03/DreamBoundBookStrore_System.git'
  },
  'masmed-parcel': {
    title: 'MASMED Parcel Hub Management',
    category: 'Campus System',
    image: 'assets/images/projects/masmedparcel.png',
    desc: 'Campus parcel hub web application streamlining parcel registration, live status checks for students, and eliminating manual paper logs.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    repo: 'https://github.com/fakiah03/masmed_parcel_hub.git'
  },
  'makanbijak': {
    title: 'MakanBijak — Meal & Budget Planner',
    category: 'Web App',
    image: 'assets/images/projects/makanbijak_home.png',
    desc: 'Smart Malaysian meal planner and grocery budget tracker helping students and families plan affordable weekly meals without waste.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'UI/UX Design'],
    repo: 'https://github.com/fakiah03'
  },
  'flashcard': {
    title: 'English Flashcard Website',
    category: 'Education',
    image: 'assets/images/projects/flashcard.png',
    desc: 'Interactive English vocabulary web app with smart duplicate detection, quiz mode, and spaced repetition learning logic.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Spaced Repetition'],
    repo: 'https://github.com/fakiah03/english-flashcard.git'
  },
  'taskmaster': {
    title: 'TaskMaster — AI To-Do App',
    category: 'Productivity',
    image: 'assets/images/projects/todo_app.png',
    desc: 'Modern task management web app with user authentication (Auth), full CRUD operations, status & priority filters, instant search, and Dark Mode support.',
    tags: ['Vanilla JS', 'AI-Assisted Dev', 'HTML5', 'CSS3', 'Fetch API'],
    repo: 'https://github.com/fakiah03/todo-app.git'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Nav Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Active Nav Link Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  // 3. Toggle View All Projects
  const toggleBtn = document.getElementById('toggle-projects-btn');
  const extraProjects = document.querySelectorAll('.extra-project');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      toggleBtn.setAttribute('aria-expanded', String(nextState));
      toggleBtn.querySelector('.btn-label').textContent = nextState ? 'Show Featured Only' : 'View All Projects';

      extraProjects.forEach((card) => {
        card.classList.toggle('is-hidden', !nextState);
      });
    });
  }

  // 4. Project Detail Native <dialog>
  const projectDialog = document.getElementById('project-dialog');
  const dialogImg = document.getElementById('dialog-img');
  const dialogCategory = document.getElementById('dialog-category');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDesc = document.getElementById('dialog-desc');
  const dialogTags = document.getElementById('dialog-tags');
  const dialogRepo = document.getElementById('dialog-repo');

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const id = card.dataset.projectId;
      const data = PROJECTS[id];
      if (!data || !projectDialog) return;

      dialogImg.src = data.image;
      dialogImg.alt = data.title;
      dialogCategory.textContent = data.category;
      dialogTitle.textContent = data.title;
      dialogDesc.textContent = data.desc;
      dialogRepo.href = data.repo;

      dialogTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'dialog-tag';
        span.textContent = tag;
        dialogTags.appendChild(span);
      });

      projectDialog.showModal();
    });
  });

  ['close-project-dialog', 'close-project-dialog-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn && projectDialog) {
      btn.addEventListener('click', () => projectDialog.close());
    }
  });

  // Backdrop click fallback for browsers without closedby="any"
  [projectDialog, document.getElementById('about-dialog')].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // 5. About Me Native <dialog>
  const aboutDialog = document.getElementById('about-dialog');
  const openAboutBtn = document.getElementById('open-about-modal');
  const closeAboutBtn = document.getElementById('close-about-dialog');

  if (openAboutBtn && aboutDialog) {
    openAboutBtn.addEventListener('click', () => aboutDialog.showModal());
  }
  if (closeAboutBtn && aboutDialog) {
    closeAboutBtn.addEventListener('click', () => aboutDialog.close());
  }

  // 6. One-Click Email Copy
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = 'Email copied to clipboard! ✨';
      } catch {
        window.location.href = `mailto:${email}`;
      }
      setTimeout(() => {
        copyFeedback.textContent = '';
      }, 2800);
    });
  }

  // 7. Scroll-Driven Animation Fallback (Modern Web Guidance)
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const revealEls = document.querySelectorAll('.reveal-card');
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-fallback-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => {
      el.classList.add('reveal-fallback-hidden');
      revealObserver.observe(el);
    });
  }
});
