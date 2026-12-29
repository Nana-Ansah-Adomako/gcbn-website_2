# Ghana Computational Biosciences Network (GCBN)

Official website of the **Ghana Computational Biosciences Network**, a peer-led scientific community advancing bioinformatics, computational biology and computational medicinal chemistry across Ghana.

**Live site:** `https://nana-ansah-adomako.github.io/gcbn-website_2/`

## Features

- About, research tracks, events (auto-sorted into upcoming and past), training modules, team, chapters, partners
- Membership and chapter registration form
- Fully responsive, accessible and fast (static site)
- All content managed from a single file: [`src/data/gcbnData.ts`](src/data/gcbnData.ts)

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · lucide-react

## Getting started

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type-check
npm run build    # production build in /dist
```

## Updating content

Edit `src/data/gcbnData.ts`; no other file needs to change for routine updates.

| To change | Edit |
| --- | --- |
| Contact email, social links | `SITE` |
| Events | `EVENTS` (use `YYYY-MM-DD` dates) |
| Team members | `TEAM` |
| Training modules | `WORKSHOP_MODULES` |
| Partners | `PARTNERS` |

Team photos go in `src/assets/images/team/` and are referenced with `asset('src/assets/images/team/name.jpg')`. The site artwork (`hero`, `bioinformatics`, `medchem`, `community`) is vector SVG and can be replaced with your own images.

## Deployment (GitHub Pages)

The site deploys automatically on every push to `main` via `.github/workflows/deploy.yml`.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Contributing

Members are welcome to suggest improvements:

1. Fork the repository and create a branch (`git checkout -b update-events`)
2. Make your change and check it with `npm run lint`
3. Open a pull request describing what you changed

## Contact

See the contact section on the website or open an issue.

## License

Code: MIT. Content, logos and images © GCBN unless stated otherwise.
