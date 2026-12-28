# estastriste.com

Mystery campaign landing page for the January 2027 Sueños signup. The public page stays black and white and does not name the artist or festival. Fans leave a name, email, and phone number.

## Pages

- `/` — landing page and signup form
- `/terminos` — campaign terms, adapted from the Live Nation terms linked on the Sueños site
- `/privacidad` — campaign privacy notice, adapted from the Sueños / Live Nation privacy policy

The site is `noindex` and blocked in `robots.txt` until launch.

## Temporary GitHub Pages URL

Until `estastriste.com` is connected, the site is published at
[https://gioorle.github.io/estastriste/](https://gioorle.github.io/estastriste/).
Pushes to `main` rebuild and redeploy it.

## Local development

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 43187
```

## HubSpot

Sueños already uses HubSpot portal `43436856`. This campaign form is `c9df8512-d86e-4a79-8552-716e49719264`, with fields `firstname`, `email`, and `phone`.

The landing page keeps its own signup form and sends those fields to HubSpot. Copy `.env.example` to `.env` if you want to override the portal or form ID, then rebuild.

Opt-in language on the form is a draft. Chris Lim / legal still need to approve the final wording before launch.

## WP Engine Headless

This is a static Astro site. WP Engine Headless builds with `npm run build` and starts with `npm run start`. `server.js` serves `dist` on `0.0.0.0` and `PORT` (`8080` by default).

1. Push this repo to GitHub, Bitbucket, or GitLab.
2. Create a Headless app and point it at the production branch.
3. Pair the environment with a WordPress install, as WP Engine requires.
4. Map `estastriste.com` after the deploy is healthy.

A normal WP Engine WordPress install cannot run this Astro app. Use Headless, or convert the pages into a WordPress theme.
