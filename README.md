# oralo.eu website

Static one-page site (English + Greek) with a privacy page. Hosted free on GitHub Pages.

## Put it online
1. On GitHub, create a new **public** repository called `oralo-site`.
2. Upload all files (index.html, privacy.html, 404.html, CNAME, site.webmanifest, apple-touch-icon.png, and the img/ and fonts/ folders): "Add file" → "Upload files" → drag everything in → Commit.
3. Repo **Settings → Pages**: Source = "Deploy from a branch", Branch = `main`, folder `/ (root)` → Save.
4. Same page, **Custom domain**: `oralo.eu` → Save (the CNAME file already says this).
5. At Papaki → oralo.eu → **Domain & DNS** → DNS records, add:
   - A  @  185.199.108.153
   - A  @  185.199.109.153
   - A  @  185.199.110.153
   - A  @  185.199.111.153
   - CNAME  www  mikebaltz.github.io
   Remove any other A record for @ that Papaki added (e.g. a parking page).
6. Wait up to a few hours, then tick **Enforce HTTPS** in Settings → Pages.

## Edit links
In index.html, near the top of the `<script>`: paste the guide survey link into `const GUIDE_URL = '';`.
While it is empty, the guide button scrolls to the contact details. The hiker survey links (EN and EL) are in `LINKS.hiker`.

## Pages
- `index.html`: the one-page site (its own inline styles and script).
- `help.html`, `terms.html`, `legal.html`, `privacy.html`, `404.html`: text pages. They share `css/pages.css` and `js/site.js` (language toggle).
- Every page has the same footer between `<!-- footer:start -->` and `<!-- footer:end -->`, styled by `css/footer.css`. If you change it, change it in every page. In `404.html` the links start with `/`, because that page can be shown at any address.

## Legal notice
`legal.html` has commented-out rows for the KvK number, VAT number, business address and phone (search for `PLACEHOLDER`, in both the English and Greek parts). Fill them in and remove the comment marks once the business is registered, and remove the "Business registration in progress" line.
