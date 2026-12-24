# Personal professional website

## Maintenance
- Keep the page static and easy to edit without coding. Use the Markdown files under content/ for the profile, research, training and publications. Follow README.md for the editing workflow. Never invent biographical details or publication metadata.
- Keep one responsive Astro page in src/pages/index.astro with native section links and a native HTML contact form using the public FormSubmit ID. Prefer built-in Astro features and custom CSS. Avoid client scripts, third-party embeds and extra dependencies.
- Use npm with the committed lockfile and Node 24. Run npm ci, npm run dev and npm run build. Test the generated site with npm run preview.
- Check navigation, form validation, keyboard focus, portrait, heading wrapping and overflow at phone, tablet and desktop widths. Preserve reduced-motion support and readable contrast.

## Design
- Use warm white, Johns Hopkins Heritage Blue (#002D72) for text and actions, and Spirit Blue (#68ACE5) for decorative accents. Keep generous space, editorial Source Serif 4 headings, DM Sans body text, thin rules and subtle scientific SVGs. Keep shared styles in src/styles/site.css and illustrations in src/components/.
- Keep the name in the introduction only, without a badge or duplicate masthead. Frame research around scientific questions, without a skills list. Keep the portrait beside the introduction on desktop and below it on phones. Use Astro Image to generate responsive sizes. Maintain About, Research, Training, Publications and Contact anchors.

## Publication
- Keep the existing London2019 folder, case, filenames and contents intact. astro.config.mjs copies it to dist/London2019. Verify with `diff -qr London2019 dist/London2019`.
- Use a local branch for the redesign. Leave the draft flag on until the owner approves all content, the portrait and the forwarding setup. Keep credentials, generated files and private information out of this public repository.
- The existing site uses GitHub Pages from master. At launch, switch the Pages source to GitHub Actions before merging the redesign. Review npm audit before publishing. Only publish with the owner's go-ahead.
- First check the new site and archive at bjreisman.github.io. Leave benjaminreisman.com and Cloudflare DNS until the owner approves that preview. Verify domain ownership, configure the Pages domain before changing DNS, and update the Astro site URL at cutover.

- Only the reviewed public CV belongs in public/. The email in that PDF is intentional. Never add a phone number, private CV, or CV source to the site.
