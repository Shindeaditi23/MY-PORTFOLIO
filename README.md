# Aditi Shinde — Portfolio

Personal portfolio of Aditi Shinde, Computer Engineering student and aspiring frontend developer.
Built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export to /out)
```

## Edit your content

Almost everything lives in `lib/constants.ts`:

- `siteConfig` — name, title, email, phone, GitHub and LinkedIn links, resume path
- `skills`, `education`, `experiences` — add a `level` (1-10) to a skill only if you want the progress bar
- `projects` — add `image`, `link` (live demo) and `repo` URLs; buttons appear only when a URL is set
- `certificates`, `blogPosts` — currently placeholders; replace or delete them

Static files are in `public/`: `images/aditi-shinde.jpg` (profile photo) and `Aditi_Shinde_Resume.pdf`
(the Download Resume buttons). Replace the PDF with the same file name to update the resume.

## Deploy

1. Push to GitHub (`git init && git add . && git commit -m "Portfolio" && git push`).
2. Import the repository on [Vercel](https://vercel.com/new). The framework (Next.js) is detected automatically.
