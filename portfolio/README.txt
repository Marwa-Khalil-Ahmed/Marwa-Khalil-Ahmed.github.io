Marwa Khalil - portfolio site
=============================

What is in this folder
  marwa-site/            the whole website (static HTML, CSS, JS, fonts, images)
    index.html           the page
    styles.css, theme-light.css, dark.css, overrides.css, fonts.css, marwa.css
    app.js               theme switch, reveal animations, mobile menu, screenshot gallery
    assets/projects/     the four project screenshots, taken from the PDF
    fonts/               the two typefaces, stored locally
  README.txt             this file

How to look at it
  Double-click marwa-site/index.html. It opens in any browser and works offline:
  no build step, no server, no dependencies.

How to put it online (free)
  1. GitHub Pages: create a repository, upload everything inside marwa-site/,
     then Settings - Pages - Deploy from branch - main - / (root).
     The site appears at https://<username>.github.io/<repository>/
  2. Netlify Drop (https://app.netlify.com/drop): drag the marwa-site folder in.
     You get a link immediately.

What is editable
  Every piece of text is plain HTML in index.html.
  Email, LinkedIn and GitHub links appear in the header button, the hero, the
  contact section and the footer. Search for the email address and replace it
  there if it changes.
  The four project screenshots live in assets/projects/ and can be swapped for
  new ones with the same file names.

Where the content comes from
  All text, links and screenshots come from the portfolio PDF.
  Nothing was added or invented. There is no portrait photo in the PDF, so the
  hero uses an "MK" monogram plate instead of a photo.
