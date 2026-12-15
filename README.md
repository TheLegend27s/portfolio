# Marcus Woo, engineering portfolio

Static site built with [Astro](https://astro.build), deployed on Cloudflare Pages.
Every push to `main` redeploys automatically.

See **PLACEHOLDERS.md** for everything that still needs real data.

## Where things live

| What | File |
|---|---|
| Name, email, LinkedIn, résumé link, availability | `src/site.config.ts` |
| Home page (hero, experience, lab work, skills) | `src/pages/index.astro` |
| Project pages, one file each | `src/content/projects/*.mdx` |
| Images | `public/images/` |
| Report PDFs | `public/reports/` |
| Colours, fonts, layout | `src/styles/global.css` |

## Editing a project

Each project is an `.mdx` file: Markdown with a few components.

- The block between the `---` lines at the top (title, headline result, key figures, tools, team) feeds the page header, the side panel and the home-page list.
- `order:` sets the position on the home page.
- Equations use LaTeX between `$...$` (inline) or `$$...$$` (block).

Components you can use inside a project file:

```mdx
<Figure src="/images/my-plot.jpg" alt="What the image shows" num={3}>
  Caption text.
</Figure>

<Chart
  title="Accessible description of the chart"
  x={[1, 2, 3]}
  series={[{ name: 'Series name', values: [10, 12, 11] }]}
  xLabel="x axis" yLabel="y axis" num={4}>
  Caption text.
</Chart>

<Ph>placeholder value</Ph>
```

Add `type="bar"` for a bar chart, `logX` for a log x-axis, and `placeholder` to stamp a chart as placeholder data.

## Adding a new project

1. Copy an existing file in `src/content/projects/`, rename it (the file name becomes the URL).
2. Put its images in `public/images/` and any PDF in `public/reports/`.
3. Edit the frontmatter and text, then push.

## Running locally (optional)

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Cloudflare Pages settings

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable (if the build complains about Node): `NODE_VERSION = 22`
