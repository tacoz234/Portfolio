# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
A mix of two audiences, weighted equally:
- **Recruiters and hiring managers** (gov-contracting, defense-tech, DevOps / AI engineering). They skim for current role, skills, experience, education, and a résumé download, often in under a minute.
- **Engineers and peers** looking at Cole's side projects (Carryover, Blackout, Isopod, Venn-Daily, and others). They want to see what was built, with what, and try a live demo or open the repo.

## Product Purpose
Personal portfolio for Cole Determan, AI / DevOps Engineer at MITRE and M.Eng. CS (AI focus) student at Virginia Tech. Success: a visitor learns who Cole is and what he does within seconds, can grab the résumé, and can explore real shipped projects with demos and source links.

## Positioning
A working engineer who ships real, usable software on the side (cross-platform native apps, infrastructure tooling, a puzzle game, a small business site) alongside a gov-contracting DevOps/AI career and a self-run tech-support business.

## Operating Context
Single static page on GitHub Pages (custom domain via CNAME). Plain HTML/CSS/JS, no build step. Visited on desktop and phones; links shared from résumé, LinkedIn, and GitHub.

## Capabilities and Constraints
- Must keep: light/dark theme toggle; project detail modal with embedded live demos (iframes / YouTube) plus GitHub and live links.
- Content lives in `index.html` (experience, education, projects grid) and `script.js` (`projectDetails`, `toolInfo`).
- No framework or build tooling; keep it hostable as static files.
- The lime accent (#A6FF00) and the public phone number are not binding (owner did not require keeping them).

## Evidence on Hand
- Résumé PDF: `assets/ColeDetermanResume.pdf`
- Project screenshots in `assets/` (carryover.png, venndaily.png, blackout.svg, isopod.png, xact-training.png, superman.png, noxcuses.png, brave_icon_changer.png, determantechhelp.png, terminal-spreadsheet-demo.png) and demo videos (YouTube embeds, `assets/*.mp4`).
- Facts on page: 3.55 GPA, Cum Laude JMU; internships at KBR, ManTech, Noblis; Determan Tech Help 100+ clients. No testimonials or metrics beyond these; do not invent any.

## Product Principles
1. Who he is and what he does is legible in the first screen.
2. Real work leads: projects are shown, named, and reachable without hover.
3. Résumé facts are scannable, not decorative.
4. Works fully on touch, keyboard, and without motion.
