# Backpack Bharat - budget & adventure travel guides for Indian travelers

A free, fast, mobile-friendly travel site built with **Jekyll**, the static site generator that **GitHub Pages builds automatically** (no build step to run, no hosting cost). It starts with an in-depth Thailand section and is organised so you can add one country at a time.

> Site name: **Backpack Bharat**, planned address **https://backpackbharat.in** (buy the domain first, see step 7 below).

## What's inside

```
_config.yml            site name, URL, contact email, ad/analytics switches
_data/countries.yml    list of countries (live / planned)
_data/affiliates.yml   ALL your affiliate links in one place
_layouts/              page templates (default, page, guide, section, country)
_includes/             header, footer, ad slot, affiliate link/box, cards
_guides/<country>/     the articles (Markdown)
destinations/ activities/ travel-tips/   section landing pages
about.md  privacy-policy.md  affiliate-disclosure.md
assets/css/style.css   all styling
```

Starter content: homepage, About, Privacy Policy, Affiliate Disclosure, and five Thailand guides:

| Section | Guide |
|---|---|
| Travel Tips | Thailand trip budget from India (includes visa and TDAC rules) |
| Activities | Skydiving in Thailand |
| Activities | Scuba diving in Thailand for beginners |
| Destinations | Top places to visit in Thailand |
| Destinations | 5-day Thailand itinerary |

## Before you publish: 5-minute checklist

1. **`_config.yml`:** set `title`, `url`, `baseurl`, `contact_email`, `author`.
   - `url` is set to `https://abhishek142.github.io` and `baseurl` is empty, which is right for a repo named `abhishek142.github.io`.
   - When you connect backpackbharat.in later, change `url` to `https://backpackbharat.in` (keep `baseurl` empty).
2. **`about.md`:** add a short, honest personal intro (there's a comment showing where).
3. **`privacy-policy.md`:** read it and make sure it matches the tools you turn on. It's a template, not legal advice.
4. **Keep `show_placeholders: true`** while building; set it to `false` before you announce the site (hides the dashed ad/affiliate boxes that have no real link yet).
5. **Re-check time-sensitive facts** (visa rules, prices) before launch. Each article has a "last updated" date and a sources list.

## Publish with GitHub Pages (step by step)

1. **Create a GitHub account** at github.com if you don't have one.
2. **Create a new repository** (the + icon → *New repository*).
   - Name: **`abhishek142.github.io`** (the site then lives at https://abhishek142.github.io).
   - Visibility: **Public** (required for free GitHub Pages on personal accounts).
   - Leave "Add a README / .gitignore" **unticked**, because this project already has them.
3. **Push this project to the repo.** From inside this folder:
   ```bash
   git remote add origin https://github.com/abhishek142/abhishek142.github.io.git
   git branch -M main
   git push -u origin main
   ```
   GitHub doesn't accept account passwords on the command line. When asked to sign in, use a **personal access token** (Settings → Developer settings → Tokens), or run `gh auth login` (GitHub CLI), or use **GitHub Desktop**.
   *No command line?* On your new repo page choose **Add file → Upload files** and drag in everything from this folder (including the `_` folders), then commit.
4. **Turn on Pages.** In the repo: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"** → Branch: **main**, Folder: **/ (root)** → **Save**.
5. **Wait 1-3 minutes.** The **Actions** tab shows a "pages build and deployment" run. When it's green, your site URL appears at the top of Settings → Pages. If it fails, open the run to read the error (usually a typo in front matter or `_config.yml`).
6. **Fix `url` / `baseurl`** in `_config.yml` if you haven't already, commit, and the site rebuilds automatically.
7. **Connect backpackbharat.in.** Buy the domain (check it's free first), then Settings → Pages → *Custom domain*, and at your registrar add four `A` records for the apex domain (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` record for `www` pointing to `abhishek142.github.io`. Tick **Enforce HTTPS** once it's available. Then change `url` in `_config.yml` to `https://backpackbharat.in`. Don't add a `CNAME` file by hand before the DNS is set up; GitHub creates it when you save the domain. (Check GitHub's Pages docs in case these values change.)
8. **Get found on Google.** Add your site in [Google Search Console](https://search.google.com/search-console), verify it, and submit `/sitemap.xml` (generated automatically).

### Preview on your own computer (optional)

```bash
bundle install
bundle exec jekyll serve      # then open http://localhost:4000
```
Requires Ruby. Skip this if you just want to edit on GitHub and let Pages build it.

## Adding content

**New article:** create `_guides/<country>/my-article.md`:

```yaml
---
title: "Your article title"
description: "One-sentence summary for Google and the cards."
section: activities        # destinations | activities | travel-tips
country: thailand          # matches a slug in _data/countries.yml
permalink: /activities/thailand/my-article/
last_updated: 2026-12-12
---
Your Markdown here...
```
It automatically appears on the homepage, section page, country page and "related guides".

**New country** (e.g. Vietnam):
1. In `_data/countries.yml`, change its `status` from `planned` to `live` (or add a new entry).
2. Copy `destinations/thailand/index.md` to `destinations/vietnam/index.md` and edit `country: vietnam`, title, description, permalink and intro.
3. Add articles in `_guides/vietnam/` with `country: vietnam`.

## Affiliate links and ads

**Affiliate links** live in one file: `_data/affiliates.yml`. Paste your tracking URL into the `url:` field for flights, hotels, tours, skydive, diving, insurance, eSIM or forex. Until a URL is set, visitors see no dead link (once `show_placeholders` is `false`). Articles already contain the boxes (`{% include affiliate-box.html key="hotels" %}`), and links get `rel="sponsored nofollow noopener"` automatically. To add a link inside a sentence: `{% include affiliate-link.html key="tours" text="book an island tour" %}`.

Affiliate programs usually want a live site with real content, so **publish first, then apply** (examples to look at: hotel and activity marketplaces, flight search networks, eSIM and travel-insurance programs; their terms and approval rules change).

**Ads (Google AdSense):**
1. Publish and build up quality, original content (many sites wait until they have a couple of dozen solid articles) and keep the Privacy Policy page live.
2. A custom domain is strongly recommended; ad networks may not approve shared `github.io` addresses.
3. Apply in AdSense. When approved, put your publisher ID in `adsense_client` in `_config.yml`. The script then loads on every page.
4. Create ad units in AdSense and paste each unit's **slot ID** into the `{% include ad-slot.html slot="..." %}` lines (the layouts and articles already have slots placed). AdSense will also give you an `ads.txt` line to put in a file called `ads.txt` at the repo root.
5. If you expect visitors from the EU/UK, add a cookie-consent banner.

Premium ad networks need much more traffic than AdSense, so treat affiliate links as your main income at first.

## Keep it accurate

Travel facts expire. Put a reminder to re-check visa rules, prices and opening hours every few months, bump `last_updated`, and keep the sources list current. Accurate, dated guides are what earn trust (and search rankings).
