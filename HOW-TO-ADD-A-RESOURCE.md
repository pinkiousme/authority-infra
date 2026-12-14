> **Changed December 15, 2026.** The hub is now a plain page: add a card in `resources/index.html`. `resources.json` no longer feeds it. Lead magnets live at short paths like `/signals-guide`, are built in `pipelind-content-studio/engine`, and each new path goes in the security-header rule in `vercel.json`. The steps below describe the retired system.

# How to add a new free resource (lead magnet)

Every free resource lives in its own folder under `resources/`, and the hub at pipelind.com/resources lists it automatically from one file: `resources/resources.json`. You never edit the hub page itself.

## The short version (paste this to Claude)

Open a Claude session with this repo connected, attach your resource file (zip, PDF, skill, template) and paste:

> Add a new free resource to my Pipelind site, repo pinkiousme/authority-infra.
> 1. Read HOW-TO-ADD-A-RESOURCE.md and follow it exactly.
> 2. Resource: [one line on what it is and who it's for]. Download file: attached.
> 3. Copy resources/_template to resources/[short-slug], fill every [BRACKETED] part with real copy from the resource, put the download file in that folder, and remove the noindex robots line.
> 4. Add the entry to resources/resources.json with "status": "live".
> 5. Remove any other brand's name from the download file and the page, invent no numbers, results or testimonials, and keep the Calendly links opening in a new tab.
> 6. Test the page and the hub on desktop and mobile, then show me screenshots before you push to main.

## What Claude (or you) does, step by step

1. **Pick a slug.** Short, lowercase, hyphens only, e.g. `linkedin-post-kit`. The page will live at `pipelind.com/resources/linkedin-post-kit`.
2. **Copy the template.** Duplicate `resources/_template` and rename the copy to the slug.
3. **Fill the page.** In the new `index.html`, replace every `[BRACKETED]` part, including `[SLUG]` in the booking links and `[STEP: ...]` on the funnel (this tags bookings by resource in Calendly). Delete the `<meta name="robots" content="noindex, nofollow">` line and the template comment.
4. **Add the download.** Put the file (e.g. `linkedin-post-kit.zip`) in the same folder. Point both download buttons at the full path, e.g. `/resources/linkedin-post-kit/linkedin-post-kit.zip`. Always use full paths starting with `/resources/` for files and images: the site drops trailing slashes, so a short relative link would look in the wrong folder.
5. **List it in the hub.** Add one block to `resources/resources.json`:

```json
{
  "slug": "linkedin-post-kit",
  "title": "The LinkedIn post kit",
  "summary": "One sentence on what the reader gets.",
  "category": "LinkedIn",
  "format": "Claude skill",
  "minutes": 6,
  "published": "2026-12-05",
  "status": "live"
}
```

   Separate blocks with a comma. `status` must be `live` to appear; use `draft` to hide it. Newest `published` date shows first. Topic filters appear automatically once there are two or more categories.
6. **Make it findable.** Add a `<url>` line in `sitemap.xml`, a line in `llms.txt`, and a matching card in `resources/index.html`, so crawlers that skip JavaScript still see it.
7. **Push to `main`.** Vercel deploys in about a minute. Open the hub and the new page on your phone and check the download and booking buttons.

## Shared parts you never need to edit per page
- **The funnel diagram** is one component in `assets/funnel.js`. Every page shows it with `<pl-funnel></pl-funnel>`. On a resource page, set `here="step1"` to `here="step7"` to show "You are here" on the method step the resource belongs to (the no-pitch DM kit uses `step6`, Personalization Studio). The diagram carries its own booking button; set `cta="resource-[slug]-funnel"` so Calendly shows which page it came from. Change the text or motion in that one file and every page updates.
- **The contents list, reading progress bar, "keep reading" cards and mobile booking button** are automatic. Give every `h2` in the article an `id` and a short `data-short` label and they appear in the contents list.
- **Motion graphics** live in `assets/motion.js`. Add `data-viz="steps"`, `"count"`, `"run"` or `"record"` to an element and it animates on scroll (see the homepage and /methodology for examples). Realistic LinkedIn conversations are built with the same chat markup used in the homepage hero.
- **Design rule:** best reading experience and UI/UX come before brand colours. Keep long text on the light background and use the dark panels for the funnel and calls to action.

## Who the resources are for
Founders and Managing Partners of fractional firms with 2 to 15 partners who want more founder conversations without waiting for referrals. Every resource should help with at least one of the four areas in the pipeline check: Reach, Signal, Note, Rhythm.

## Rules for every resource
- Only publish material you own or have written permission to share.
- No invented results, numbers or testimonials.
- Every page ends with the free trial (`https://www.pipelind.com/#start`).
