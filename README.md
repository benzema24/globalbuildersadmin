# Global Builders — Website + Content Manager

The website is now built from **content files** so the client can edit it themselves,
without touching code.

---

## Quick start (one time)

1. **Install Node.js** (v18 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:

```bash
npm install
npm run build     # builds the site into  _site/
npm start         # preview locally at http://localhost:8080
```

---

## How the client edits content

1. Go to **https://your-site-address/admin**
2. Log in with GitHub
3. Edit, then press **Save**
4. The website updates itself in about 30 seconds

They can change:

| Section | What they can do |
|---|---|
| **Site Settings** | Company name, homepage headline, statistics, phone, address, footer text |
| **Projects** | Add / edit / delete / reorder projects, upload photos, edit galleries and key facts |

They never see code, and they cannot break the design.

---

## Folder structure

```
src/
  index.njk            the page template  (design — don't let the client edit this)
  _data/
    site.yml           company & contact details   ← CMS edits this
    projects.yml       all 8 projects              ← CMS edits this
  _includes/
    gallery.njk        reusable photo-gallery block
  images/              all photos                  ← CMS uploads here
  media/               project film (video)
  admin/
    index.html         the Content Manager page
    config.yml         defines the editable fields
_site/                 the finished website (generated — never edit by hand)
```

---

## Deploying

**Netlify (recommended — free, allows commercial use)**

1. Push this folder to your GitHub repository
2. On netlify.com: *Add new site → Import an existing project → pick the repo*
3. Build command: `npm run build`   Publish directory: `_site`
4. Deploy

**Vercel** works the same way with identical settings.

Every time the client saves a change in `/admin`, the host rebuilds automatically.

---

## Before handing over to the client

1. In `src/admin/config.yml`, check the `repo:` line matches your GitHub repository
2. Give the client access to the repo on GitHub (Settings → Collaborators),
   or create them a GitHub account
3. Send them the `/admin` link and this one-line instruction:
   *"Log in with GitHub, edit, press Save."*

---

## Notes

- Enquiry forms still go to the address set in **Site Settings → Where enquiry forms are sent**.
  It is not displayed anywhere publicly on the site.
- All content lives in your own repository as plain text and image files.
  If you ever change CMS, the content stays exactly where it is.
