# Portfolio deployment

The repository's `wrangler.jsonc` configures `website/` as the static asset
directory. The canonical site is [daytwan.com](https://daytwan.com/).
There is no build step. The separate `release-manifest.txt` lists the files
required for a standalone copy.

## Preview the standalone copy

Run from `website/` with Bash and GNU coreutils.

```bash
preview_dir=$(mktemp -d)
grep -v '^#' release-manifest.txt | xargs cp --parents --target-directory="$preview_dir"
python3 -m http.server 4174 --bind 127.0.0.1 --directory "$preview_dir"
```

Open [the local preview](http://127.0.0.1:4174/). Check the four section links,
project disclosures, mobile menu, and contact links. Verify the résumé and
social preview, and open a DonutNews edition from both its title and cover.
Include the two font licenses in the standalone copy.

## Security-header baseline

Start with this strict Content Security Policy and loosen it only for a
specific, reviewed production requirement:

```text
default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'none'; img-src 'self'; font-src 'self'; style-src 'self'; script-src 'self'; upgrade-insecure-requests
```

Also send `X-Content-Type-Options: nosniff` and a privacy-appropriate
`Referrer-Policy` such as `strict-origin-when-cross-origin`.

## When publishing changes

- Retain the previous release for rollback.
- Revalidate HTML, CSS, scripts, images, fonts, and the résumé when they change.
  Update the query strings in `index.html` when replacing cached styles, scripts,
  or the mark.
- Verify that the absolute metadata URLs match the production domain and the
  1200 × 630 image at `assets/social-preview.png`.
- Check desktop and mobile navigation, keyboard focus, reduced motion, and the
  script-free layout at the deployed URL.
