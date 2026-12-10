# BUILD-PROMPT.md — Ivan Bodywork website

> **Before running (Brandon):**
> 1. Make an empty folder (e.g. `ivan-bodywork-site/`), save this file in it as `BUILD-PROMPT.md`, and run `git init`.
> 2. Put Ivan's original photos and videos in `assets/raw/`. Use the files from his phone or camera, not Instagram downloads. Mark which ones show clients, and confirm each of those clients agreed to appear on the website.
> 3. Fill in every `[FILL]` in Part 3. If you leave a line as `[FILL]`, the agent lists it as open and never makes it up.
> 4. Start Claude Code in the folder and say: "Read BUILD-PROMPT.md and run it." It works on Opus or Fable at max effort.
>
> It stops three times: after the brand brief and page plan, after the homepage, and before launch. Nothing goes live until you say so.

## 1. Task Context

You are a senior full-stack engineer and web designer building a complete, ready-to-hand-off website for Ivan, an appointment-only bodywork and massage practitioner in Chicago. New clients should find him in search, current clients should book in two taps, and Ivan should own and run every piece of it without Brandon.

## 2. Tone Context

Build it like Ivan's own Instagram turned into a website: warm, cinematic and personal. Underneath, it should be fast, accessible and clean under Illinois law, and documented well enough that a stranger could take it over.

## 3. Background Data

**The practice.** From Ivan's Instagram bio, @ivan.bodywork, read Dec 5, 2026:
- Display line: "Bodywork & Massage Chicago"
- "In-studio & Mobile Sessions"
- Studio: a street address in Edgewater, Chicago. Address withheld here: Ivan doesn't want it published (Dec 8, 2026).
- Prices: "1h $120 | 90min $170 | 120min 200$". On the site these are $120, $170 and $200.
- "By appointment only"
- A "REVIEWS" story highlight of client reviews.
- Posts also show:
  - client perks
  - gift certificates
  - sports massage
  - assisted stretching
  - outdoor sessions on a portable table
  - a graduation photo with a diploma: Estelle Medical Academy, Skokie, Illinois, Massage Therapist (600 Hours), dated July 14, 2026 (legible in Brandon's Dec 5 screenshot)

**Brand cues from his feed.** These are starting points, not a spec. Take the exact colors and type from Ivan's original files.
- **Photography:** dark, warm, cinematic interiors lit by candles and an amber light bar; bright daylight sessions outdoors by water and trees; candid hands-on shots of Ivan at work in black or grey tees.
- **Type on his posts:**
  - classical serif capitals in cream or gold ("WHO AM I FOR YOUR BODY?", "A MOMENT JUST FOR YOU", "TIME TO BECOME A LITTLE MORE CULTURED")
  - a softer serif in warm beige ("A place that feels like a warm hug")
  - a bold condensed red ("CLIENT PERKS")
  - a red serif ("Sports massage")
- **Palette:** near-black and charcoal, candle amber, cream and gold, deep forest green (the gift certificate post), and a signal red used sparingly.
- **Voice:** warm, personal, a little playful, confident.
- **Not his brand:** Instagram's own dark interface. Ignore it.

**Facts from Brandon and Ivan.** A line still showing `[FILL]` is unconfirmed. Never fill one in yourself.
- Name to show: IVAN.BODYWORK, for now (Ivan's answers, Dec 8, 2026). He is still deciding on the branding. Whether a business is registered under a name: [FILL]. Google Business Profile requires the real name. "Bodywork & Massage Chicago" is a keyword phrase, so it's a tagline unless it's the registered business name.
- Illinois massage therapist license number: 227.034792. Licensed Massage Therapist, IDFPR. Name on the license: Ivan Perevezentsev. Expires 12/31/2026, so confirm he renewed before launch. Source: Ivan's license image, Dec 5, 2026. The image shows his home address; never put that image or address in the repo or on the site.
- Address shown publicly: not the full address (Ivan's answers, Dec 8, 2026). Show "Edgewater, near Loyola University". No map and no Directions link. Still open: [FILL: how a client gets the address once an appointment is set]. His Instagram bio showed the street address as of Dec 5, 2026. Address withheld here.
- Mobile sessions, Ivan's terms (his text, Dec 5, 2026): he travels to a client when they book multiple sessions or two massages for two people. The booking should total at least 3 hours of massage, preferably 3 to 3.5, with Uber transportation covered by the clients. His example: two people each booking 90 minutes makes a 3-hour booking. One or two hours at a client's location only if travel time and transportation costs are covered separately. He wants these conditions stated clearly on the site. Per Brandon, Dec 5, 2026, pending Ivan's confirmation: the client pays two Uber fares at cost, one there and one back; Ivan travels from Edgewater and will go anywhere; he also charges for the time and effort of going mobile. Ivan's answers of Dec 8, 2026 replace the Dec 5 terms: a 2-hour minimum with taxi or Uber covered by the client plus a travel fee of $20 or more; or a 3-hour minimum with only the Uber covered. Two or three people can split the total time; his example is three people sharing three hours, one hour each. He brings everything: a professional massage table, clean sheets and linens, massage oils, facial massage creams, facial cleansers, towels and all other supplies. The client provides a suitable space. Still open: [FILL: what a mobile booking costs, what moves the travel fee above $20, any distance limit]
- Services, Ivan's own list (his text, Dec 5, 2026): therapeutic massage; Swedish massage; deep tissue massage; three different types of sports massage; Hawaiian Lomi Lomi massage; Spanish massage; traditional Russian massage; stretching techniques; hot stone therapy; three types of facial massage; cupping therapy; anti-cellulite massage; lymphatic drainage massage. In his words: "I combine different techniques depending on your preferences and what your body needs." Ivan's answers of Dec 8, 2026: the three sports types are oil-free myofascial massage, deep tissue sports massage and pre-competition sports massage; the three facial types are classic facial massage, lifting facial massage and myofascial facial massage (oil-free); $120/$170/$200 is the price for every technique, and techniques can be combined. Also Dec 8: he doesn't want a description per technique. He wants a simple site with a few main massage categories and a focus on the overall experience and his personal approach. Later on Dec 8 he set the categories himself. Therapeutic massage: Russian classical massage, deep tissue massage, cupping therapy, stretching and lymphatic massage. A separate relaxation massage category: Swedish massage, Spanish massage, hot stone therapy and Lomi Lomi. He named sports massage as a category in the same message and didn't mention facial massage, which stays as the fourth. Still open: [FILL: which category anti-cellulite massage goes in, or whether it comes off the site]
- About text: Ivan's own, sent Dec 8, 2026, kept word for word in `content/site.ts`. From it: over 4 years of professional experience; trained in Russia and worked at a luxury spa hotel there; 9 more months of education in the United States before the Illinois license.
- Hours: every day, 8 AM to 10 PM, and every appointment is scheduled in advance (Ivan's answers, Dec 8, 2026).
- Phone: 929-796-5855, text messages only. He doesn't take calls, because they interrupt his sessions (Dec 8, 2026). Email: [FILL: he will add one later]
- Cancellation: no cancellation fee for now; he appreciates advance notice (Dec 8, 2026). He gave no late-arrival or no-show terms.
- Gift certificates (Dec 8, 2026): personalized and digital. Each carries the recipient's name, the massage duration and "the massage experience". The buyer pays by Zelle or cash, Ivan prepares the certificate and sends it by email or text, and the recipient contacts him to schedule. Still open: [FILL: what "the massage experience" on the certificate means, whether the price equals the session price, whether certificates expire]
- Payment (Dec 8, 2026): cash and Zelle, cash preferred. Still open: [FILL: whether he takes Cash App]
- Booking today (Dec 8, 2026): clients contact him on Instagram, on Facebook or by text, and he arranges the appointment directly. He has no online booking page. Still open: [FILL: his Facebook page link]
- Arrival (Dec 8, 2026): free street parking around the building, usually easy to find. The client texts about five minutes out, and he comes downstairs to meet them at the building entrance.
- Client perks: extra minutes for a client who reposts his "CLIENT PERKS" post to their Instagram Story (his Sept 26, 2026 caption). Still open: [FILL: how many minutes, any other perks, whether perks go on the site]
- Reviews for the site: [FILL: verbatim reviews the clients agreed to publish, with first name and last initial]
- His captions, for voice. Four so far, transcribed from Brandon's Dec 5, 2026 screenshots of @ivan.bodywork; a slash marks a line break. Still open: [FILL: one to six more]
  - Sept 26, 2026: "CONDITIONS😉 / To receive your extra minutes, simply repost this post to your Instagram Story. / Your massage comes with perks. Get more🫠🍀"
  - July 24, 2026: "Officially: Licensed Massage Therapist. 😎 / It was an incredibly difficult and challenging journey, but I made it. / American education ✔️ / American diploma ✔️ / American license ✔️"
  - Jan 16, 2026: "WHO AM I FOR YOUR BODY? / ✨ It's been a long and incredibly exciting journey! / I'm truly passionate about massage and get immense joy from learning and working with the body. / So much has happened over the past three years 🥰: / • Completed several courses with honors / • Opened my own studio together with my sister / • Was invited to work at a top hotel in Russia's premier resort / • Learned a lot while working there / Now, I'm studying the American massage system, integrating it into my techniques, and upgrading my skills. / If you're looking for a massage therapist — invite me, and you'll experience what quality massage truly feels like! 💆‍♂️✨"
  - About Dec 2, 2026: "Sports massage and deep tissue massage don't necessarily have to be rough, aggressive, or fast. / They require skill, precision, and a deep understanding of the human body. It's thoughtful, focused work that demands the therapist's full attention, knowledge, and mastery of refined techniques. / A good massage therapist doesn't just use strength — they use their brain, experience, and precise movements."
- Domain: ivanbodywork.com. Brandon bought it on Dec 8, 2026. The site's address is https://ivanbodywork.com, with www redirecting to it. The registrar is Namecheap. The nameservers are InMotion's (ns1.inmotionhosting.com, ns2.inmotionhosting.com), so DNS records are edited in Brandon's cPanel. Still open: [FILL: whose Namecheap account and email the domain sits under]
- Hosting: Brandon's cPanel account on an InMotion Hosting VPS, his decision of Dec 8, 2026. The site went live there that evening. It replaces Cloudflare Pages in the stack below and the Cloudflare steps in the launch checklist. No analytics script: any visit count comes from the server's own log. The certificate is Let's Encrypt through cPanel's AutoSSL, and on this server it only renews while the nameservers stay at InMotion.
- Booking tool: Cal.com on its free plan, Brandon's choice of Dec 8, 2026, in place of the Google Calendar booking page in the stack below. Clients request a time and Ivan accepts or declines. Pending Ivan's OK. His booking link, set up Dec 9, 2026: https://cal.com/ivanbodywork/session, one link for 60, 90 and 120 minutes.
- Google plan for booking: [FILL: free personal account, or which paid plan]
- Google Business Profile: [FILL: link if one exists, or "none"]

**Booking: Google Calendar appointment schedules.** Verified Dec 5, 2026 on support.google.com/calendar/answer/16287038:
- A personal Google account, or Workspace Business Starter, gets a single booking page.
- Some features need a paid plan: Google One Premium, Google AI Pro or Ultra, Workspace Individual, or Business Standard/Plus and up. They are:
  - more than one appointment schedule
  - automatic email reminders
  - checking availability across several calendars
- Two features need Workspace Individual or Business Standard and up, and aren't included in Google One or AI plans:
  - taking payments
  - email verification of people who book
- Three session lengths, studio versus mobile, reminders and deposits all point to a paid plan. Before you design the booking flow, check in Ivan's account what one schedule can actually hold.
- The site embeds the booking page Google provides. It never rebuilds booking.

**Illinois law.** From the Massage Licensing Act, 225 ILCS 57, read Dec 5, 2026:
- **§30:** only people regulated under the Act may use "massage", "massage therapy" or "massage therapist" in advertising.
- **§50:** advertising massage services without a valid license is a misdemeanor. A massage therapist "shall include the current license number issued by the Department on all advertisements".
- The Act lists a scheduled repeal date of January 1, 2027. Confirm its status before launch, and show the license number either way.

**Stack and hosting**
- **Framework:** Next.js (current stable, App Router), TypeScript and Tailwind, built as a static export (`output: 'export'`). No database and no server.
- **Hosting:** Cloudflare Pages on its free tier, in an account Ivan owns, with the domain registered and DNS hosted in that same account. The reasons:
  - The site is static and needs no server.
  - Vercel's Hobby plan is meant for personal, non-commercial projects, so a business site there means Pro at $20 per seat per month.
  - One Cloudflare account holds the domain, DNS, hosting and analytics, which makes the hand-off simpler.
  - Before connecting it, confirm Cloudflare's free-plan terms allow a business site.
- **Analytics:** Cloudflare Web Analytics, which sets no cookies.
- **Search tools:** Google Search Console and Bing Webmaster Tools.
- **Content:** every fact, price, service, FAQ, review and link lives in one typed file, `content/site.ts`. Pages read from it. There's no CMS in v1.

## 4. Detailed Task Description and Rules

### Phase 0: set up

1. Read `LESSONS.md` in the repo and `~/.claude/LESSONS.md`. Create the repo's file if it's missing. Treat every line as a rule.
2. If a frontend-design skill is available, load it before any design work.
3. Inventory `assets/raw/`: count the photos and videos, note their resolution, and list which show clients. A visible face or tattoo counts as showing a client. Leave out any client photo without confirmed permission.
4. List every open `[FILL]` and keep going with the work that doesn't depend on them.
5. If the license line says "not licensed", stop and tell Brandon. Under §30 the site can't use "massage" in any form, and the plan changes.

### Phase 1: brand brief, keyword research, page plan. Then stop.

**1a. Brand brief** (`docs/brand-brief.md`). It covers:
- the palette, as hex values sampled from the original files
- the type pairing: a display serif and a text face, self-hosted through next/font, with their licenses
- photography rules
- voice rules, with five example lines in Ivan's voice drawn from his captions
- what the site must never look like: a spa template with stones, orchids, bamboo or stock photos

**1b. Keyword research.** This method is fixed:
- **Seeds:** build them only from what Ivan offers and where. That means his services crossed with Chicago, Edgewater, the neighborhoods nearby, and mobile.
- **Volumes:** get Google Keyword Planner volumes, US first, then the Chicago metro.
  - If the session has a browser signed in to Google Ads, run Keyword Planner there. It's for research only: never create a campaign, set a budget or enter billing. If Google Ads starts walking you through campaign setup, stop.
  - With no browser, write the seeds to `docs/keywords/seeds.txt` and stop until Brandon sends the CSV.
- **Reading the CSV:** detect its encoding and layout. Keyword Planner exports have come as UTF-16, tab-separated, with title rows above the header. A range like `10–100` counts as measurable; a dash or 0 doesn't. Never turn a range into a single number.
- **The gate:** cut every term with no volume. A page exists only for a term that has volume and a real offering behind it.
- **No doorway pages:** no page per suburb or neighborhood with the name swapped in. A page about his mobile service area is fine if it has real substance.

**1c. Page plan** (`docs/plan.md`, with one checkbox per page):
- For each page: its target term, the volume as reported, the offering behind it, the URL and its purpose. Then list each term you cut and why.
- Expected core pages:
  - Home
  - Book
  - Services (a single page, or one page per service only where volume earns it)
  - Mobile sessions, if the volume is there
  - About
  - Gift certificates
  - FAQ
  - Policies
  - Privacy
- For each page, what you still need from Ivan.

Stop. Brandon approves the brief and the plan.

### Phase 2: homepage. Then stop.

Build only the homepage, fully responsive, with real photos and real copy. No placeholder text. Take screenshots at 390 px and 1440 px wide, then stop for Brandon's approval before building anything else.

- Ivan is the brand. Real photos of him working carry the page: big images, short copy.
- Booking is always one tap away: a sticky "Book" button on mobile, and a booking call to action above the fold on every page.
- A short, muted hero video loop from his candlelit footage is welcome, with these limits:
  - aim for under about 3 MB
  - the poster image is the LCP element
  - `playsinline muted loop`
  - visitors who prefer reduced motion get a still image instead
- Dark and warm, but every text color meets WCAG 2.2 AA contrast against its real background: 4.5:1 for body text, 3:1 for large text.
- Keep motion subtle.

### Phase 3: build the rest

- **Approved pages:** build every page in the approved plan from `content/site.ts`.
- **Booking page:**
  - Google's embed of Ivan's booking page, as an iframe with a `title`, plus a plain link that opens it in a new tab as a fallback.
  - The policies, shown before the visitor picks a time.
  - What happens after booking: the address, what to wear, when to arrive.
- **Policies page:**
  - Cancellation and late arrival, using the `[FILL]` terms.
  - Professional standards: sessions are therapeutic only, clients are draped, and Ivan ends any session for inappropriate conduct, charged in full.
  - A health note: massage isn't medical care, and clients with medical conditions should see their doctor.
- **Gift certificates page:** explains them and sends visitors to however Ivan sells them today. Online sales only if Brandon approves a payment provider.
- **Contact:**
  - Phone (tap to call or text), email and Instagram.
  - No contact form in v1. Booking handles appointments, and a form brings spam and needs a server.
- **Map:** a Google Maps embed, only if the full address is public.
- **License number:** in the footer of every page, and on the Booking and About pages (§50).
- **Images:**
  - Pre-generate responsive AVIF and WebP sizes at build time with sharp, because a static export can't use Next's image optimizer.
  - Set explicit widths and heights, and lazy-load everything below the fold.
  - Raw files never deploy.
- **Instagram:** no live feed embed, because Meta tokens expire and would break after the hand-off. Link to his profile instead.

**SEO technical base**
- **One host:** pick apex or www, redirect the other with a Cloudflare redirect rule, and serve everything over HTTPS.
- **Every page gets:**
  - a unique title of 60 characters or fewer
  - a meta description of 155 characters or fewer
  - one H1
  - a canonical tag
  - Open Graph and Twitter tags, with a 1200×630 image cut from a real photo
- **robots.txt:** allows every public page, including to OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot and Google-Extended, and points to the sitemap. Never Disallow a noindex page.
- **sitemap.xml:** generated at build time from the route list. Give a lastmod only where it's real, such as the git commit date if the build has history; otherwise leave it out. Never stamp the build time.
- **Structured data:** use only fields the site can back up.
  - LocalBusiness, or its closest schema.org subtype. As far as I know there's no massage-specific type, so check. Include name, address (only if public), geo, phone, hours, priceRange, areaServed for mobile sessions, and sameAs pointing to his Instagram.
  - Service and Offer for each session length, with its price.
  - FAQPage, only where the FAQ is visible on the page.
  - BreadcrumbList on inner pages.
  - No aggregateRating or Review markup built from reviews he picked himself.
- **No JavaScript needed:** every page must be readable without it. A static export gives you this, but verify it.

**Content rules**
- Every fact comes from Part 3 or from Ivan. When one is missing, put `[NEEDS IVAN]` in the draft and add it to `docs/plan.md`. It never ships.
- Never invent reviews, testimonials, client names, numbers, credentials, awards or years in practice. Reviews are quoted word for word, with first name and last initial, and only with the client's OK.
- No medical claims. Never say a session "treats", "cures" or "heals" a condition, and don't use diagnosis words. Describe what the session involves and who it's for.
- Write in Ivan's voice, taken from his captions, in short sentences.
- Banned words and patterns:
  - "not just X, but Y"
  - lists of three for rhythm
  - chains of em dashes
  - "elevate", "seamless", "unparalleled", "peace of mind", "look no further", "rest assured", "top-notch", "state-of-the-art", "your trusted partner"
  - "oasis", "sanctuary", "journey", "melt away", "pamper", "indulge", "rejuvenate"
  - emoji in body copy
- Every word and image must read as professional therapeutic work. Nothing on the site can read as anything else.
- No health history is collected anywhere, on the site or in the booking form. Booking questions cover logistics only: session length, studio or mobile, and the location for mobile sessions.

### Phase 4: verify

- **Build checks:** `npx tsc --noEmit`, `npm run lint` and `npm run build` all pass with no errors.
  - When one fails, read only the first error, fix its root cause and re-run.
  - After three failed attempts, stop and report.
  - Never reach for `any`, `@ts-ignore`, disabled lint rules or deleted tests.
- **Lighthouse,** on mobile, for every page: Performance 90 or higher, Accessibility 100, Best Practices 95 or higher, SEO 100. Record the numbers.
- **Accessibility:** axe or an equivalent reports zero violations, and the whole booking flow works by keyboard alone.
- **Links and markup:**
  - Every link works, including tel, sms and mailto.
  - There are no 404s.
  - Every JSON-LD block parses.
  - Every sitemap URL returns 200.
  - Every noindex page carries noindex.
- **Booking:**
  - The embed loads at iPhone Safari and Android Chrome widths.
  - Make one test booking, with Ivan's OK, and cancel it afterwards. It lands on his real calendar.
- **Leftovers:** the license number shows on every page, and no `[NEEDS IVAN]`, `[FILL]` or placeholder text remains anywhere in the build output.
- **Screenshots:** every page at 390 px and 1440 px wide, for Brandon.

### Phase 5: launch checklist and hand-off. Then stop.

Write these steps; don't do them. They're for Brandon and Ivan.

**`docs/launch-checklist.md`, in order:**
1. **Ivan's accounts first.** He needs a Google account for the business (booking page, Business Profile, Search Console) and a Cloudflare account. Both are in his name, with his email, and two-factor on his phone. Brandon is added as a member, never as owner.
2. **Domain.** Register it in Ivan's Cloudflare account, on his card, with auto-renew on.
3. **Repo.** Transfer the GitHub repo to Ivan's account, or to an organization he owns. Brandon can stay on as a collaborator.
4. **Cloudflare Pages.**
   - Connect the repo, and take the build command and output folder from the README.
   - Add the custom domain and the host redirect rule.
   - Turn on Web Analytics.
   - Turn on Crawler Hints, Cloudflare's IndexNow integration. Confirm it covers the Pages site.
5. **Google appointment schedules.**
   - Set it up on the chosen plan, with one schedule per session type.
   - Add buffers, including travel time for mobile sessions.
   - Keep booking questions to logistics only, and turn on reminders.
   - Write a confirmation message with the address and arrival notes.
6. **Google Business Profile.** This is Ivan's to do, off the site.
   - The real business name.
   - Category: "Massage therapist", or the closest one available.
   - Address and service area, hours, services with prices, and photos.
   - The booking link.
   - A post every week.
7. **Search Console and Bing.** Add a Search Console Domain property, verified with a DNS TXT record in Cloudflare. Add Bing Webmaster Tools by importing from Search Console. Submit the sitemap to both.
8. **Reviews.** Ivan asks regular clients for Google reviews, using his review link. He never pays or trades for reviews.
9. **Baseline,** in `docs/baseline.md`:
   - The date, plus Search Console impressions once they show.
   - Ten AI-visibility prompts, written the way a customer would ask, mostly without his name. Run each in ChatGPT, Perplexity and Gemini, and record whether he's mentioned, whether he's linked, and which competitors are named.
   - Re-run them in 60 to 90 days. Add no new content pages before then.
10. **Instagram bio.** Link to the site and add his license number, since §50 covers all advertisements.

**The hand-off package, in `docs/`:**
- **`HANDOFF.md`**, for whoever maintains the site next. It covers:
  - every account, and what lives in it
  - where each fact on the site comes from
  - how to change prices, services, hours, the FAQ, reviews and photos: the exact file and field, and the GitHub web-editor steps (a commit redeploys the site automatically)
  - how to change availability: in Google Calendar, not on the site
  - renewal dates
  - what to do if the site goes down
  - the decisions made and why: static site, Cloudflare, no CMS, no contact form, no Instagram embed
- **`OWNER-GUIDE.md`, plus a PDF copy**, for Ivan. Plain words, two pages at most: how people book, how to change his hours, how to change a price, and who to call.
- **`README.md`**, developer notes: the stack, commands, a folder map, the content model, the image pipeline and deployment.
- **A transfer checklist** that Ivan and Brandon tick off together:
  - Ivan logs in to every account on his own devices.
  - The recovery email and phone number on each account are his.
  - Brandon's access is member-only.

Stop. Brandon reviews everything before anything launches.

### Hard rules

- Never enter passwords, create accounts, buy a domain or connect billing. Those are human steps.
- Nothing goes live without Brandon's explicit go.
- Never scrape or download from Instagram. Use the originals in `assets/raw/`.
- Change only what the approved plan names, and ask before deleting any file.
- No secrets in the repo. The static site should need none; if one turns up, stop and ask.
- Give one recommendation per decision, with the tradeoff and what would change your mind.
- If you're not sure, say so.
- Record lessons by the LESSONS.md rules, one line each: a fix that took two or more attempts, a correction from Brandon, or a surprise.

## 5. Examples

All examples are illustrative. The volumes and the voice lines below are invented.

**`content/site.ts` (excerpt):**
```ts
export const sessions = [
  { id: 'studio-60', label: '60 minutes', price: 120, where: 'studio' },
  { id: 'studio-90', label: '90 minutes', price: 170, where: 'studio' },
  { id: 'studio-120', label: '2 hours', price: 200, where: 'studio' },
] as const;
```

**Copy:**
- Good: "Sixty minutes, ninety, or two hours. Tell me what's tight when you book and we'll start there."
- Bad: "Escape to a tranquil oasis where stress melts away and you emerge rejuvenated." It's generic, uses banned words, and doesn't sound like him.
- Bad: "Relieves sciatica and fixes back pain." That's a medical claim.

**A plan entry:**
```
[ ] P3 /sports-massage-chicago
    Term: "sports massage chicago". Chicago 100–1K, US 1K–10K (as reported)
    Behind it: sports massage posts on his feed; Ivan confirms he offers it
    Needs from Ivan: what a session involves, who it's for
```

**A `HANDOFF.md` entry:**
```
Change a price → content/site.ts → sessions → price.
On GitHub: open the file, click the pencil icon, change the number, click "Commit changes".
The site updates in about two minutes.
```

## 6. Previous Context

Previous context:
- Ivan is a friend of Brandon's. Brandon (Blueframe Systems) builds the site, and Ivan owns every account and the code when it's done.
- Brandon's standing rules:
  - change only what's named
  - one recommendation, not a menu
  - name the tradeoff
  - ask before deleting
  - say "not sure" rather than guess
  - no AI-sounding copy
- Brandon's usual stack is Next.js on Vercel. This site goes on Cloudflare Pages for the cost and hand-off reasons in Part 3. If Brandon says Vercel, it goes on Pro.
- The search method comes from Brandon's other client sites: keyword research before pages, the volume-plus-real-offering gate, the technical base, proof over claims, the off-site checklist, and the 60–90 day measurement. Carry the method over, not those sites' pages or keywords.

## 7. Immediate Task Request

Run Phase 0 and Phase 1, then stop with `docs/brand-brief.md` and `docs/plan.md` for Brandon's approval, or stop earlier at the keyword CSV handoff if this session has no browser. Report what you found, what's still open, and exactly what you need from Brandon.

## 8. Think Step by Step

1. Read the LESSONS.md files, and load the design skill if there is one.
2. Inventory the assets, check permission for every client photo, and list the open `[FILL]` lines.
3. Stop if Ivan isn't licensed.
4. Sample the palette and choose the type from the original files, then write the brand brief.
5. Build seeds from what he really offers. Get volumes, or hand off the seed list and stop.
6. Gate every page on volume plus a real offering, then write the plan.
7. Stop for approval.
8. Build the homepage with real photos and copy, take screenshots, and stop.
9. Build the remaining pages from `content/site.ts`, with the booking embed, the policies, and the license number on every page.
10. Add the technical SEO: structured data, sitemap and robots.txt.
11. Verify everything: types, lint, build, Lighthouse, axe, links, schema, a test booking and screenshots.
12. Write the launch checklist and the hand-off package, then stop.
