# Varsine Poghosyan: portfolio (Next.js)

Static Next.js 16 (App Router, TypeScript) site. No JavaScript is needed to see the content, so recruiters, search engines and link previews all get the full page.

## Edit your content
Open `data/content.ts`. Everything on the site comes from this one file: projects, skills, experience, links.
- Lines marked `TODO` need your real details (what Rio / Cristobal / Foodstop / IEC do, your part, numbers).
- Add `live: 'https://...'` or `repo: 'https://...'` to a project and a link appears. Remove a field and it disappears.
- Replace `public/Varsine_Poghosyan_CV.pdf` with your new CV (keep the same file name).
- Confirm the company name (ShellLogix or Logics) in `projects` and `experience`.

## Run locally
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out
```

## Deploy on Vercel (replace the old portfolio)
1. Create a GitHub repo and push this folder to it (or replace the code in your existing portfolio repo with these files).
2. On vercel.com: Add New > Project > import that repo. Vercel detects Next.js; keep the defaults and press Deploy.
3. If you replaced the old repo, Vercel redeploys automatically on push and your URL stays `varsine-frontend-developer.vercel.app`.
4. Test: open the link, view page source (Ctrl+U): your text must be there. Paste the link into LinkedIn or Telegram to check the preview card.
