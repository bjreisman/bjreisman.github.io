# Personal website

This is the source for [bjreisman.github.io](https://bjreisman.github.io/). Website files are public. Keep personal notes, patient information and passwords out of this repository.

## Make a routine edit after launch

1. Open the [content folder](https://github.com/bjreisman/bjreisman.github.io/tree/master/content) on GitHub.
2. Choose a file, then click the pencil icon.

   | Change | File |
   | --- | --- |
   | Browser tab title (`pageTitle`), search and social preview description (`pageDescription`), name, role, biography, contact form ID, Google Scholar, ORCID, LinkedIn or GitHub links | [profile.md](content/profile.md) |
   | Research topics | [research.md](content/research.md) |
   | Education and training, newest first | [training.md](content/training.md) |
   | Selected papers | [publications.md](content/publications.md) |

3. Edit the wording. In the profile, the biography starts below the second line of three dashes. Keep the field names and indentation above it. Quote a field value if it includes a colon followed by a space.
4. Use **Preview** to check your text. GitHub previews Markdown. The website applies its own typography.
5. Click **Commit changes** and save to master. This publishes your edits after the [website workflow](https://github.com/bjreisman/bjreisman.github.io/actions) succeeds. If a build fails, open the failed step for details. The previous deployment stays online.

### Add a paper

Copy this entry to the top of [publications.md](content/publications.md). Leave a blank line before the next entry and two spaces before the author line.

```md
- **2026** *[Paper title](https://doi.org/REPLACE-ME)*

  Authors · Journal
```

For a title without a link, use `*Paper title*`. Keep the year in double asterisks.

### Manage contact messages

The form sends a regular HTML POST to [FormSubmit](https://formsubmit.co/documentation). Keep the destination address out of the repository. Use only the public, random form identifier from the activation confirmation in the quoted `formId` field in content/profile.md. Never paste the activation link. A blank ID disables the button in local drafts and prevents publication.

Keep the spam check enabled. After changing domains, test with a non-sensitive message, check for any new verification request, and confirm delivery and reply-to in the recipient inbox. FormSubmit retains messages for 30 days. Keep the warning against submitting patient information.

### Update the CV

In the separate OneDrive CV folder, edit the Markdown included by Render_CV.qmd, then run **Build both CVs.command**. Review the public PDF, including its contact information. Replace only [Benjamin-Reisman-CV-Public.pdf](public/Benjamin-Reisman-CV-Public.pdf) in public/. Anyone can download and index the email in the PDF. Keep the source and private PDF out of this repository.

### Change the photo

Upload a portrait-oriented JPEG called `portrait.jpeg` to [src/assets](src/assets), replacing the current file. Aim for a 4 by 5 crop. Remove location metadata first. The original image is public in GitHub.

## Local preview

Use Node 24. Run `npm ci` once after downloading the project. Run `npm run dev` and open the local URL it prints. Save edits to see them in the browser. If Astro runs in the background, use `npm run dev -- stop` to stop it.

Run `npm run build` and then `npm run preview` to inspect the production version, including the [London2019 archive](London2019/). Keep that directory unchanged so old links work.

## One-time launch checklist

- Review the profile and image, check all links and approve the local preview. Change `draft: true` to `draft: false` in the profile only when ready. The workflow requires this setting. A public branch is still visible even with draft enabled.
- In repository Settings → Pages, choose GitHub Actions as the source before merging into master. Check the Actions run, homepage and `/London2019/cytometryinr.html` at bjreisman.github.io.
- Connect the custom domain last. Follow [GitHub's verification instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) and [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Update the site address in astro.config.mjs when moving to the custom domain.
