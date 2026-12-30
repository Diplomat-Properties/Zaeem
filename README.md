# Muhammad Zaeem Raza — Executive Portfolio

A complete, portable website. No build, backend, package manager or external JavaScript libraries are required. The supplied professional AI-prepared portrait and original supplied company logos are included. Georgia and Arial/Helvetica system fonts keep the site independent of font services.

## Files

- `index.html` — all seven portfolio sections, five current roles and contact links
- `style.css` — shared editorial styling, mobile layouts and CSS orbital rings
- `script.js` — accessible mobile navigation, scroll reveals and restrained desktop tilt
- `images/zaeem-portrait.png` — supplied professional AI-prepared portrait, preserved as provided
- `zaeem-contact.vcf` — downloadable contact card
- `images/business-link-logo.png`, `images/diplomat-logo.png`, `images/rise-logo.png`, `images/faiza-logo.png` — exact original supplied official company logo files
- `favicon.svg` — square browser icon derived from the supplied Business Link medallion
- `README.md` — this guide

## Open locally

Extract the ZIP and double-click `index.html`. The site works through `file://`. Keep all files together and preserve the `images` folder. JavaScript enhances navigation and motion; the content, contact links and native role accordions remain usable without it.

## Upload manually to GitHub Pages

1. Create or open your GitHub repository.
2. Upload the **contents** of this package to the repository root: `index.html` should be at the top level, alongside the other files and `images/`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose your branch (usually `main`) and `/ (root)`, then Save.
5. Open the Pages URL GitHub shows once deployment finishes. A project URL such as `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/` works without edits.

If using a `docs/` directory instead, put all package contents there and choose `/docs` in Pages settings. Do not upload only the ZIP: extract and upload its contents. No GitHub push or publishing is performed by this package.

## Interaction & accessibility

- Menu button toggles mobile links and reports its expanded state. Escape closes it and returns focus; selecting a link or clicking outside closes it too.
- Role cards are native accordions. Tab to their headings and press Enter or Space. All five company names and exact role labels stay visible while collapsed.
- Anchors, telephone, email and WhatsApp links are real links. WhatsApp opens in a new tab.
- “Save my contact” downloads the bundled vCard. Some browsers open contact cards for import instead of saving them.
- Reduced-motion preferences disable reveals, smooth scrolling and pointer tilt. Tilt is available only with a desktop fine pointer.
- Visible keyboard focus, a skip link, descriptive portrait alt text and semantic sections are included.

## Content notes

The full identity is Muhammad Zaeem Raza. Only the supplied name, current role titles, career start and contact details are represented as facts. The “Since 20 May 2019” date describes the career start, not a start date for each role. Narrative copy responsibly summarizes the responsibilities implied by those titles; it does not claim results, awards or qualifications. Business Link Consultancies, Diplomat Properties, Rise Properties (main and branch) and Faiza Saqlain Garments use the original supplied official company logos displayed complete and proportionately against the dark bronze design. Business Link retains its silver/blue round medallion with a metallic rim; CSS blending gives Diplomat a silver treatment, Faiza an ivory treatment and Rise a warm bronze treatment without altering the supplied files. The Rise branch uses the authentic Rise logo with BRANCH beneath it. The portrait was professionally AI-prepared before being supplied; this package preserves that supplied file without further face editing.

## Maintenance

Edit `index.html` for text, `style.css` for appearance and `script.js` for interactions. Use `./` relative paths for local assets. Do not rename the portrait or contact card without updating the links. The footer year updates automatically when JavaScript is available.
