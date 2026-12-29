# DDARICHE Design Studio — Tile & Stone Shop Drawing Website

A static-export Next.js website focused exclusively on tile and stone shop drawing outsourcing, technical detailing, material coordination, drawing revisions and construction documentation.

## Run locally

```bash
npm install
npm run dev
```

## Build for Vercel

```bash
npm run build
```

The project uses Next.js static export (`output: export`). Vercel detects Next.js automatically. The generated static site is written to `out/`.

## Website structure

- Home
- Services (five specialist service groups with individual detail pages)
- Industries (six sectors)
- Our Process (six stages and four engagement models)
- Portfolio (nine drawing categories with illustrative technical-sheet previews)
- About Us (technical capabilities and the three approved software tools)
- FAQ
- Contact Us
- Case-study example templates
- Privacy Policy and Terms

## Scope controls

The website content is restricted to tile and stone shop drawings, technical details, material documentation, coordination/revisions and construction documentation. It does not offer BIM, Revit, Navisworks, LOD, MEP, clash detection, scan-to-BIM, 3D modelling/rendering, VR, millwork, CNC or unrelated AEC services.

## Before publishing

1. Confirm the DDARICHE Design Studio brand spelling and supplied gold spiral logo before publishing.
2. The floating WhatsApp contact button and contact form are configured for +91 79053 81377. Confirm this number is the correct business WhatsApp account before publishing.
3. Replace `https://your-domain.com` in `app/data.js`, `app/sitemap.js` and `app/robots.js` with the production domain.
4. Review legal starter copy in `app/privacy-policy/page.js` and `app/terms/page.js` with appropriate counsel.
5. Replace illustrative Unsplash photography with licensed project photography or approved custom imagery before launch if a fully bespoke visual identity is required.
6. Replace case-study template fields with verified project information before presenting any case study as a completed client commission.

The contact form opens WhatsApp with the visitor’s submitted details pre-filled for +91 79053 81377. The visitor reviews the message and taps Send in WhatsApp. This static website does not store enquiries or upload files.

## Latest visual and contact updates

- Improved text contrast on glass surfaces and in the footer while retaining the approved sage / cream / olive / bronze theme and Playfair Display + DM Sans typography.
- Added restrained scroll-reveal, staggered content, image hover and button sheen animations. Reduced-motion preferences are respected.
- Added the office address to the Contact page and footer:
  Innov8 Ackruti Star, 3rd Floor, 301, Ackruti Star, Central Road, Marol MIDC, Near Marol Telephone Exchange, Andheri (E), Mumbai, 400093.
- Added Google Maps direction links for the office address.

## Brand identity update

- Replaced the previous AEC wordmark in the header and footer with the supplied DDARICHE gold spiral mark and DDARICHE / DESIGN STUDIO wordmark.
- Added the supplied full logo artwork at `public/brand/ddariche-logo-full.png` and a transparent emblem at `public/brand/ddariche-mark.png`.
- Added a matching black-and-gold browser favicon at `app/icon.png`.
- Updated page metadata, drawing-sheet labels, contact enquiry branding and footer copyright to DDARICHE Design Studio.
- Preserved the existing approved cream / sage / olive / bronze website palette, Playfair Display + DM Sans typography, service structure, contact details and motion/readability improvements.
