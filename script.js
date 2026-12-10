// Reveal animations only hide content once this script is actually running.
document.documentElement.classList.add('js');

document.addEventListener("DOMContentLoaded", function () {
    // ======= Scroll Reveals (runs first; any failure leaves content visible) =======
    try {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const reveals = document.querySelectorAll('.reveal');
        if (reduceMotion || !('IntersectionObserver' in window)) {
            reveals.forEach(el => el.classList.add('active'));
        } else {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
            reveals.forEach(el => revealObserver.observe(el));
        }
    } catch (err) {
        document.documentElement.classList.remove('js');
    }

    const projectDetails = {
        "carryover": {
            title: "Carryover",
            tools: ["Rust", "Swift", "Cross-Platform"],
            description: "Encrypted, cross-platform clipboard sharing for macOS, Windows, Linux, and iPhone. Shares text and images between paired devices over a local network or Tailscale with QR/invite pairing and no cloud account required.",
            image: "assets/carryover.png",
            iframe: "https://tacoz234.github.io/CarryOver/",
            github: "https://github.com/tacoz234/CarryOver",
            live: "https://tacoz234.github.io/CarryOver/"
        },
        "venn-daily": {
            title: "Venn-Daily",
            tools: ["JavaScript", "HTML", "CSS", "SVG"],
            description: "A daily deduction word puzzle played on an interactive 3-circle SVG Venn diagram. Players deduce three hidden circle rules and sort seven words into the seven intersecting fields within three attempts, with drag-and-drop or tap placement and shareable results.",
            image: "assets/venndaily.png",
            iframe: "https://tacoz234.github.io/venndaily/",
            live: "https://tacoz234.github.io/venndaily/"
        },
        "blackout": {
            title: "Blackout",
            tools: ["Swift", "C#", "Python"],
            description: "A lightweight native app for macOS, Windows, and Linux that turns any or all displays pure black (#000000) to protect OLED screens. Lives in the menu bar or system tray with global hotkeys, per-display blackout, zero-polling CPU usage, and SHA-256 verified auto-updates via GitHub Releases.",
            image: "assets/blackout.svg",
            github: "https://github.com/tacoz234/blackout",
            live: "https://github.com/tacoz234/blackout/releases",
            liveLabel: "Releases"
        },
        "isopod": {
            title: "Isopod Minecraft Server",
            tools: ["Docker", "Python", "REST APIs"],
            description: "Developing a Minecraft server management application using Docker for containerization and a Python backend for server control. Features include automated server startup/shutdown, resource monitoring, and a REST API for interaction.",
            image: "assets/isopod.png",
            github: "https://github.com/Isopod-Project/Isopod",
            live: "https://isopod-project.github.io/Isopod-Website/#tech"
        },
        "xact-training": {
            title: "Xact Training iOS App",
            tools: ["SwiftUI", "Firebase"],
            description: "Developing a fitness tracking iOS application using SwiftUI, Core Data, and Firebase. Features include user authentication, workout logging, and progress visualization. Currently in the testing phase with a small user base.",
            image: "assets/xact-training.png",
            iframe: "https://www.youtube.com/embed/TONyGMsGS8w",
            live: "https://youtube.com/shorts/TONyGMsGS8w",
            portrait: true,
            liveLabel: "Watch demo"
        },
        "superman": {
            title: "Superman Video Game",
            tools: ["Unreal Engine", "C++"],
            description: "Developing a Superman-themed video game using Unreal Engine, implementing animation-driven locomotion and special effects with vector math.",
            image: "assets/thumbs/superman.webp",
            iframe: "https://www.youtube.com/embed/sT5gcVLFyUU",
            live: "https://youtu.be/sT5gcVLFyUU",
            liveLabel: "Watch demo"
        },
        "nox-web": {
            title: "NoXcuses Web App",
            tools: ["JavaScript", "Node.js"],
            description: "Developing a full-stack workout tracking web application using HTML, CSS, and JavaScript, hosted on a personal server.",
            iframe: "https://noxcuses.me",
            github: "https://github.com/tacoz234/NoXcuses-WebApp",
            live: "https://noxcuses.me"
        },
        "brave-icon-changer": {
            title: "Brave Icon Changer",
            tools: ["Python", "Tkinter", "Batch"],
            description: "Developing a desktop application to change the icon of the Brave browser on Windows and MacOS. Features include selecting a custom icon, automatically updating the Brave shortcut, and preserving all browser settings and bookmarks.",
            image: "assets/brave_icon_changer.png",
            github: "https://github.com/tacoz234/Custom-Brave-Icons"
        },
        "tech-help": {
            title: "Determan Tech Help Website",
            tools: ["Node.js", "CloudFlare"],
            description: "Developed a website for my tech support company, Determan Tech Help.",
            iframe: "https://determantechhelp.com",
            github: "https://github.com/tacoz234/DetermanTechHelp",
            live: "https://determantechhelp.com"
        },
        "terminal-spreadsheet": {
            title: "Terminal Spreadsheet",
            tools: ["Ruby"],
            description: "Designed and implemented a terminal-based spreadsheet application in Ruby.",
            image: "assets/thumbs/terminal-spreadsheet-demo.webp",
            iframe: "https://www.youtube.com/embed/OAGlMciHDsc",
            live: "https://youtu.be/OAGlMciHDsc",
            liveLabel: "Watch demo"
        }
    };

    const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
    const isVideo = (url) => /youtu/.test(url || "");

    function makeLink(href, label, iconId, className) {
        const a = document.createElement('a');
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = className;
        a.innerHTML = `${icon(iconId)}<span>${label}</span>`;
        return a;
    }

    // ======= Theme Toggle =======
    const root = document.documentElement;
    const themeMeta = document.querySelectorAll('meta[name="theme-color"]');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        themeMeta.forEach(m => m.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#E5E5E2'));
        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        });
    }

    applyTheme(root.getAttribute('data-theme') || 'light');

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
        });
    });

    // ======= Mobile Navigation =======
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');

    function setMenu(open) {
        hamburgerBtn.classList.toggle('active', open);
        hamburgerBtn.setAttribute('aria-expanded', String(open));
        hamburgerBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        mobileMenu.classList.toggle('open', open);
        mobileMenu.inert = !open;
        document.querySelectorAll('main, .nav-pill').forEach(el => { el.inert = open; });
        mobileOverlay.classList.toggle('active', open);
        document.body.classList.toggle('menu-open', open);
    }

    if (hamburgerBtn && mobileMenu && mobileOverlay) {
        hamburgerBtn.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
        mobileOverlay.addEventListener('click', () => setMenu(false));
        mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
        const mobileQuery = window.matchMedia('(max-width: 768px)');
        const onBreakpoint = (e) => { if (!e.matches) setMenu(false); };
        if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', onBreakpoint);
        else if (mobileQuery.addListener) mobileQuery.addListener(onBreakpoint);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                setMenu(false);
                hamburgerBtn.focus();
            }
        });
    }

    // ======= Active nav state =======
    const navLinks = document.querySelectorAll('.nav-pill a[href^="#"], .mobile-nav-link[href^="#"]');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function setActive(id) {
        navLinks.forEach(link => {
            const active = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }

    function updateActive() {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) return setActive(sections[sections.length - 1].id);
        const line = window.innerHeight * 0.45;
        let current = sections[0].id;
        sections.forEach(s => { if (s.getBoundingClientRect().top <= line) current = s.id; });
        setActive(current);
    }

    let ticking = false;
    const scheduleActive = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { updateActive(); ticking = false; });
    };
    window.addEventListener('scroll', scheduleActive, { passive: true });
    window.addEventListener('resize', scheduleActive);
    updateActive();

    // ======= Project dialog =======
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalStack = document.getElementById('modal-stack');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const modalActions = document.getElementById('modal-actions');
    const closeBtn = modal.querySelector('.project-modal-close');

    function openProject(id) {
        const data = projectDetails[id];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalStack.textContent = data.tools.join(" / ");
        modalDescription.textContent = data.description;
        modalImage.replaceChildren();
        modalActions.replaceChildren();
        modalImage.classList.toggle('is-wide-video', isVideo(data.iframe) && !data.portrait);

        if (data.iframe) {
            const iframe = document.createElement('iframe');
            iframe.src = data.iframe;
            iframe.title = `${data.title} demo`;
            iframe.loading = "lazy";
            iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            modalImage.appendChild(iframe);
        } else if (data.image) {
            const img = document.createElement('img');
            img.src = data.image;
            img.alt = `${data.title} screenshot`;
            modalImage.appendChild(img);
        }

        if (data.github) modalActions.appendChild(makeLink(data.github, "GitHub", "github", "btn modal-btn github-btn"));
        if (data.live) {
            const label = data.liveLabel || "Visit site";
            modalActions.appendChild(makeLink(data.live, label, isVideo(data.live) ? "play" : "external", "btn modal-btn live-btn"));
        }

        modal.showModal();
        modal.querySelector('.project-modal-content').scrollTop = 0;
        document.body.classList.add('modal-open');
    }

    modal.addEventListener('close', () => {
        modalImage.replaceChildren();
        modalActions.replaceChildren();
        document.body.classList.remove('modal-open');
    });
    closeBtn.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

    document.querySelectorAll('.project-card').forEach(card => {
        card.querySelector('.project-open').addEventListener('click', () => openProject(card.dataset.project));
    });
});
