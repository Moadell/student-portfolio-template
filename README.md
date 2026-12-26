# Student portfolio starter

A simple, responsive portfolio built with React, Vite, and Tailwind CSS. Its layout is inspired by the Ceevee design by [Styleshout](https://www.styleshout.com/). Make it your own!

## Get started

Install a current Node.js LTS version (Vite requires Node.js 20.19+ or 22.12+), then run:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. To check a production build locally, run `npm run build` followed by `npm run preview`.

## Edit the content

All portfolio-specific content lives in `src/data/portfolio.json`. Replace the sample profile, contact details, social links, skills, projects, work, and education. Keep the JSON syntax valid: strings need double quotes, and the last item in a list must not have a trailing comma.

Each project supports `title`, `description`, `image`, `imageAlt`, `tech` (a list), `demo`, and `code`. Use an empty string for a missing link; it will not be shown. Remove entries or use empty arrays (`[]`) to hide optional sections. Clear the email and social list to hide the contact section. Empty fields are omitted where applicable.

Put your own images or résumé in `public/` and use paths relative to that folder, such as `images/my-project.jpg` or `resume.pdf`. Image paths and local links are resolved against Vite's base, including on GitHub Pages. Supply meaningful `photoAlt` and `imageAlt` descriptions. You can also use full external URLs. Replace or remove the placeholder profile image, project images, and example links before publishing.

The browser title and description are in `index.html`.

## Change the theme

Edit the colors and fonts in the `@theme` block in `src/index.css`. Components use these named theme values with Tailwind utilities. You can also change the utility classes in `src/App.jsx` to experiment with spacing, layout, and typography. Check text contrast and keyboard focus after changing colors.

## Publish to GitHub Pages

1. Create your own repository on GitHub and push your customized project to it.
2. In your repository settings, open **Pages** and select **GitHub Actions** as the build source.
3. Add a GitHub Actions workflow that checks out the repository, sets up Node.js, runs `npm ci` and `npm run build`, uploads the `dist` directory with `actions/upload-pages-artifact`, and publishes it with `actions/deploy-pages`. Grant the workflow `contents: read`, `pages: write`, and `id-token: write` permissions. See the [GitHub Pages Actions documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) for a complete workflow.
4. Run the workflow and open the Pages URL shown in your repository settings.

Vite's `base` is `./`, so built assets work at both a user-site root and a repository subpath. Paths to files in `public/` must remain relative as described above. For a custom domain or a different hosting setup, consult the [Vite deployment guide](https://vite.dev/guide/static-deploy.html).

## Make it yours

- [ ] Replace every placeholder in the portfolio data, including contact details and links.
- [ ] Add your own profile photo and project images, with useful alt text.
- [ ] Add projects and describe the technologies and lessons behind them.
- [ ] Remove sections or links you do not need.
- [ ] Choose your own colors and fonts, and update the browser title and description.
- [ ] Check the site on a phone and navigate it using only a keyboard.
- [ ] Build, preview, and check every link before publishing.

## License and credit

MIT licensed; see [LICENSE](LICENSE). Design inspired by [Styleshout](https://www.styleshout.com/).