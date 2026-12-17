# Harsh Shah: portfolio website

The source of my personal website. It is a static site built with Next.js and hosted on GitHub Pages.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To create the static files in `out/`, run `npm run build`.

## Change the site

| What | Where |
| --- | --- |
| Booking link, contact form key, domain, social links, menu | `lib/site.js` |
| Services, skills, projects, experience, FAQs | `lib/content.js` |
| Pages | `app/` |
| Page sections | `components/` |
| Style changes | `app/globals.css` |
| Theme styles | `styles/theme.css` |
| Photo and screenshots | `public/images/` |
| Resume download | `public/harsh-shah-resume.pdf` |

To add a project, add an entry to `projects` in `lib/content.js` and a 1280 x 800 screenshot to `public/images/projects/`. Its page is created on the next build.

**Resume:** to update it, replace the PDF and keep the same file name. Anyone can download it, so leave out private contact details.

**Booking:** the "Book a Call" buttons open `calendlyUrl` in `lib/site.js`. If it is empty, they open the contact page.

**Contact form:** messages go through [Web3Forms](https://web3forms.com), using `web3formsKey` in `lib/site.js`. Web3Forms access keys are meant to be public. If it is empty, the form is switched off.

## Publish

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`. To set it up once:

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Set the custom domain there. It must match `url` in `lib/site.js` and the name in `public/CNAME`.

## Credits

Design based on the Noxfolio theme by [WebTend](https://webtend.net/). Brand icons from [Simple Icons](https://simpleicons.org/). The theme, photo and product screenshots are not free to reuse.
