# Website structure and publishing guide

Work on website-overhaul until approved for production. Preserve the existing static HTML/CSS/JS and homepage visual identity.

## Public category directories
- energy-audits/ — category landing and individual testing pages.
- insulation/ — insulation and air sealing.
- hvac/ — heating, cooling, electrification and EV charging.
- rebates-financing/ — verified incentives, financing and eligibility.
- about/ — company, team, credentials, gallery, reviews and contact.

The directories are prepared but intentionally contain no public landing pages yet. Existing service URLs stay in place until a verified redirect and internal-link migration is planned. Do not publish empty pages or change navigation to unfinished routes.

## Templates
Use docs/templates/category.html, service.html, and company.html. Copy to the target public directory, fill all {{PLACEHOLDERS}}, set the canonical URL, remove the template noindex directive only when content is ready, and verify mobile layout. Use root-relative asset paths. For existing service-interest values add data-service-interest to the body when applicable. Verify rebate terms and actual service capabilities before publishing. Do not copy placeholder images or unverified claims. Keep Zoho CRM form and SalesIQ behavior intact.

## Shared components
components/header.html, components/footer.html, components/contact-modal.html.
Load via assets/js/navigation.js, main.js, contact-modal.js respectively. Use global.css, brand.css, footer.css and appropriate page-family styles. Template-specific styles live in templates.css.

## Release checks
Check all asset links, redirects, page titles, metadata, canonical URLs, sitemap, mobile layout and form behavior in Cloudflare preview. Do not submit real CRM leads without authorization. Keep main untouched until approval.
