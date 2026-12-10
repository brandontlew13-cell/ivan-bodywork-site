# Brand brief: Ivan Bodywork site

Draft for Brandon's approval, Dec 5, 2026. Nothing here ships until you approve it.

See it first: `docs/brand-brief-specimen.png` shows the hero, the phone view, the palette, the type and the closing section in one image.

Sources:
- 9 photos and 2 videos Ivan sent (compressed copies, not originals)
- 4 screenshots of his posts
- Part 3 of `BUILD-PROMPT.md`
- your reference, colonialontheweb.com/en

## The idea

One light in a dark room. His studio is black curtains, brown linen and a single orange light bar. The site is that room: a black page his photos dissolve into, cream type, and one orange light. The light is the Book button and one vertical line beside the headline. Nothing else on the page is orange.

The skeleton and the plain talk come from the Colonial site. The look is Ivan's.

## What carries over from Colonial

Carries over:
- a real photo or clip in the hero, with a two-line headline and the second line in an accent color
- a short lead and two actions (Book, Text)
- a small status pill ("By appointment only")
- a strip of four hard facts under the hero: license, session lengths and prices, studio, mobile
- big real photos with two-word captions
- services as a two-column list, one line each, split by hairlines
- reviews word for word, a short FAQ in his voice
- a giant closing line with the contact details under it. Colonial has "PULL IN." Ivan's is "INVITE ME.", from his January caption.
- a bottom bar on phones: Book, Text, Directions

Stays on Colonial:
- the navy, blue and yellow palette, and the heavy Archivo headlines
- the mono caps labels. Ivan's labels are Archivo in sentence case, so the site carries two typefaces, not three. Say so if you want the mono labels back; it's a small change.
- the live open/closed status (he's appointment-only), the contact form (the prompt rules it out for v1), the interactive widgets, the 14 px rounded cards

## Palette

Sampled from his files with a script: region medians, checked by eye. Re-sample when the originals arrive; expect values to move a few points.

| Name | Hex | Sampled from | Job |
|---|---|---|---|
| Room | `#030101` | dark corner of the studio photo | page background, so studio photos have no visible edge |
| Curtain | `#1E1612` | picked between two samples: his floor in low light (`#1E160E`) and the curtain (`#261B17`) | raised surfaces, hairlines, fields |
| Linen | `#411F16` | the brown frame on his reel exports; his table drape is `#3F261E` | alternate section bands |
| Cream | `#D2C3AA` | the cream lettering on his posts | headlines and body text |
| Shade | `#A59482` | his sofa in shadow | secondary text |
| Light | `#EA5724` | brightest saturated part of the light bar's glow | the Book button, the light line, the perks label |
| Gold | `#C09556` | the gift certificate lettering | second headline line, thin rules |
| Forest | `#132211` | the gift certificate background | gift certificate page only |

Two calls worth knowing:
- Part 3 calls his light candle amber. Measured, it's orange-red: `#CC3F0C` through most of the glow, `#EA5724` at its brightest.
- His post red is `#E73223`, a few points from Light. I folded it into Light so the site has one hot color instead of two that almost match.

Contrast, WCAG 2.2, computed:

| Text | On | Ratio | Passes |
|---|---|---|---|
| Cream | Room | 12.02:1 | body |
| Cream | Curtain | 10.29:1 | body |
| Cream | Linen | 8.47:1 | body |
| Cream | Forest | 9.59:1 | body |
| Shade | Room | 7.10:1 | body |
| Shade | Curtain | 6.07:1 | body |
| Shade | Linen | 5.00:1 | body |
| Gold | Room | 7.61:1 | body |
| Gold | Linen | 5.36:1 | body |
| Gold | Forest | 6.07:1 | body |
| Light | Room | 5.84:1 | body |
| Light | Curtain | 4.99:1 | body |
| Light | Linen | 4.11:1 | large text only |
| Room | Light (button text) | 5.84:1 | body |

Rule that falls out of the table: Light never carries small text on Linen.

## Type

Two families, both SIL Open Font License 1.1. I checked the license field on the fontsource packages for each.

| Role | Face | Use |
|---|---|---|
| Display | Cinzel, variable 400 to 900 | caps only: hero and closing line at 800, section titles at 600 |
| Text | Archivo, variable weight and width | everything else: body 18/1.55, service names at 700, small print 15 |

Why Cinzel: his posts use classical serif capitals. The heavy cut holds its shape over a photo and gives the hero the punch the Colonial headline has.

Why Archivo: it's the face on the Colonial site, it reads well on black at 18 px, and its condensed black cut reproduces his CLIENT PERKS lettering without a third family.

Sizes: hero 92 px on desktop and 43 px on a phone, line height 0.96. Section titles 44 px, 30 px on a phone. Service names 21 px. Text lines stay under about 70 characters.

Rules:
- Capitals belong to Cinzel. Archivo is never set in caps, except the one perks label.
- No italics, no third family.
- Prices use tabular numerals.

Self-hosting: `next/font/local`, with the woff2 files and each `OFL.txt` committed to the repo. Cinzel's latin file is about 26 KB. Archivo is about 35 KB with weight only, about 90 KB with the width axis. Load the width axis only if perks go on the site. I chose this over `next/font/google` so the build never depends on fetching from Google. It costs one manual step if a font is ever updated.

What I passed on: Marcellus and Forum. Both are lighter and have lowercase, which suits his "warm hug" lettering, but at hero size they read as a boutique spa. If Ivan wants that softer mixed-case serif, Marcellus would take over the section titles. That makes three families, and I'd rather not.

## Photography rules

1. Two settings only: the studio in its own orange light, and daylight outdoors by the lake or trees.
2. Ivan is working in every shot with a person in it: hands on, eyes on the work. One portrait facing the camera, on About.
3. Clients are draped or clothed, with no face showing. No tattoo unless that client said yes to the website. No swimwear, no bystanders.
4. Orange light only. The magenta version of the studio stays off the site.
5. His files are tall (4:5 and 9:16). Layouts are built around tall images. Nothing gets cropped into a wide banner.
6. Studio photos sit straight on Room with no border and no rounded corners. Daylight photos fade into Room on the text side.
7. Captions are two or three plain words in sentence case: "The studio", "Hands".
8. No text baked into images, no filter beyond his own grade, no stock and no AI-made images.
9. Originals only, 2,400 px or more on the long side for anything shown large. sharp builds the AVIF and WebP sizes and strips the metadata.
10. A hero video needs real motion in it: hands working, the record turning. The 20-second studio clip he sent is a still, so it becomes a poster frame.

## Voice

What his captions sound like: first person, talking to "you". Proud of the craft. Short claims about skill over force. A wink in the small places ("CONDITIONS", "Get more").

Rules for the site:
- First person, present tense. "I", "you", "your body".
- Short sentences, one idea each.
- Say what happens in a session and who it's for. No promised results, no medical words.
- Confidence comes from craft: precise, slow, skilled. No superlatives.
- Play goes in section titles, the closing line and the perks. Never in prices or policies.
- Keep his words where they already work.
- Left on Instagram, because the prompt bans them on the site: emoji, "journey", the "doesn't just X, they Y" turn, and three-item checklists. All four appear in his captions.

Five lines in his voice, each drawn from a caption:

1. "Strength is the easy part. The work is knowing where to put it." (Dec 2 caption)
2. "Your massage comes with perks." (Sept 26 caption, word for word)
3. "Looking for a massage therapist? Invite me." (Jan 16 caption)
4. "I get real joy from this work, and I'm still studying it." (Jan 16 caption)
5. "I was already doing this work when I went back to school for 600 hours and an Illinois license." (July 24 caption and the diploma. Needs Ivan's OK on his background before it ships.)

One more, from his text to you and not a caption: "Tell me what you like and what your body needs. I'll choose the techniques."

## Never

- stones, orchids, bamboo, towels with candles, water ripples, or a lotus mark. That includes the lotus on his own gift certificate graphic.
- stock photos or AI-made images
- a white or beige wellness template, pastel gradients
- icon cards in a grid, carousels, pop-ups, chat bubbles
- star-rating widgets or review counts
- neon, magenta, anything that reads as nightlife
- Instagram's interface or an embedded feed
- emoji in body copy, exclamation marks in headlines

## Homepage layout direction

This is the plan for Phase 2. Everything is left-aligned. The light line runs down the left edge of the hero text and returns once, in the closing section.

Desktop, 1440 px:

```
+--------------------------------------------------------------+
| IVAN                              [By appointment] [ Book ]  |
|                                          +-----------------+ |
| |  WHO AM I                              |                 | |
| |  FOR YOUR BODY?                        |  tall photo,    | |
| |  Lead, two lines.                      |  fades into the | |
| |  [ Book a session ] [ Text Ivan ]      |  page at left   | |
|                                          +-----------------+ |
+--------------------------------------------------------------+
| Licensed in IL | 60/90/120 min | Edgewater studio | Mobile   |
+--------------------------------------------------------------+
```

Phone, 390 px:

```
+----------------------+
| IVAN [By appointment]|
|  tall photo          |
| | WHO AM I           |
| | FOR YOUR BODY?     |
|  Lead.               |
|  fact / fact / ...   |
+----------------------+
| Book | Text | Dir.   |  stays at the bottom
+----------------------+
```

Section order:
1. Hero
2. Facts strip
3. What I do: services list, links to Services
4. The studio: photo band
5. Mobile sessions: Linen band with the lakefront photo
6. About Ivan
7. Perks and gift certificates, if he wants them on the site
8. Reviews, once he has them with permission
9. Questions
10. "INVITE ME." with booking, contact and hours
11. Footer with the license number

Motion, as first set: one moment. The light line draws down beside the headline on load. Visitors who prefer reduced motion get it static. Nothing else moves on its own.

Motion, changed Dec 9, 2026, at Brandon's request: three things move as the page is scrolled, and still nothing moves on its own. The light line is now a bar down the left margin that fills as you go down the page. The studio photo on the home page opens from a slit. Photos drift a little inside their frames. Visitors who prefer reduced motion, or have JavaScript off, get the still pages with the first version's light line, drawn static. `docs/plan.md` has the detail under "Motion, Dec 9".

Small parts: 2 px corners on buttons and fields, 1 px Curtain hairlines, no shadows.

The headline in the specimen is the title of one of his posts. The final headline is a Phase 2 call.

## Decisions I made, and what would change them

- Hero image: the lakefront photo, because it has Ivan working and says Chicago in one frame. Studio footage with real motion in it would take the spot.
- Display face: Cinzel at 800. If it feels too heavy for him, 600 across the board is the fallback, not a different family.
- One hot color: Light covers both his light bar and his post red. If he wants the red kept apart, it goes back in as a ninth color for the perks label only.
- No mono labels: two families instead of three. Your call if the Colonial labels are part of what you like.

## Open items that touch this brief

- The wordmark text. The specimen says "IVAN"; item 1 on the ask list decides it.
- The originals, for re-sampling and for the hero.
- Whether perks go on the site (item 11). That decides the Archivo width axis.
