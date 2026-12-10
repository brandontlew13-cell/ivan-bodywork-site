# Page plan: Ivan Bodywork site

Drafted Dec 5, 2026. Approved by Brandon Dec 6, 2026.

## Status, Dec 8, 2026

Ivan answered on Dec 8. His answers are in `content/site.ts` and recorded in Part 3 of `BUILD-PROMPT.md`. The site went live at https://ivanbodywork.com on the evening of Dec 8, with interim photos and the open items below. The repo is on GitHub; Brandon commits and pushes from his Mac.

Domain: ivanbodywork.com, bought by Brandon on Dec 8. `url` in `content/site.ts` is `https://ivanbodywork.com`, which switches on the canonical links, the share image tags, the sitemap entries and the sitemap line in `robots.txt`. The registrar is Namecheap. The nameservers are InMotion's, `ns1.inmotionhosting.com` and `ns2.inmotionhosting.com`, so the DNS records are edited in Brandon's cPanel (Zone Editor), not at Namecheap.

Hosting: Brandon's cPanel, settled Dec 8, in place of Cloudflare Pages. `public/.htaccess` carries the server rules: the not-found page, one https address without www, cache times, file types and compression. The Privacy page now says visits are counted from the server's own log, because nothing else counts them. The host is an InMotion Hosting VPS that Brandon has a cPanel account on.

Booking, Dec 9: Ivan has a Cal.com account (username `ivanbodywork`) with his Google Calendar connected. His booking link is `https://cal.com/ivanbodywork/session`: one link, 60, 90 or 120 minutes, the location line "Edgewater, near Loyola University, Chicago", and his hours, every day from 8 AM to 10 PM. The link is in `bookingEmbedUrl`, so the Book page shows the calendar: in a frame from 1024px wide, and as a "Pick a time" button that opens Cal.com's own page on anything narrower (decision 8 has the reason). The "How do I book?" answer, the Privacy page and the Book page's search description follow `bookingEmbedUrl`, and go back to the by-message wording if it is set to null. This build is not uploaded yet. Before it is, the link needs four settings in Cal.com, because the site's copy depends on them: Requires confirmation on, the booking form cut to a name, an email and a required phone number (no notes box, no guests), Booking page theme Dark, and the time-slot interval at 60 minutes.

Footer credit, Dec 9, at Brandon's request: the last line of the footer on every page reads "Made by Blueframe Systems" and links to https://blueframesystems.com. The text and the address are `credit` in `content/site.ts`. It is an ordinary link that opens in a new tab and sends the referrer, so his site's visit log shows where the visit came from.

How it went live, Dec 8, for `docs/launch-checklist.md` in Phase 5:
1. Brandon added `ivanbodywork.com` in cPanel as a domain with its own folder.
2. He uploaded `ivanbodywork-site.zip`, the contents of `out/`, into that folder and extracted it.
3. DNS first went in as two A records at Namecheap. The certificate could not be issued that way (see the first host note), so he set the nameservers at Namecheap to InMotion's.
4. He ran AutoSSL from cPanel, SSL/TLS Certificates, Status tab. The Let's Encrypt certificate covers `ivanbodywork.com` and `*.ivanbodywork.com`, runs to Mar 9, 2027, and renews by itself.

Host notes, found during go-live:
- Certificates. The server redirects `/.well-known/acme-challenge/` to another site's domain for every site on it, the server's own hostname included, so Let's Encrypt can't check a domain over http there. It's in the server's config and needs root to remove. Until then a certificate is only issued, and renewed, for a domain whose nameservers are InMotion's. Moving the nameservers away would break the next renewal.
- Firewall. Plain http requests with curl's default user agent get 406. Every check needs a browser user agent (`curl -A "Mozilla/5.0"`).
- Rate limit. The server answers 429 to a burst of requests from one address. A visitor's first view is 18 requests on a phone and 33 on a desktop, and a normal visit through five more pages drew no 429. Eighteen full page loads in a row did. Bulk checks pause 8 seconds between pages.
- Cache. An nginx proxy in front of Apache answers pages from its own cache (`x-proxy-cache: HIT`) even though the pages say `no-cache`. To confirm at the next upload: how long it keeps a page, and how to clear it from cPanel.
- The same site also answers at `ivanbodywork.com.madebybrandon.co`, the internal name cPanel gives the folder. The canonical links point at the real address.

What his answers changed:
- Name: IVAN.BODYWORK, for now. It's the wordmark, the page titles and the name search engines get.
- Location: "Edgewater, near Loyola University". No street address anywhere, no map, no Directions link.
- Hours: every day, 8 AM to 10 PM, booked in advance.
- Phone: (929) 796-5855, text only. The site links it as a text message and never as a call, and leaves it out of the structured data.
- Booking: by text or Instagram. He has no online booking page. The Book page shows both, then prices, policies and arrival details. The calendar code is still there, switched off. Changed Dec 9: see "Booking, Dec 9" above.
- Mobile: two-hour minimum. Two to three hours is his Uber plus a travel fee from $20. Three hours or more is his Uber only. Two or three people can split a booking. He brings everything.
- Services: he asked for a simple site with a few main categories and no line per technique. Later on Dec 8 he set the categories himself. The site shows four, each with its styles in one quiet line: therapeutic (Russian classical, deep tissue, cupping, stretching, lymphatic drainage), sports (his three types), relaxation (Swedish, Spanish, hot stone, Lomi Lomi) and facial (his three types). One "Also" line holds anti-cellulite massage, which he hasn't placed. `docs/services-draft.md` is withdrawn.
- Cancellation: no fee; tell him early.
- Payment: cash or Zelle, cash preferred.
- Gift certificates: P5 is built.
- About: his own text, sent Dec 8, is on the page word for word. The homepage shows its first and third paragraphs. The line I had written is removed. The license block stays, because his text doesn't carry the number. This answers item 22. His text uses "journey" and two lists of three, which the build prompt's copy rules ban; they're left as he wrote them.

Open with Ivan:
- Anti-cellulite massage: which category it goes in, or whether it comes off. It's the one name from his Dec 5 list that his Dec 8 categories leave out. He also didn't mention facial massage; it stays as the fourth category unless he says otherwise.
- Mobile: what a mobile booking costs, and what moves the travel fee above $20.
- Gift certificates: what "the massage experience" on a certificate means, whether a certificate costs the same as the session, whether they expire.
- Cash App: yes or no.
- His Facebook page link, since he books there too.
- How a client gets the address once an appointment is set.
- Booking link: the gap he wants between sessions and the shortest notice he takes. Both go in the link's Limits & buffers tab in Cal.com. Also whether Cal.com's emails are enough for him to see a request, or he wants its phone app.
- Still unanswered from the Dec 5 list: 11, 14, 16, 17, 18, 19, 21, 23, 24, and his email. Item 18 has a date on it: the license expires Dec 31, 2026.

Open with Brandon:
- The domain's account, for the hand-off notes: whose Namecheap account and email it sits under.
- Booking: the four Cal.com settings under "Booking, Dec 9", then the upload, then one test request through the live Book page that Ivan accepts and Brandon cancels (the build prompt asks for a test booking, with Ivan's OK). Email reminders in Cal.com are still to set up.
- Who has root on the VPS, to get the certificate-check redirect removed (first host note).
- A visit counter beyond the server log, yes or no (decision 10).

Checks on this build, which has interim photos:
- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
- axe reports zero violations on all nine pages at 390 and 1440 wide.
- Every page reads with JavaScript off. The header holds the longer name from 320 to 1440 wide.
- With the domain set, every page but the not-found page carries its canonical link and share image, the sitemap lists eight pages, and `robots.txt` names the sitemap.
- Served from Apache 2.4.58 with `public/.htaccess`: http and www redirect to the one https address in a single hop, a missing page answers 404 with the not-found page, pages and page data revalidate, fingerprinted files cache for a year, photos for a week, AVIF, WebP and WOFF2 go out with the right type, text is gzipped, folder listings are off, and moving between pages works without errors.
- Lighthouse, mobile, as performance / accessibility / best practices / SEO: Home 99/100/100/100, Services 99/100/100/100, About 99/100/100/100, FAQ 98/100/100/100, Policies 99/100/100/100, Privacy 96/100/100/100, Gift certificates 98/100/100/100, Book 100/100/100/100. Measured before the domain and the server rules.

Checks on the live site, Dec 8, about 10:45 PM Central:
- The certificate is valid for the bare domain and for www. TLS 1.0 and 1.1 are refused. Pages come over HTTP/2.
- `http://`, `http://www.` and `https://www.` each reach `https://ivanbodywork.com` in one redirect. All eight pages answer 200 with the right canonical link and the license number. A missing page answers 404 with the not-found page. `/.htaccess` and `/img/` answer 403.
- `robots.txt` and the sitemap are served, and all eight sitemap addresses answer 200. The share image answers 200 as a JPEG.
- Cache headers, file types and gzip match the Apache test above. No cookie is set.
- Googlebot, Bingbot, Facebook and Instagram, iMessage, WhatsApp, Slack, LinkedIn and Applebot user agents all get 200 on the home page. Googlebot, Facebook and WhatsApp also get 200 on the share image, `robots.txt` and the sitemap.
- axe reports zero violations on all nine pages at 390 and 1440 wide, and nothing overflows.
- A replayed visit, home then five more pages by clicking, moves between pages without a reload and without an error, on a phone and on a desktop.
- Lighthouse 13.7, mobile, run from the cloud session: Home 100/100/100/100, Services 99/100/100/100, About 100/100/100/100, FAQ 98/100/100/100, Gift certificates 99/100/100/100, Policies 97/100/100/100, Privacy 99/100/100/100, Book 99/100/100/100.
- This is not the final Phase 4 pass. That one waits for Ivan's own photos and his open answers.

Checks on the Dec 9 build with the booking link, not uploaded yet:
- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass. Titles, descriptions, canonical links, structured data and the sitemap check out on every page.
- axe reports zero violations on all nine pages at 390 and 1440 wide, with the calendar frame loaded, and nothing overflows.
- The Book page at 390, 768 and 1023 wide shows the "Pick a time" button and makes no request to Cal.com, before or after scrolling to it. At 1024 and 1440 wide it shows the frame, and the calendar fits it with no scrolling inside. With JavaScript off the page reads and the button works.
- Lighthouse on the Book page, served locally with gzip: 100/100/100/100 for a phone and for a desktop.
- After the footer credit went in, the same day: tsc, lint, build, the page verifier and axe at both widths were run again, with the same result. The credit is on all nine pages.
- The link itself, read as a visitor on Dec 9 about 3 PM Central: three lengths, the location line, every day from 8 AM with the last 60-minute start at 9 PM. Still wrong then: Requires confirmation was off, the form had a notes box and Add guests and no phone number, the theme followed the visitor's system, and a 2-hour session could only start every two hours.

No box in the page list is ticked: every page still has something open above.

## Status, Dec 6, 2026 (earlier)

You approved the plan and the homepage. Ivan's answers aren't in, so Phase 3 is built as far as it goes without them. Nothing is live, and I haven't committed anything to git.

A box in the page list gets ticked when the page is built and nothing on it is still open. None is ticked yet.

Built:
- P1 Home. Open: 1, 2, 4, 16, 19. Reviews (17) and perks (11) aren't started.
- P2 Book. Until the booking link is in (13) it says to message him on Instagram. The calendar, the cancellation terms (9) and the after-booking details (2, 15) each appear when their value is filled in `content/site.ts`. Hours (3) and payment (12) have no place on the page yet.
- P3 Services. Technique names and the three prices. The one-line descriptions are drafts in `docs/services-draft.md`, not on the site. Open: 7, 8, 21, then 5, 6 and 20 for mobile and 11 for perks.
- P4 About. Open: 22, 1, 16.
- P6 FAQ. Nine questions, from facts already confirmed. More follow from 3, 5, 6, 8, 9, 12 and 15.
- P7 Policies. Standards and the health note. Open: 9, 23.
- P8 Privacy. Written for a site with no Meta Pixel. Open: 14.
- The not-found page, `sitemap.xml` and `robots.txt`.

Not built:
- P5 Gift certificates. Nothing to put on it until 10.

Waiting on the domain (decision 7): canonical links, the share image tags, the sitemap entries and the sitemap line in `robots.txt`. They're wired, and they switch on when `url` is set in `content/site.ts`.

Tested with stand-in values, which were then taken out: the domain, the calendar embed, cancellation terms, after-booking details, phone and email in the footer, Text and Directions in the phone bar.

Checks on this build, which has interim photos and no calendar embed:
- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
- axe reports zero violations on all eight pages at 390 and 1440 wide.
- Every page reads with JavaScript off. The booking page and the phone menu work by keyboard.
- Lighthouse, mobile, as performance / accessibility / best practices / SEO: Home 98/100/100/100, Services 96/100/100/100, About 99/100/100/100, FAQ 99/100/100/100, Policies 99/100/100/100, Privacy 96/100/100/100, Book 99/100/100/100.
- Phase 4 runs all of it again on the final photos and the real calendar.

Ivan hasn't read any page. Before launch he reads all of them. (The line "Strength is the easy part. The work is knowing where to put it." was my wording and came off the About page on Dec 8, when his own text went in.)

## The reading I took

Keyword Planner has not run. You said to ignore ads for now, and the built-in browser was signed out of Google. So no term has a measured volume.

The prompt's gate is "a page exists only for a term that has volume and a real offering behind it." With no volumes, that leaves the core pages and one Services page. Every per-service page and the mobile page wait. The 131 seeds are ready in `docs/keywords/seeds.txt` for whenever you run it.

Dec 8, late: Brandon asked to optimize the site with the keywords before the launch checklist. That still needs the volumes. The built-in browser is signed out of Google. Chrome on his Windows tower is signed in to a Google Ads account, but the account was never finished and opens on the new-campaign setup, so I stopped there, as the build prompt says. Waiting on Brandon to finish the account without a campaign (Switch to Expert Mode, then Create an account without a campaign) or to send the CSV. The seed list grew to 149: I added terms for the categories Ivan set on Dec 8 (relaxation massage, Russian classical massage, the sports and facial types) and for "near Loyola". No copy was tuned to unmeasured terms.

The not-found page he asked about is already built and live: any wrong address answers 404 with "Nothing here.", a Book a session button and a Home link.

Item numbers below point to the ask list at the bottom of this file.

## Pages

- [ ] P1 `/` Home
  - Term: none measured. Candidates: "massage therapist chicago", "massage edgewater chicago".
  - Behind it: licensed massage therapist (IL 227.034792), studio in Edgewater, 60/90/120 minutes at $120/$170/$200, mobile sessions on his terms.
  - Purpose: say who he is and what he does in one screen, and get a visitor to Book in one tap.
  - Needs from Ivan: 1 (name), 2 (address call), 4 (phone and email), 16 (original files), 19 (client OKs). Reviews (17) and perks (11) add sections later.

- [ ] P2 `/book/` Book
  - Term: none. People arrive here from every other page.
  - Behind it: his Google Calendar booking page, embedded, with a plain link as fallback.
  - Purpose: policies first, then pick a time, then what happens next (address, what to wear, when to arrive).
  - Needs from Ivan: 3 (hours), 9 (cancellation), 12 (payment and deposit), 13 (how he books today), 15 (arrival details), 2 (address). Also his Google account with the booking page set up, which is a step he does himself.

- [ ] P3 `/services/` Services
  - Term: none measured. Candidates: "deep tissue massage chicago", "sports massage chicago", "lymphatic drainage massage chicago".
  - Behind it: his own list of 13 techniques, and "I combine different techniques depending on your preferences and what your body needs."
  - Purpose: one line per technique, session lengths and prices, how he combines them. Mobile sessions and perks are sections here, not pages.
  - Needs from Ivan: 7 (the three sports and three facial types), 8 (prices per service), 21 (cupping), 5, 6 and 20 (mobile), 11 (perks), and his corrections to the one-line drafts I'll write.

- [ ] P4 `/about/` About
  - Term: none.
  - Behind it: Estelle Medical Academy in Skokie, 600 hours, 2026; Illinois license; his earlier work as he describes it.
  - Purpose: the person behind the hands. One portrait, a few sentences, the license number.
  - Needs from Ivan: 22 (background, what to name, what to leave out), 1 (name), 16 (the original of the beach portrait).

- [ ] P5 `/gift-certificates/` Gift certificates
  - Term: none measured. Candidate: "massage gift certificate chicago".
  - Behind it: he offers them (his post). How he sells them is open.
  - Purpose: explain them and send the visitor to however he sells them today. No online sales unless you approve a payment provider.
  - Needs from Ivan: 10 (how he sells them), 12 (how people pay).

- [ ] P6 `/faq/` FAQ
  - Term: none.
  - Behind it: the questions his booking, mobile and payment terms raise.
  - Purpose: answer them once, in his voice. FAQPage markup only for questions visible on the page.
  - Needs from Ivan: 3, 5, 6, 8, 9, 12, 15. No new asks; it reuses the answers above.

- [ ] P7 `/policies/` Policies
  - Term: none.
  - Behind it: cancellation and late arrival, professional standards, the health note.
  - Purpose: the terms a client agrees to by booking. Shown on Book before the calendar.
  - Needs from Ivan: 9 (cancellation terms), 23 (OK on the standards wording).

- [ ] P8 `/privacy/` Privacy
  - Term: none.
  - Behind it: the site collects nothing itself. Analytics are cookie-free. Google handles booking data.
  - Purpose: say that plainly.
  - Needs from Ivan: 14 (where his Meta ads point). If they'll point at the site and you want a Meta Pixel, this page and the analytics choice both change.

Contact is not a page. Phone, email and Instagram sit in the footer, in the closing section and in the phone bottom bar.

## Held until volumes exist

- One page per service: sports, deep tissue, lymphatic drainage, cupping, Lomi Lomi, Russian massage, assisted stretching and the rest. Each needs volume and a session he really offers.
- A mobile sessions page. Until then mobile lives on Services, Book and FAQ.

## Terms cut, and why

Nothing is cut on volume yet, because nothing is measured.

Left out of the seeds on purpose:
- couples massage: he works alone, so two people means one session after the other
- hotel, in-room and outcall terms: they read as something other than therapeutic work
- "best" and "cheap": claims the site can't back up
- suburb names: he has no stated area beyond "anywhere"
- condition terms like sciatica or back pain: medical claims
- every neighborhood crossed with every technique: that's a doorway-page pattern

## Decisions waiting on you

1. Keyword Planner: sign the built-in browser in to Google Ads and I run it, or leave it skipped. I'd run it before Phase 3, since it decides the per-service pages. Skipping costs nothing until then.
2. Address: if the studio is his home, show "Edgewater" and send the address after booking. That costs the map embed. His bio already shows the street address, so he may not mind. Settled Dec 8: Ivan doesn't want the full address published. The site says "Edgewater, near Loyola University".
3. Mobile booking: text to arrange, with the calendar embed kept for studio sessions. A 3-hour booking for two people at a client's address isn't a calendar slot. It costs Ivan one manual step per mobile booking. A paid Google plan with a second schedule would change my mind. Settled Dec 8: all booking is by message.
4. Google plan: not sure a free account's single booking page can hold three session lengths. The prompt says to check in Ivan's account before designing the flow, and that's still the right move. Only matters if decision 8 goes to a calendar.
5. Meta Pixel: only if his ads will point at the site. Default is no Pixel and no cookies.
6. Where the build runs: connect the repo folder to this chat, or run Phase 2 on from Claude Code inside it. Settled Dec 6: the folder is connected. Builds and checks run in the cloud session, and the source files are written back to the folder.
7. Domain: still open. Settled Dec 8: ivanbodywork.com. The site's address is the bare domain, `https://ivanbodywork.com`, and `www` redirects to it. It's shorter and it matches the name. A host that can't serve a bare domain would change my mind; cPanel and Cloudflare both can. DNS: I first chose A records at Namecheap, to keep DNS in the account that owns the domain. That was reversed the same night: this server can only get a certificate for a domain on InMotion's nameservers (see the host notes in Status). If the server's redirect of the certificate-check path is removed, A records at Namecheap work again.
8. Booking: the build prompt calls for an embedded Google Calendar booking page. Ivan books by text, Instagram and Facebook, and takes no calls. I built the Book page around messages, because that's how he works today and it needs nothing set up. It costs him the back-and-forth on every booking, and a visitor at midnight can't lock in a time. If he wants clients to pick a time themselves, he sets up the Google page and its link goes into `bookingEmbedUrl`. Dec 8, late: Brandon is asking Ivan about it. From Google's help pages, read that day: a free Google account gets one booking page, a page has one appointment length, and more pages take a paid Google plan. His three lengths then mean one two-hour page that asks which length, or a paid plan with a page per length. The booking page shows the Google account's name and photo, so it belongs in the account he made for the business, with no street address in it. Settled Dec 8, late, pending Ivan's yes: Cal.com on its free plan, in place of Google Calendar. Brandon wanted Ivan to choose his times and clients to request appointments. Cal.com's "Requires confirmation" holds each booking as a request until he accepts, one link offers 60, 90 and 120 minutes, and it never asks for a business address. It costs text reminders and an Instagram Book button: reminders and approvals go by email. Ivan wanting texts or card payments would change my mind, toward Square Appointments' free plan, which has the same accept-or-decline step but is built around a business address. A Cal.com booking page can be shown in the Book page's frame as it is (checked Dec 8: it sends no header that forbids framing). When the link exists: it goes into `bookingEmbedUrl`, and the Privacy page's booking section and the how-to-book answers change with it. Dec 9: Brandon is setting up the Cal.com account. Its profile picture is `assets/booking/ivan-booking-profile.jpg`: `assets/raw/portrait.jpg` cut to the box 340, 5, 756, 421 (only Ivan and the sky) and enlarged to 800 by 800. It is not part of the site build. Redo it from his original photo. Dec 9, later: the link exists and is in `bookingEmbedUrl`. Tested in the built Book page. From 1024px wide the calendar fits the 52rem frame with nothing to scroll inside it. Narrower than that, Cal.com switches to its phone layout, which runs 1,130 to 1,320px tall, so a visitor would be scrolling a box inside the page. Below 1024px the page therefore shows a "Pick a time" button that opens the calendar on Cal.com's own page, and the frame, hidden and lazy, never loads. It costs a phone visitor one tap and a page that isn't the site's. Brandon wanting the calendar inside the page on a phone would change my mind, toward Cal.com's embed script, which resizes the frame to its content but runs their script on the Book page. The frame is plain: no Cal.com script on the site, and the site's own pages still set no cookies. Inside the frame Cal.com set two cookies when checked (Cloudflare's `__cf_bm`, and `uid` once a time is picked), and the Privacy page says so. Cal.com's booking pages carry `noindex`, so they don't compete with the site in search. The site is dark, so the link's Booking page theme is set to Dark; left on System default, a visitor in light mode gets a white calendar on a black page.
9. The street address: `BUILD-PROMPT.md` records the address from his Instagram bio, twice. He now says he doesn't want it published. Redact both mentions, or keep them and keep the repo private. Settled Dec 8: both mentions are removed, before any commit.
10. Hosting and counting visits. Settled Dec 8: Brandon's cPanel. I left out any analytics script, so the server's own log is the only count, and the Privacy page says so. It costs per-page numbers that leave out bots. Brandon wanting those numbers would change my mind: the Cloudflare Web Analytics snippet runs on any host, and the Privacy line changes back with it.

## What blocks what

- Phase 2, the homepage: items 1, 2, 4 and 16, plus the repo folder. Built Dec 6 without them, on the facts already confirmed. Those four still change what it shows.
- Phase 3, the other pages: everything else on the list, plus Ivan's Google booking page. Built Dec 6 as far as it goes; see Status.
- Before launch: item 18 (license renewed past 12/31/2026), and a re-read of sections 30 and 50 of the Massage Therapy Practice Act as amended by Public Act 104-0796. The Act itself now runs to January 1, 2032. The re-read is done, Dec 8, from the Public Act on ilga.gov, and the site needs no change. Section 50 still requires the license number on all advertisements, and the number is on every page. Section 30 now also reserves "LMT" and "MT" for licensees, which Ivan is. Section 32 is about his practice and not the site: the license is displayed where he works, and a client can ask to see it with a photo ID. This is my reading of the text, not legal advice.

## Ask list sent to Ivan, Dec 5, 2026

Ask
1. Name on the site, and whether there's a registered business
2. Studio address: full address, or neighborhood with the address sent after booking
3. Days and hours
4. Phone (texts?) and email for the site
5. Mobile: the charge for travel time, and when it applies
6. Mobile: what he brings, what the client has ready
7. Which three sports massage types, which three facial types
8. Whether every service is $120/$170/$200
9. Cancellation, late arrival, no-shows
10. Gift certificates: how he sells them
11. Client perks: how many minutes, any others
12. How clients pay, any deposit
13. How people book today; Google Business Profile or domain
14. Where his Meta ads send people
15. Arrival details: buzzer, parking, what to wear, how early

Send
16. Original files of the keeper photos and clips
17. Three to six reviews, word for word, with each client's OK and first name plus last initial

Confirm
18. License renewed before Dec 31, with the new expiry
19. Every client pictured agreed to be on a website
20. Mobile terms: 3 hours minimum or two people, both Uber fares at cost, travels anywhere
21. Cupping is covered under his Illinois license
22. Background for About: what to name, what to leave out, how long he has practiced
23. Policies wording: therapeutic only, draped, session ends for inappropriate conduct and is charged in full
24. License number in his Instagram bio and on his ads

Answered Dec 8: 1 (the name; not whether a business is registered), 2, 3, 4 (phone; email comes later), 5, 6, 7, 8, 9 (cancellation; nothing on late arrival or no-shows), 10, 12, 13 (how he books; not Google Business Profile or domain), 15 (parking and arrival), 20.

Next to send
25. Withdrawn Dec 8. Ivan doesn't want a line per technique.
26. Every page, for him to read before launch
27. The follow-up questions under "Open with Ivan" in the status section
