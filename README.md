# shreyassuman.com

personal site / portfolio 


Built with [Hugo](https://gohugo.io) (v0.168.0) and hosted on Cloudflare Pages. 

```bash
hugo server   # preview at localhost:1313
```

Projects live in `content/projects/<name>/`. Pushing to `main` deploys.

Link-preview cards live in `assets/og/`. After adding a project or changing its title or kicker, run `node tools/og-cards.mjs` (needs Chrome or Edge) and commit the result.
