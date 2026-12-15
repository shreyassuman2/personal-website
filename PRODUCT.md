# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted about equally:

- Recruiters and hiring managers deciding whether to interview Shreyas for internships or jobs, usually skimming quickly.
- Engineers and peers: other developers, hackathon teammates, and people who arrive from a project's GitHub repository.

## Product Purpose

shreyassuman.com is the personal site and portfolio of Shreyas Suman, a freshman at Santa Clara University studying Computer Science and Engineering. It presents his projects and experience.

Success is a visitor understanding what he has built: reading a project write-up and seeing how he thinks and works.

## Positioning

The projects are explained as engineering write-ups (problem, approach, measured results) with real demos, rather than as a list of titles and tech logos.

## Operating Context

- Visitors arrive from a resume, LinkedIn, GitHub, or a hackathon submission.
- Pages: home (intro, experience, projects), a projects section with one page per project, about, a 404 page, and an unlisted `/links` page.
- The resume is served as a PDF at `/resume.pdf`.

## Capabilities and Constraints

- Current build: Hugo static site, hosted on Cloudflare Pages; pushing to `main` deploys.
- Projects live in `content/projects/<name>/` with front matter for kicker, summary, role, team, stack, repo, demo and cover media.
- Home page experience rows come from front matter in `content/_index.md`, taken from the resume.
- The site currently ships a strict Content Security Policy (`style-src 'self'`, no inline styles), self-hosted fonts and no third-party scripts.
- Confirmed by the owner: nothing about the current design or setup is fixed. Stack, typeface, visual style and wording are all open to change.

## Brand Commitments

- Name: Shreyas Suman. Domain: shreyassuman.com.
- No binding visual or voice commitments; the current IBM Plex Mono, text-first look is incumbent, not required.

## Evidence on Hand

- Four projects with write-ups and demo media: Spectra, Runway, TalosAI, Sleeper (`content/projects/`).
- Two experience entries with measured results: Stadea Tools and Stellar Learning (`content/_index.md`).
- Resume PDF (`static/resume.pdf`), GitHub and LinkedIn profile links (`hugo.toml`).
- No testimonials, press or usage numbers beyond what the write-ups state; do not invent any.

## Product Principles

1. The work leads: project write-ups and demos matter more than anything about the site itself.
2. Serve both readers: a quick skim should land the main points, and a deeper read should reward a technical visitor.
3. Claims stay factual and measured, matching the resume and the project write-ups.
