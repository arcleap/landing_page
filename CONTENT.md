# ArcLeap AI — Public Content Spec

**Status:** Stealth staging page, Swiss × hairline · production publication requires Jin’s approval of the exact SHA
**Updated:** 2026-12-02
**Authority:** `_ARCLEAP — Source of Truth.md` public positioning; this page follows Jin’s 2026-12-02 direction

The page stays deliberately high level and says nothing concrete: no method, product, sector, data, partners, customers, pricing, or fundraising. On 2026-12-02 Jin asked for a line in the spirit of "by human, for human, via AI" and picked design H from the hero candidates, with his own edits.

## Page structure

One screen:

1. Hero with Fig. 01
2. What we believe
3. Footer

## Navigation

- ArcLeap AI wordmark → `#top`
- Median Signal → `https://jinmiao.ai/signals` (the common picture everyone sees, named against the belief "The truest signal lives in the wild"; Jin, 2026-12-02)
- Beliefs → `#beliefs` (hidden on phones)
- Contact → `mailto:contact@arcleap.ai`
- Light/dark theme button (light by default)

## 00 Hero

- Frame: `● CURRENTLY IN STEALTH` alone, top left (Jin removed the `ARCLEAP AI` label there on 2026-12-02; no section numbers anywhere on the page)
- Above the H1: `BY PEOPLE · FOR PEOPLE · THROUGH AI`
- H1: **The human layer of AI** in racing green, Poppins Light, with "AI" in Medium; no full stop. Each of its two lines stays on one line at every width.
- Body: **Founded in Silicon Valley. We’re working on what comes next.** Say "Founded in Silicon Valley" once; no "US company" (Jin, 2026-12-02).
- **Get in touch** → `mailto:contact@arcleap.ai`, with `contact@arcleap.ai` shown beside it
- Fig. 01: sixteen people around a circle, AI at the centre, dashed lines to three of them. While the pointer is over it, the ring ticks clockwise one person a second, like a clock; it stops where it is when the pointer leaves, and doesn't move under reduced motion. Caption: `PEOPLE ALL THE WAY AROUND`.

## What we believe

Three beliefs, each a small line drawing and a one-line headline, with no numbers and no explanation lines (Jin, 2026-12-02):

1. **The truest signal lives in the wild.** (people outdoors, a green dot over one of them)
2. **People are the final judge.** (a row of people, lines up to one green node)
3. **Every change lands on someone.** (a green dot dropping onto one person, ripples at their feet)

Every headline fits on one line at every screen width: its size follows its column's width and it never wraps. Three columns from 1100px up, stacked below. Keep beliefs general: nothing here may say what ArcLeap is building.

## Type and color

Brand system (team.arcleap.ai/p/brand-system): Poppins throughout (titles light 300, text regular 400, short lead words medium 500, never bold). Racing green `#0B4430` for what is ours: logo and wordmark, titles, the Get in touch button. Ink `#1A1F1D`, text `#424946`, muted `#69716D`, hairlines `#E1E6E3`. People are outlined pictograms with a pale racing-green fill (`#E2E9E6`) and a ground ring; the world is drawn in greys. The brand's body red, mind blue and P² tangerine stay off this page: each means one thing the page doesn't show.

## Footer

- Left: `© <year> ArcLeap AI, Inc. · Silicon Valley, California` (place added by Jin on 2026-12-02; stacks on two lines on phones). Right: `Founded by Jin Miao`.
- No founder biographies, portraits, hiring copy, request form, or public uploads.

## Copy in this revision

Staging revision of 2026-12-02, pending Jin’s approval: the one-screen page above replaces the hero, Direction ("Built for people."), Any world ("1 cm to 1 km.") and Contact sections. The earlier notes below are history.

Staging proposal of 2026-10-27, pending Jin’s approval. The headline and hero body come from Jin’s positioning line; “Built for people.” and its paragraph from the trailer’s opening; “1 cm to 1 km.” from the trailer’s scale scene; the contact question follows the new direction. “Currently in stealth” and “Get in touch” are unchanged. Nothing else from the trailer goes on the page.

Staging revision of 2026-11-06, pending Jin’s approval. Visitors read “predicts how people respond” as surveys or chatbot personas, so the hero body and the Direction paragraph now say what people physically do (“move”, “physically do”, “feel”) and name a product, a space and a robot as examples of a change (examples in one sentence, not sections). The Direction paragraph also says what others model (what people say and choose), inside the existing sentence. The meta description names the three examples (“ArcLeap AI predicts how people will move and feel when their world changes: a new product, a new space or a robot at their side.”); the title keeps “The human layer of any world”, and the link-preview image follows the hero. Write it plainly: no “not X, but Y” contrasts and no “no this, no that” lists.

## Private room (`/room`)

A locked page for the demos and the investor deck. Jin plays the demos live in pitches and on video calls, and may give the passcode to investors to read the deck; it then opens the demos too. The room isn't linked from the site, indexed, or cached. One passcode unlocks it for 30 days on that browser; videos are unlisted YouTube embeds. The passcode, video IDs, and signing key live only in Vercel environment variables (`ROOM_SECRET`, `ROOM_PASSCODE`, `ROOM_VIDEOS`; format in `lib/room.ts`), because this repo is public.

- Locked: **Private.** “This page is locked.”
- Unlocked: **Demos.** with **Deck** and **PDF** links and the videos, marked Confidential.
- Deck: Jin's investor deck at `/room/deck` (HTML) and `/room/deck.pdf`. Its source of truth is the vault (`VC & Fundraising/BPs/ArcLeap AI — Investor Deck (YYYY-MM-DD).html` and `.pdf`); content changes happen there, not here. Only AES-256-GCM ciphertext is committed (`content/private/*.enc`); the server checks the passcode session, then decrypts with `ROOM_DECK_KEY` (format in `lib/deck.ts`). Signed-out requests get a redirect to `/room` and no deck bytes. The deck opens light whatever the system setting, with the site's light/dark switch added to its top bar as it's served; the choice is shared with the rest of arcleap.ai. To refresh it: `node scripts/room-deck.mjs <deck.html> <deck.pdf>`, commit the two `.enc` files, deploy.
- Each video resizes by dragging its corner handle, from 320px up to the window's size; double-click resets. Sizes are remembered in that browser.
- Investor links: `arcleap.ai/room/<id>` redirects (307) to the DocSend link `docsend.com/view/s/<id>` (`next.config.ts`; ids are 16 lowercase letters and digits). DocSend can't be shown in a frame, so the visitor ends up on docsend.com. Jin keeps one DocSend link per VC firm in the Space for the round, with an email required (not verified), downloads off and an expiry, and sends the arcleap.ai form of it; there's no room passcode on these. DocSend asks for the email, plays the trailer, and records who watched; Jin reads that on DocSend. Which link went to which firm is never stored here.

## Metadata

- Title: `ArcLeap AI — The Human Layer of AI`
- Description: “ArcLeap AI: by people, for people, through AI. Founded in Silicon Valley, currently in stealth.”
- Link-preview image: the frame (`FOUNDED IN SILICON VALLEY · CURRENTLY IN STEALTH`), the by / for / through line and the H1.
- Canonical: `https://arcleap.ai/`
- Preview adds `noindex, nofollow` metadata and `X-Robots-Tag: noindex, nofollow, noarchive`.

## Never publish

- “Crystal ball”
- “World model” in the headline or subheadline
- Absolute claims such as “predicts the future,” “prove,” or “guarantee”
- Competitors, method details, named data partners, active studies, customers, pricing, or fundraising
- Retired engineering-agent, fixture, marketplace, consumer, or delivery-guarantee directions

## Release gate

Production remains unchanged until Jin approves the exact protected Preview candidate.
