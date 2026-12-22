# judgewaddell.org

Jekyll site for the Judge Waddell Endowed Scholarship Fund, published by GitHub Pages and edited with Pages CMS. Editors should read [EDITING-GUIDE.md](EDITING-GUIDE.md).

## First-time setup
1. Create a **public** GitHub repository with a `main` branch.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. Put these files in it, including the hidden `.github` folder and `.pages.yml`. The site builds on every push.
4. Sign in to app.pagescms.org with GitHub, install its app for this repository, and open it.

## Switching judgewaddell.org to this site
1. In **Settings > Pages**, enter `www.judgewaddell.org` as the custom domain. Page addresses adjust on the next build, so run the workflow again from the **Actions** tab.
2. At the DNS provider, point `www` (CNAME) to `<account>.github.io` and the bare domain (A records) to the GitHub Pages addresses in GitHub's documentation. **Do not change the MX records.** Email depends on them.
3. Turn on **Enforce HTTPS** when GitHub offers it.

Old addresses such as `/About/Donate` already redirect to the new pages.

## Where things are
| Folder | Contents |
| --- | --- |
| `_posts`, `_scholars`, `_albums`, `_people`, `pages`, `index.md` | Content, edited in Pages CMS |
| `_data/settings.yml` | Application status, donation link, optional Google Analytics ID |
| `_layouts`, `_includes`, `assets/css` | Design |
| `.pages.yml` | What editors see in Pages CMS |

Write links and images with plain addresses such as `/news/` or `/assets/img/photo.jpg`. The layout adds the preview folder when there is one.
