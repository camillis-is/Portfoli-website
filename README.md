# Portfolio website

Plain HTML, CSS and JavaScript. No installs, no build step.

## Open it
1. Open this folder in VS Code (File > Open Folder).
2. Install the extension **Live Server** (optional, but it refreshes the page when you save).
3. Right-click `index.html` > "Open with Live Server". Or just double-click `index.html`.

## Edit it
Everything you change lives in **`data.js`**:

- **Your info**: name, intro, about text, skills, links (`SITE`)
- **Tabs**: the list `TABS`. Add, rename, remove or reorder
- **Projects**: the list `PROJECTS`. Copy a block to add one, delete a block to remove one

## Add images
1. Put the image files in the `images/` folder (jpg, png, webp, gif).
2. In `data.js`, add the path to the project, for example `images: ["images/my-game-1.png"]`.
   The first image is the cover on the card.

Tip: keep images under about 1 MB each (width around 1600 px) so the site loads fast.

## Change the look
Open `style.css` and change `--accent` at the top to restyle the whole site.

## Put it online (free)
- **GitHub Pages**: upload the folder to a GitHub repo > Settings > Pages.
- **Netlify** or **Cloudflare Pages**: drag and drop the folder.

Then add the link to your LinkedIn profile under Contact info or Featured.
