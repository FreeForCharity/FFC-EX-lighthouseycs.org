# FFC Footer-Only Template

[![CI - Build and Test](https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template/actions/workflows/ci.yml/badge.svg)](https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/FreeForCharity/FFC-IN-Footer_Only_Template/badge)](https://scorecard.dev/viewer/?uri=github.com/FreeForCharity/FFC-IN-Footer_Only_Template)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)

A focused Next.js template that gives nonprofit websites a professional footer, legal policy pages, cookie compliance, analytics tracking, and team display -- all the backend formality a charity site needs.

## Manage this site

The "Manage this site" link in the website footer points here. Anyone on the charity's team who
wants to change the website starts with this section.

### Site owners: the charity's staff and board

You decide what the site says. You do not need to know any code. You describe a change in plain
English to an AI assistant, check the preview, and approve it.

1. **Get access.** Create a free GitHub account with two-factor sign-in turned on, then ask FFC
   to add you to this repository. Then
   [accept the repository invitation](https://ffcadmin.org/site-owner/accept-invitation/).
2. **Set up your AI assistant once.** Follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). It covers the one-time AI assistant and GitHub
   setup. When it asks which repository to use, give it `FreeForCharity/FFC-EX-lighthouseycs.org`.
3. **Take the training.** [Site owner training](https://ffcadmin.org/site-owner/training/) covers making a first edit,
   previewing it and publishing it safely.
4. **Look up common changes.** The [common edits cookbook](https://ffcadmin.org/site-owner/common-edits/) shows how to update
   contact details, add an event, or swap a photo.

The optional FFC helper skills give your assistant FFC's rules and steps:

- Claude: <https://github.com/FreeForCharity/FFC-IN-Claude-Plugins>
- Gemini: <https://github.com/FreeForCharity/FFC-IN-Gemini-Gems/releases/download/latest/free-for-charity-helper.zip>

### Site managers: volunteers who make larger changes

You work in this repository directly, with an AI coding assistant or by hand.

- [Web developer training](https://ffcadmin.org/training/web-developer/)
- [Developer environment setup](https://ffcadmin.org/developer-environment-setup/), with separate guides for each AI coding
  tool
- [All FFC guides](https://ffcadmin.org/guides/)

### Getting help

The help section of [Edit your charity's website](https://ffcadmin.org/site-owner/) explains how to reach FFC,
including by text message. Please don't post personal details in GitHub issues; this repository
is public.

## Why This Template Exists

Many nonprofits already have a website design but lack the legal, compliance, and infrastructure pieces that a professional web presence requires. This template provides exactly those pieces so charities can adopt them without building from scratch:

- **Legal compliance** -- 6 policy pages (privacy, cookies, terms, the charity's one donation policy, vulnerability disclosure, security acknowledgements)
- **Cookie consent** -- GDPR-compliant banner with granular opt-in/opt-out controls
- **Analytics infrastructure** -- Google Tag Manager integration with consent-aware data layer events
- **Professional footer** -- Contact info, social media links, policy links, GuideStar badge, Google Maps, branding
- **Team section** -- Showcase your team with data-driven member cards
- **SEO infrastructure** -- Sitemap, robots.txt, Open Graph, Twitter Cards, structured metadata
- **Static export** -- Deploys to GitHub Pages with zero server costs

## Where This Template Fits in the FFC Journey

This template is for charities that **already have a designed website** and need the validation and formality of the FFC standard added to it. In the gated [FFC charity onboarding journey](https://freeforcharity.org/charity-onboarding-journey/), every site -- whether built from scratch or already designed -- must be validated live on its **free GitHub Pages address** (no custom domain); after validation, FFC registers a new free .org domain -- or transfers the domain the charity already owns -- into Cloudflare and points it at the validated site, which in turn unlocks email setup.

Adopting this footer and compliance layer (footer, 6 policy pages, GDPR cookie consent, GTM analytics, team section, SEO) is what makes an already-designed site pass that FFC validation gate.

- **Already have a designed website?** Start here -- this template layers the FFC standard onto your existing design.
- **No website yet?** Use the sibling [FFC Single Page Template](https://github.com/FreeForCharity/FFC-IN-FFC_Single_Page_Template) instead, where an FFC volunteer builds a complete single-page site from your content.

Both paths converge on the same validation gate that unlocks the domain step.

## Quick Start

```bash
git clone https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template.git
cd FFC-IN-Footer_Only_Template
pnpm install
pnpm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## What's Included

### Components

| Component              | Purpose                                                                       |
| ---------------------- | ----------------------------------------------------------------------------- |
| **Footer**             | Contact info, social media, policy links, GuideStar badge, copyright          |
| **Header**             | Responsive navigation with mobile menu and search                             |
| **Cookie Consent**     | GDPR-compliant banner with Accept All / Decline All / Customize               |
| **Google Tag Manager** | Analytics integration with consent-aware tracking                             |
| **Team Section**       | Data-driven team member display                                               |
| **TeamMemberCard**     | Individual team member card with initials, name, role, optional LinkedIn link |

### Policy Pages (6 Routes)

| Route                              | Content                               |
| ---------------------------------- | ------------------------------------- |
| `/privacy-policy`                  | Privacy Policy                        |
| `/cookie-policy`                   | Cookie Policy                         |
| `/terms-of-service`                | Terms of Service                      |
| `/donation-policy`                 | Donation Policy (the site's only one) |
| `/vulnerability-disclosure-policy` | Vulnerability Disclosure Policy       |
| `/security-acknowledgements`       | Security Acknowledgements             |

### SEO & Infrastructure

- Dynamic sitemap generation (`src/app/sitemap.ts`)
- Robots.txt configuration (`src/app/robots.ts`)
- Global metadata with Open Graph and Twitter Cards (`src/lib/siteMetadata.ts`)
- Static export for GitHub Pages deployment

## Tech Stack

| Layer     | Technology                                                         |
| --------- | ------------------------------------------------------------------ |
| Framework | Next.js 16 with App Router                                         |
| Language  | TypeScript (strict mode)                                           |
| Styling   | Tailwind CSS v4                                                    |
| Export    | Static (`output: 'export'`)                                        |
| Hosting   | GitHub Pages                                                       |
| CI/CD     | GitHub Actions                                                     |
| Testing   | Jest + Testing Library, Playwright (E2E), jest-axe (accessibility) |

## Project Structure

```
src/
  app/
    page.tsx                              # Home page (renders team section)
    layout.tsx                            # Root layout with global metadata
    globals.css                           # Global styles
    home-page/                            # Homepage wrapper
    cookie-policy/page.tsx                # Cookie Policy
    donation-policy/page.tsx              # Donation Policy
    privacy-policy/page.tsx               # Privacy Policy
    security-acknowledgements/page.tsx    # Security Acknowledgements
    terms-of-service/page.tsx             # Terms of Service
    vulnerability-disclosure-policy/      # Vulnerability Disclosure Policy
    sitemap.ts                            # Dynamic sitemap
    robots.ts                             # Robots.txt config
  components/
    footer/                               # Site footer
    header/                               # Site header/navigation
    cookie-consent/                       # Cookie consent banner + preferences modal
    google-tag-manager/                   # GTM integration
    home-page/TheFreeForCharityTeam/      # Team section
    ui/TeamMemberCard.tsx                 # Team member card component
  data/
    team.ts                               # Team member data loader
    team/*.json                           # Individual team member JSON files
  lib/
    assetPath.ts                          # GitHub Pages asset path helper
    fonts.ts                              # Font configuration
    siteMetadata.ts                       # Site-wide metadata (SEO)
public/                                   # Static assets (icons, images, fonts)
```

## How This Helps Charities

Free For Charity (EIN: 46-2471893) provides free websites and domain management for 501(c)(3) nonprofits. This template serves charities that already have a website design but need:

1. **Legal protection** -- Policy pages that cover privacy, cookies, terms of service, donations, and vulnerability disclosure, written for nonprofit organizations
2. **Regulatory compliance** -- A cookie consent system that meets GDPR requirements with granular category controls (necessary, functional, analytics, marketing)
3. **Professional credibility** -- A footer with GuideStar badge, contact information, social media presence, and proper copyright notices
4. **Analytics capability** -- Google Tag Manager integration that respects user consent preferences before firing tracking tags
5. **Zero hosting costs** -- Static export deploys to GitHub Pages for free, with custom domain support

Charities can fork this template, replace the content with their own organization details, and immediately have a production-ready infrastructure layer for their website.

## Development

### Commands

| Command             | Purpose                   |
| ------------------- | ------------------------- |
| `pnpm run dev`      | Start development server  |
| `pnpm run format`   | Format code with Prettier |
| `pnpm run lint`     | Run ESLint                |
| `pnpm test`         | Run Jest unit tests       |
| `pnpm run build`    | Production static build   |
| `pnpm run test:e2e` | Run Playwright E2E tests  |

### Pre-Commit Checklist

```bash
pnpm run format
pnpm run lint
pnpm test
pnpm run build
pnpm run test:e2e
```

### Testing

- **Unit tests**: Jest + React Testing Library (suites in `__tests__/`; run `pnpm test`)
- **Accessibility**: jest-axe for WCAG compliance checks
- **E2E tests**: Playwright for footer links, cookie consent, copyright, social links, GTM, and policy pages
- **CI**: All tests run automatically on every PR via GitHub Actions

See [TESTING.md](./TESTING.md) for the full testing guide.

## Deployment

- **Live Site**: [https://ffcworkingsite1.org/FFC-IN-Footer_Only_Template/](https://ffcworkingsite1.org/FFC-IN-Footer_Only_Template/)
- **GitHub Pages**: Automated via GitHub Actions on push to `main`
- **Static export**: `output: 'export'` in `next.config.ts`

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Using This as a Template

1. Click **"Use this template"** on GitHub
2. Follow the [Template Usage Guide](./TEMPLATE_USAGE.md) for setup
3. See the [Template Setup Checklist](./TEMPLATE_SETUP_CHECKLIST.md) for a quick reference

### Key Customization Points

- **Organization info, contact details, SEO identity**: Edit `src/lib/site.config.ts` — the single source of truth (name, EIN, phone, addresses, GuideStar links, social links, contact email). The footer and site metadata read from it. See [TEMPLATE_CUSTOMIZATION.md](./TEMPLATE_CUSTOMIZATION.md) for the full map.
- **Footer quick links**: Edit the labels/anchors inline in `src/components/footer/index.tsx` to match your site's sections (keep the `Supported Charity Login` entry)
- **Team members**: Edit JSON files in `src/data/team/`
- **Policy content**: Update policy page content in `src/app/*/page.tsx`
- **Analytics**: Set your GTM ID in `src/lib/analytics.config.ts`
- **Branding**: Replace logos in `public/` and update color scheme in `globals.css`
- **Verify completeness**: Run `pnpm run check:rebrand` for a checklist of FFC template defaults you still need to replace (the permanent "Supported by Free For Charity" attribution is excluded — it stays)

## Documentation

### Getting Started

- [QUICK_START.md](./QUICK_START.md) -- 5-minute setup guide
- [TEMPLATE_USAGE.md](./TEMPLATE_USAGE.md) -- Complete template setup instructions
- [TEMPLATE_CUSTOMIZATION.md](./TEMPLATE_CUSTOMIZATION.md) -- What to edit (site.config.ts), what stays, and how `check:rebrand` verifies completeness
- [TEMPLATE_SETUP_CHECKLIST.md](./TEMPLATE_SETUP_CHECKLIST.md) -- Printable setup checklist

### Development & Testing

- [TESTING.md](./TESTING.md) -- Testing guide (Jest + Playwright)
- [CODE_QUALITY.md](./CODE_QUALITY.md) -- Code quality standards
- [NAMING_CONVENTIONS.md](./NAMING_CONVENTIONS.md) -- kebab-case for SEO

### Deployment & Operations

- [DEPLOYMENT.md](./DEPLOYMENT.md) -- GitHub Pages deployment guide
- [LIGHTHOUSE.md](./LIGHTHOUSE.md) -- Performance monitoring
- [SECURITY.md](./SECURITY.md) -- Security policies and practices
- [DEPENDABOT.md](./DEPENDABOT.md) -- Automated dependency management

### Project Governance

- [LICENSE](./LICENSE) -- Apache 2.0
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) -- Contributor Covenant 2.1
- [GOVERNANCE.md](./GOVERNANCE.md) -- Decision-making processes
- [CONTRIBUTING.md](./CONTRIBUTING.md) -- How to contribute
- [MAINTAINERS.md](./MAINTAINERS.md) -- Repository maintainers
- [SECURITY.md](./SECURITY.md) -- Vulnerability reporting
- [SUPPORT.md](./SUPPORT.md) -- Getting help

## Contact

**Primary Contact**: Clarke Moyer ([@clarkemoyer](https://github.com/clarkemoyer)) -- clarkemoyer@freeforcharity.org

**Organization**: [Free For Charity](https://freeforcharity.org) -- a 501(c)(3) nonprofit (EIN: 46-2471893)
