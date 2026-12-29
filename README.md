# Yathaartha Maharjan's portfolio

My personal portfolio, styled after the menus in Genshin Impact.

![Home page](public/og-image.jpg)

## Highlights

- Projects laid out like an in-game wish list, with live demos and source code
- A constellation skill tree that links each skill to where I've used it
- A Paimon-style side menu with my resume
- Works on desktop and on phones, upright or sideways
- Can be used entirely with a keyboard

## Built with

React 19, TypeScript, Vite, styled-components, Framer Motion and React Router.

## Run it locally

Needs Node.js 20.19 or newer (22.12 or newer on Node 22).

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally and reloads as you edit |
| `npm run build` | Type-checks and builds the site into `dist` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code for problems |

## Settings

Both are optional. To set them locally, copy `.env.example` to `.env.local`.

| Name | What it's for |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | Form service address that receives contact messages. Without it, the form opens the visitor's email app. |
| `SITE_URL` | The site's public address, used for the picture in link previews. Filled in automatically on Vercel and Netlify. |

## Where things are

| Path | Contents |
| --- | --- |
| `src/pages` | One file per page, plus the shared `Layout` |
| `src/components/Projects/projectsData.ts` | The project list |
| `src/components/SkillTree/skillTreeData.ts` | Skills and how they connect |
| `src/components/Sidebar/ResumeModal.tsx` | The resume |
| `src/utils/constants.ts` | Colors, font and screen-size rules |
| `assets-originals` | Full-size originals of compressed media (not deployed) |

The font file only contains the characters the site needs. To add another
language, see [the fonts README](src/assets/fonts/README.md).

## Credits

This is an unofficial fan project, not affiliated with or endorsed by HoYoverse.
Genshin Impact and its artwork belong to HoYoverse, and the HYWenHei font belongs
to its owner.
