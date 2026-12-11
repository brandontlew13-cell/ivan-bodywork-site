# Page plan: Ivan Bodywork site

Drafted Dec 5, 2026. Approved by Brandon Dec 6, 2026.

## Status, Dec 8, 2026

Ivan answered on Dec 8. His answers are in `content/site.ts` and recorded in Part 3 of `BUILD-PROMPT.md`. The site went live at https://ivanbodywork.com on the evening of Dec 8, with interim photos and the open items below. The repo is on GitHub; Brandon commits and pushes from his Mac.

Domain: ivanbodywork.com, bought by Brandon on Dec 8. `url` in `content/site.ts` is `https://ivanbodywork.com`, which switches on the canonical links, the share image tags, the sitemap entries and the sitemap line in `robots.txt`. The registrar is Namecheap. The nameservers are InMotion's, `ns1.inmotionhosting.com` and `ns2.inmotionhosting.com`, so the DNS records are edited in Brandon's cPanel (Zone Editor), not at Namecheap.

Hosting: Brandon's cPanel, settled Dec 8, in place of Cloudflare Pages. `public/.htaccess` carries the server rules: the not-found page, one https address without www, cache times, file types and compression. The Privacy page now says visits are counted from the server's own log, because nothing else counts them. The host is an InMotion Hosting VPS that Brandon has a cPanel account on.

Booking, Dec 9: Ivan has a Cal.com account (username `ivanbodywork`) with his Google Calendar connected. His booking link is `https://cal.com/ivanbodywork/session`: one link, 60, 90 or 120 minutes, the location line "Edgewater, near Loyola University, Chicago", and his hours, every day from 8 AM to 10 PM. The link is in `bookingEmbedUrl`, so the Book page shows the calendar: in a frame from 1024px wide, and as a "Pick a time" button that opens Cal.com's own page on anything narrower (decision 8 has the reason). The "How do I book?" answer, the Privacy page and the Book page's search description follow `bookingEmbedUrl`, and go back to the by-message wording if it is set to null. Brandon uploaded this build on Dec 9, about 6:45 PM Central, and it is live. The site's copy depends on four settings on the link: Requires confirmation on, the booking form cut to a name, an email and a required phone number (no notes box, no guests), Booking page theme Dark, and start times closer together than the session length. Read from outside at 7 PM: Requires confirmation is on, Add guests is off, and starts are every 30 minutes for all three lengths, with the last 2-hour start at 8 PM. Still to do: the notes box off, the phone number required, the theme Dark. Until the notes box is off, the form asks for more than the Privacy page lists. Later the same evening Brandon added a required question to the form, "Which massage would you like?", so the Privacy page's list gained "the massage you want". That build was zipped (`ivanbodywork-site-2026-12-09-privacy.zip`) and never uploaded; the motion build below carries the same sentence and replaces it. Read from outside again at 8:40 PM: the form is saved. It asks for a name, an email and a mobile number, all required, and "Which massage would you like", required, as a list of five choices (therapeutic, sports, relaxation, facial, not sure yet). The notes box, Add guests and the reschedule reason are off, Requires confirmation is on, and the theme is Dark. That is what the Privacy page lists. A motion-heavy concept of the site was published the same evening as a private Claude artifact ("Ivan Bodywork Motion Concept"); it is not part of this repo. Brandon kept three things from it: see "Motion, Dec 9".

Footer credit, Dec 9, at Brandon's request: the last line of the footer on every page reads "WEBSITE BY BLUEFRAME SYSTEMS", with the name linked to https://blueframesystems.com/. It first read "Made by Blueframe Systems"; he changed the wording that evening, after the motion upload. The text and the address are `credit` in `content/site.ts`, written there in ordinary case, and the footer's CSS sets the capitals. It is an ordinary link that opens in a new tab and sends the referrer, so his site's visit log shows where the visit came from. Brandon uploaded the build with the new wording (`ivanbodywork-site-2026-12-09-credit.zip`) some time between the evening of Dec 9 and noon on Dec 10, and it is live. It has 118 files where the builds before it had 109. Next keeps the layout's data inside each page's data file only while that data is under 2,048 bytes gzipped, and the longer credit took it to 2,052, so each page folder gains a `__next._index.txt`. A visit asks for one more file than before, and page changes work the same.

Motion, Dec 9, at Brandon's request. He asked what a motion-heavy version would look like, saw the concept, and kept three things from it. All three move only as the page is scrolled. Nothing moves on its own.
- A light bar down the left margin of every page. About a seventh of it is lit at the top of a page and all of it at the bottom, so it shows how far down you are. It takes the place of the light line beside the hero headline and beside "Invite me.", and that text moves to the left edge of the page.
- The studio photo on the home page. It starts as a slit around the light bar in the photo and opens to the whole photo while it stays on screen. From 1024px wide the whole section is held for about 1.3 screens of scrolling and the words beside it fade in about halfway. Narrower, the photo alone is held for 0.7 of a screen and the words follow it, never hidden. A window too short for that (under 640px tall when wide, under 480px when narrow) shows the section still. The home page is about 1.2 screens longer for it on a desktop and 0.7 of a screen longer on a phone.
- Photo drift. Each photo is shown 12% larger than its frame and slides up to 5.5% of its height inside the frame as the frame crosses the screen. Every photo has it except the studio photo on the home page.

How it is built: `components/Motion.tsx` measures on scroll and sets three numbers, `--lit`, `--p` and `--drift`. The last block of `app/globals.css` does the moving. That block is one `@media` rule: a screen, motion not reduced, JavaScript on. A visitor who asks for reduced motion, has JavaScript off, prints the page, or uses a browser from before late 2023 gets the still pages exactly as they were, static light line included (the JavaScript test in that rule needs Chrome 120, Firefox 113 or Safari 17). To take the motion out, remove `<Motion />` from `app/layout.tsx` and that block from the stylesheet.

One more change came with it. `<html>` now carries `data-scroll-behavior="smooth"`. Without it Next 16 leaves the stylesheet's smooth scrolling on during a page change, so a page opened from part-way down another one slid up from there and stopped a header's height short of the top. That fault was on the live site before the motion. With the motion it would have played the studio photo backwards on the way, so it is fixed in the same build.

This sets aside the brand brief's "one moment" of motion and goes past the build prompt's "keep motion subtle". It is Brandon's call. Ivan asked for a simple site and has not seen it. Brandon uploaded the build (`ivanbodywork-site-2026-12-09-motion.zip`) on Dec 9 at about 9:15 PM Central, and it is live.

How it went live, Dec 8, for `docs/launch-checklist.md` in Phase 5:
1. Brandon added `ivanbodywork.com` in cPanel as a domain with its own folder.
2. He uploaded `ivanbodywork-site.zip`, the contents of `out/`, into that folder and extracted it.
3. DNS first went in as two A records at Namecheap. The certificate could not be issued that way (see the first host note), so he set the nameservers at Namecheap to InMotion's.
4. He ran AutoSSL from cPanel, SSL/TLS Certificates, Status tab. The Let's Encrypt certificate covers `ivanbodywork.com` and `*.ivanbodywork.com`, runs to Mar 9, 2027, and renews by itself.

Host notes, found during go-live:
- Certificates. The server redirects `/.well-known/acme-challenge/` to another site's domain for every site on it, the server's own hostname included, so Let's Encrypt can't check a domain over http there. It's in the server's config and needs root to remove. Until then a certificate is only issued, and renewed, for a domain whose nameservers are InMotion's. Moving the nameservers away would break the next renewal.
- Firewall. Plain http requests with curl's default user agent get 406. Every check needs a browser user agent (`curl -A "Mozilla/5.0"`).
- Rate limit. The server answers 429 to a burst of requests from one address. A visitor's first view is 18 requests on a phone and 33 on a desktop, and a normal visit through five more pages drew no 429. Eighteen full page loads in a row did. Bulk checks pause 8 seconds between pages. On Dec 9, at 8 seconds apart, the ninth page in a row still drew 429s on two link prefetches and on nothing else.
- Cache. An nginx proxy in front of Apache answers pages from its own cache (`x-proxy-cache: HIT`) even though the pages say `no-cache`. At the Dec 9 upload the new pages showed at once, because nothing was in the cache: the first request for each page was a MISS and the next a HIT, and the Book page was still a HIT nine minutes later. A browser and curl got separate copies. The header is the one InMotion's own NGINX cache sends. InMotion's guide gives 4 hours as its stock page lifetime and names a Cache Manager in cPanel with a refresh time and a purge button; plain cPanel's figure is an hour. To confirm in Brandon's cPanel: whether Cache Manager is there, and what its refresh time says. After an upload, purge there. Seen Dec 9 at 8:52 PM Central: the home page was a MISS again, under two hours after it was last a HIT, so the cache lets go of a page in less than two hours. An address with a new query string on it (`/?fresh=1`) is a MISS and then a HIT, so it gets past the cache: that is the way to see a fresh upload before the cache lets go.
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
- The motion ("Motion, Dec 9"): he asked for a simple site. He should see it, and say if he'd rather have the still pages.
- Still unanswered from the Dec 5 list: 11, 14, 16, 17, 18, 19, 21, 23, 24, and his email. Item 18 has a date on it: the license expires Dec 31, 2026.

Open with Brandon:
- The domain's account, for the hand-off notes: whose Namecheap account and email it sits under.
- Booking: the link's settings are done (see "Booking, Dec 9"). Still to do: one test request through the live Book page that Ivan accepts and Brandon cancels (the build prompt asks for a test booking, with Ivan's OK). It will also show what the buffer does to the start times around a booked session. Email reminders in Cal.com are still to set up.
- Who has root on the VPS, to get the certificate-check redirect removed (first host note).
- A visit counter beyond the server log, yes or no (decision 10).
- The phone menu stays open after one of its links is tapped: the next page loads underneath it, and the visitor has to tap Menu again to see it. Found Dec 9 while testing the motion. It is on the live site and in the motion build, not changed, waiting on his word.
- The motion on an iPhone. It was checked in Chrome and in WebKit 26.6 on Linux, which is Safari's engine and not Safari itself. A look on a real iPhone, in Safari and from Instagram's own browser, is his.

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

Checks on the Dec 9 build with the booking link, before the upload:
- `npx tsc --noEmit`, `npm run lint` and `npm run build` pass. Titles, descriptions, canonical links, structured data and the sitemap check out on every page.
- axe reports zero violations on all nine pages at 390 and 1440 wide, with the calendar frame loaded, and nothing overflows.
- The Book page at 390, 768 and 1023 wide shows the "Pick a time" button and makes no request to Cal.com, before or after scrolling to it. At 1024 and 1440 wide it shows the frame, and the calendar fits it with no scrolling inside. With JavaScript off the page reads and the button works.
- Lighthouse on the Book page, served locally with gzip: 100/100/100/100 for a phone and for a desktop.
- After the footer credit went in, the same day: tsc, lint, build, the page verifier and axe at both widths were run again, with the same result. The credit is on all nine pages.

Checks on the live site, Dec 9, about 7 PM Central, after the upload:
- The Book, Privacy and FAQ pages carry the new wording, every page carries the footer credit, a missing page answers 404 with the not-found page, and no cookie is set by the site. No zip was left in the web folder.
- axe reports zero violations on all nine pages at 390 and 1440 wide, and nothing overflows.
- The Book page at 390 wide shows the "Pick a time" button and makes no request to Cal.com. At 1440 wide the frame loads, the calendar fits it with nothing to scroll inside, and it reads "Requires confirmation". For a visitor in light mode the calendar is white on the black page, because the theme is still on System default.
- The link itself, read as a visitor on Dec 9 about 3 PM Central: three lengths, the location line, every day from 8 AM with the last 60-minute start at 9 PM. Still wrong then: Requires confirmation was off, the form had a notes box and Add guests and no phone number, the theme followed the visitor's system, and a 2-hour session could only start every two hours.

Checks on the Dec 9 build with motion, before the upload:
- `npm run typecheck`, `npm run lint` and `npm run build` pass. Titles, descriptions, canonical links, structured data and the sitemap check out on every page. The build has the same 109 files as before, apart from renamed script and style files.
- The still pages are unchanged. With reduced motion on, and again with JavaScript off, all nine pages at 390, 820 and 1440 wide match the Dec 9 privacy build pixel for pixel.
- axe reports zero violations on all nine pages at 390 and 1440 wide, with motion on and with it reduced, and nothing overflows. On a wide screen, part-way through the studio section, the words beside the photo are still fading in and fall below the contrast floor for about 150px of scrolling. Before and after that stretch they pass.
- The studio section was measured at ten window sizes from 360x640 to 1920x1080. It holds the whole section from 1024px wide, the photo alone below that, and nothing where the window is too short. The photo and the words fit on screen in every held case.
- Keyboard: focus landing in the studio section opens the photo and shows the words at once. Tabbing from the top of the home page reaches its Book link with the words visible.
- Page changes: a link clicked at the top of a page, or 3000px down it, opens the next page at its top, at 390 and 1440 wide, with motion on and reduced. Moving between Home and About without a reload, the bar, the studio section and the drift pick up on each page.
- Turning reduced motion on while a page is open takes the bar away and brings the still layout back. Turning it off brings the motion back.
- Browsers: Chrome, and WebKit 26.6 on Linux, which is Safari's engine. Same results in both. Not checked: Safari itself on an iPhone or a Mac, and Firefox.
- Lighthouse 13.8, served locally with gzip, as performance / accessibility / best practices / SEO: Home on a phone 98 and 99 in two runs (the build before it scored 99 twice), Home on a desktop 100/100/100/100, About on a phone 100/100/100/100, Services on a phone 99/100/100/100. Layout shift is 0 on all of them.
- The dev server, opened at localhost, shows no warning in the browser console.

Checks on the live site, Dec 9, about 9:30 PM Central, after the motion upload:
- The eight pages serve the motion build byte for byte, and a missing page answers 404 with the not-found page. No zip was left in the web folder.
- One visit to the home page at 1440 wide and one at 390 wide, with motion on: 33 and 18 requests on the first view, none failed, nothing in the console. The bar is there, the studio section is held (the whole section on the wide screen, the photo alone on the phone), and the bar and the photo follow the scroll from the top of the page to the bottom.

Checks on the Dec 9 build with the new credit wording, before the upload:
- `npm run typecheck`, `npm run lint` and `npm run build` pass, and so does the page verifier. The credit is on all nine pages.
- Against the motion build, with reduced motion on, all nine pages at 390, 820 and 1440 wide differ in one place only: the credit line.
- axe reports zero violations on all nine pages at 390 and 1440 wide, with motion on and with it reduced. The behaviour checks from the motion build pass again in Chrome and in WebKit.
- A visit that moves through three pages asks for the one extra page-data file, every request is answered, and no page change falls back to a full reload.

Checks on the live site, Dec 10, about noon Central, after the credit upload:
- The eight pages serve the credit build byte for byte, a missing page answers 404 with the not-found page, and no zip was left in the web folder. The new `__next._index.txt` files answer 200 as text and match the build.
- One visit to the home page at 1440 wide: 34 requests on the first view, one more than before. A link clicked from 3000px down the page opened About at its top without a full reload. One prefetch, the Book page's data file, drew a 429: the visit came straight after eleven of my own requests from the same address, which is the host's burst limit again and not the build.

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

Dec 9, late: Ivan now has a Google account under his own email, and Brandon asked what goes under it. Three things, in this order: Search Console, a Business Profile, and a Google Ads account that exists only to open Keyword Planner. Checked that evening on Google's help pages:
- Keyword Planner. Google's help says the account has to be in Expert Mode and has to have billing information entered, and one version of the page adds a campaign, which can be paused (support.google.com/google-ads/answer/9247190 and support.google.com/adwords/answer/2999770). That runs into the build prompt's rule for this step: no campaign, no budget, no billing. Not known: whether an account made without a campaign still opens Keyword Planner with no card on it. If it asks for a card, the step stops there and the choice is Brandon's. My recommendation in that case is to skip Keyword Planner and read Search Console's own search data after about a month.
- Business Profile, for a home studio with no sign outside: answer No to the storefront question, which hides the address, and list a service area (up to 20 areas). A name in capitals isn't accepted, so the profile name is "Ivan Bodywork". A website can stand in for a phone number. A verified profile can take a number for text messages under Edit profile, Contact, Chat. Verification is a video recorded inside Google's own flow, and street signs and landmarks near the building place it (support.google.com/business/answer/10514137, 3038177, 9157481, 14271705 and 16751381).
- Search Console: a Domain property, verified with a TXT record in cPanel's Zone Editor, then the sitemap. Bing Webmaster Tools imports from it.

Dec 10, noon: Brandon reports the three as done, "pretty sure". What can be seen from outside, and what can't:
- Search Console. The `google-site-verification` TXT record is in DNS, at Google's resolver and at Cloudflare's, and the SPF record beside it is untouched. On a Domain property the sitemap box wants the whole address, https://ivanbodywork.com/sitemap.xml, not just the file name. The sitemap answers 200 to Googlebot. Not visible from outside: the sitemap's status in Search Console, and whether Brandon is on the user list.
- Business Profile, made that morning. The description he was given, 696 characters, with no link and no prices because Google's rules for that field bar both: "I'm Ivan, a licensed massage therapist in Edgewater, Chicago, with over 4 years of professional experience. I work from my studio near Loyola University, by appointment only. / I offer therapeutic, sports, relaxation and facial massage. That covers deep tissue, Russian classical, Swedish, Hawaiian Lomi Lomi, lymphatic drainage, cupping, hot stone and stretching. I combine techniques depending on your preferences and what your body needs. / Sessions are 60, 90 or 120 minutes, every day from 8 AM to 10 PM. For mobile sessions of two hours or more, I come to you. Book a time on my website and I'll confirm it. I answer texts, not calls. / Licensed Massage Therapist, Illinois license 227.034792." Photos he was given: the studio, and the site's own crop of the portrait that shows only Ivan, both exported with no metadata. My advice at the storefront-photo step was to skip it, because it would show his building. The photos with a client in them wait for those clients' OK. Not known: the name and category that went in, whether "Show business address to customers" is off, and whether the verification video is done. After verification: his number for text messages under Edit profile, Contact, Chat; Brandon as Manager; the review link to his regulars.
- Bing Webmaster Tools: reported done. Nothing about it shows from outside.
- Still to do from the Dec 9 list: the Google Ads account and Keyword Planner.

Dec 10, 12:54 PM, from two screenshots Brandon sent. The Business Profile is up as "Ivan Bodywork", category Massage therapist, with a service-area map of Chicago and no address on it, and hours showing open until 10 PM. A search for the name also returns the site itself, with its title and icon. The profile shows his number, (929) 796-5855, as a phone line. It is the number on the site, where it is for texts only, so my advice was to take it out of the phone field and put it under Chat as a text-message number. Not known from the screenshots: whether the profile is verified and public, and whether the booking link is on it. Bing Webmaster Tools has ivanbodywork.com under Ivan's login. Its Keyword Research tool is free and needs no card: enter a term, pick a country, and it reports Bing impressions. If Google's Keyword Planner asks for a card, that tool is my recommended stand-in, ahead of waiting a month for Search Console. Bing's numbers are far smaller than Google's and have no city filter, so they show which terms have demand, not how much. Swapping the source changes the build prompt's fixed method, so it needs Brandon's word.

Dec 10, 1:46 PM, from two more screenshots: a search for his name in a signed-out window. The panel Google shows the public is not the profile made that morning. It is an older listing, "Ivan Mobile Bodywork", category "Wellness program": a service-area listing with no website and no reviews, and a phone number two digits off from his. So the morning's profile is not public, and Google holds two profiles for one business, which its rules treat as grounds for suspending the account. My recommendation: Ivan finds the Google account that made the older listing and adds the new account to it as an owner. The older listing is then corrected (name, category, phone, hours, website, booking link, description, photos), and the morning's duplicate is removed. If he can't get into that account, the new account asks for ownership through Google's own request. Above the results, Google's AI Overview describes him from his other listings (the sources it showed were MassageBook, Yelp and Blys) and prints a street address. The site and the Business Profile carry no address, and it is not recorded here. If it is his home, it has to be hidden on the listing it came from. I could not open those listings from here to see which one shows it.

Dec 10, 2:09 PM: Ivan's answer, relayed by Brandon. He tried to make a business account twice before and Google never verified either one, so he took them to be gone. That corrects the 1:46 PM reading: the older listing is public but was never verified, and a profile can show in search without being verified. It also means the morning's profile is probably the verified one. Google's help says that when the matching website is verified in Search Console before the profile is made, no "Get verified" step shows (support.google.com/business/answer/7105241), and Brandon verified Search Console before he made the profile and saw no such step. The recommendation is reversed: keep the morning's profile, confirm its status in the list at business.google.com/locations, and have Ivan remove both old attempts from whichever Google account he used for them. If the old panel is still public some days later, report it as a duplicate with Suggest an edit. If the morning's profile turns out to need verification after all, it is a video recorded live from his phone, at least 30 seconds and unbroken: street signs near the building, the studio and table, and something that ties him to the name on the profile, such as a permit, invoice or bill carrying that name, or the work itself on camera (support.google.com/business/answer/14271705).

Dec 10, 2:14 PM: confirmed by a screenshot of the list at business.google.com/locations under the new login. One business, "Ivan Bodywork", eleven service areas in and around Chicago, status Verified. So Search Console did verify it, with no video. What is left on the profile: Ivan removes his two old attempts from the account he made them in, his number moves from the phone field to a text line under Chat, the booking link goes on, and Brandon is added as Manager.

Dec 10, 2:31 PM: Brandon asked how to run Keyword Planner. Recommendation given: he makes the Google Ads account under Ivan's login with no campaign (Switch to Expert Mode, then Create an account without a campaign) and opens Keyword Planner. If it opens with no card, he pastes the 149 seeds into Get search volume and forecasts and exports Plan historical metrics as CSV twice, for the United States and then for the Chicago DMA region, and attaches both files, which then go in `docs/keywords/`. He is already signed in as Ivan in his own browser; having me run the export would take a second sign-in as Ivan in the built-in browser. Checked again today: Google's help page still says billing information is required (support.google.com/google-ads/answer/7337243), and two guides from 2026 describe the tool as usable with no card, so it is still not known which Ivan's account gets. If it asks for a card or a campaign, the step stops there and the Bing stand-in is Brandon's call. An account with no ad spend reports volumes as ranges, which the build prompt's gate already allows for. The export and location labels come from guides that are several years old and are not confirmed against today's screens.

Dec 10, 2:41 PM, from a phone screenshot Brandon sent: he invited Ivan's business email as an owner of the new profile, and Ivan opened the invitation on his phone, where Google is signed in to a different account, his personal one. Google's page answered that there is no invitation for that user. An invitation exists only for the address it was sent to. Recommendation given: Ivan first opens business.google.com/locations under that personal account and removes his two old attempts if they are listed there, so the verified profile never shares an account with duplicates. Then Brandon cancels the pending invitation and invites the account Ivan's phone is signed in to, as Owner, and Ivan reloads the invitation page. That puts Ivan's everyday access on his personal Google account, and the login that made the profile stays primary owner. It costs having the owner on a personal account, not the business email; the business email would need its own Google account first. A new owner can't be made primary owner or remove a profile for 7 days (support.google.com/business/answer/9272778). No email address is recorded here.

Dec 10, 3:02 PM: Brandon relays that Ivan removed his old profiles. Checked that afternoon in the built-in browser, signed out of Google: a search for "ivan bodywork" shows no business panel, only the site at the top of the results, and a search for "Ivan Mobile Bodywork" now shows an unrelated business's panel, not his. So the old listing and its wrong number no longer show. The new verified profile does not show to a signed-out search yet either; how long that takes is not known. The street address still appears in the results, from his own Instagram bio and from his Yelp, MassageBook and MapQuest listings. If it is his home, the Instagram bio, Yelp and MassageBook are his to edit; how to get MapQuest's copy removed is not known. The address is not recorded here.

Dec 10, 3:07 PM: Ivan wants the owner login to be his business email, not his personal Google account. That replaces the 2:41 PM recommendation. The pending invitation to the business email stays. Ivan makes a Google account on that address if none exists (Create account, then Use your existing email, then the code sent to that inbox; support.google.com/accounts/answer/27441), signs in as it, and accepts. Then two-step verification on his phone, per the launch checklist. It costs him switching Google accounts on his phone to manage the profile.

Dec 10, 3:16 PM: Brandon reports Ivan got the invitation on the business-email account. To confirm: People and access lists him as Owner, not under Pending. The launch checklist wants Ivan as primary owner and Brandon as Manager, never owner. If the login that made the profile is one Brandon holds, primary ownership moves to Ivan's account after the 7-day wait (from Dec 17), and that login then drops to Manager.

Dec 10, 3:21 PM: Brandon asks why the profile no longer shows when he searches "ivan bodywork". Checked signed out, in Search and in Maps ("Ivan Bodywork Chicago"): it shows in neither. The panel he saw at 12:54 PM read "You manage this Business Profile", which is the view Google gives only to an account on the profile, so it never showed the profile was public. Google's help says a new business can take up to a month to show in results and an edit up to 3 days (support.google.com/business/answer/145585). Asked Brandon to read the profile's status signed in as its login, and to send a screenshot if it reads anything but Verified.

Dec 10, 3:37 PM: Ivan asked how to block a time on the booking page when a client books by Instagram. Recommendation given: connect his business Google account's calendar to Cal.com (Settings, Calendars), check it for conflicts and add bookings to it, then put each Instagram or text booking in that calendar as an event, left as Busy, for the full session length plus travel for mobile sessions. Cal.com then hides that time, and website bookings land in the same calendar. Cal.com's free plan allows unlimited calendar connections (cal.com/pricing). It costs giving Cal.com access to that calendar, and the business account on his phone's calendar app. If he already keeps his schedule in another calendar, connect that one instead. Nothing on the site changes.

Dec 10, 4:27 PM: Brandon said to build the after-session follow-ups, a Blueframe system for Ivan. It is a separate app, `ivan-followups`, delivered as a zip with its own README; nothing on the site changed. Cal.com posts booking events to it; each morning it emails a client once, after their first session it sees, asking for a Google review; reminders to book again stay off until there is a postal address (CAN-SPAM treats them as commercial email); Ivan gets a summary on Mondays; every client email carries an unsubscribe link. It stores name, email and session times only. Stack: Next.js on Vercel, Postgres from Neon through Vercel's Storage tab, email through Resend. Neon rather than Supabase because Supabase's free plan pauses a project with too little database activity in a week, and this one makes a few queries a day; the code takes any Postgres address. Checked: types, lint, 33 tests (12 of them against a real Postgres), a fresh install from the zip, and every route over HTTP against a local build, including Cal.com's ping, bad signatures, the daily and weekly jobs run twice, and both ways to unsubscribe. From Cal.com's source: for an event that needs confirmation, BOOKING_CREATED fires when Ivan confirms, not when the client asks, and MEETING_ENDED is set at confirmation and dropped on a cancel or move; the app takes MEETING_ENDED as "the session happened". Brandon's Vercel team plan isn't known; the Hobby plan's terms limit it to non-commercial use. Before live: Ivan approves the email wording, and the site's Privacy page gets a paragraph on these emails (not written yet; needs Brandon's go).

Dec 10, 6:33 PM: Brandon is creating the database at neon.com directly, not through Vercel's Storage tab. Advised AWS US East 1 (N. Virginia), beside Vercel's default function region (iad1), over the Ohio default. Found and fixed before he deployed: Neon's console strings carry channel_binding=require, and postgres.js 3.4 passes that to the server, which refuses the connection (reproduced locally). The app now drops it from both addresses, and the migration now runs in one transaction with a transaction-level lock, so it is safe over a pooled address too. Retested: 35 tests, two migrations at once, the whole HTTP check with a Neon-style address. Delivered as ivan-followups-neon-fix.zip.

Dec 10, 7:16 PM: the follow-up app is live at ivan-followups.vercel.app (Brandon's Vercel team, GitHub repo ivan-followups, branch master). The 7:16 deploy's build log says `migrate: applied 001_init.sql`; a page that reads the database answers 200, the webhook refuses unsigned posts (401), and the cron routes refuse callers without the secret. The 6:55 deploy had no database address; that was fixed by setting both Neon strings for Production and redeploying. Left: the Cal.com webhook (address, the four triggers, the new secret, ping test), then Resend, test mode, Ivan's approval of the wording, and the Privacy page paragraph.

Dec 10, 7:22 PM: Brandon created the Cal.com webhook. Not confirmed from here that its ping passed (the app logs nothing for a ping, and Vercel's request metrics aren't available on this team). The first proof is a row in `bookings` after Ivan confirms a booking, or after one of his already-confirmed sessions ends: Cal.com schedules Meeting Ended for upcoming bookings when the webhook is created.

Dec 10, 7:33 PM: Brandon asked to finish it and be able to test it himself. The sending code was already built; what he lacked was a test that doesn't wait on a real session. Added `POST /api/test` (same secret as the crons, refused in live mode): it makes up a session for TEST_TO that ended at 9 PM last night, runs the real morning job and the Monday summary, then deletes the made-up session, so it can be run any number of times. 38 tests pass; checked over HTTP against a local build in log mode (twice) and live mode (refused). Delivered as ivan-followups-try-it.zip. His steps: TEST_TO and REVIEW_URL in Vercel, push, run the curl in log mode; then Resend and test mode for real emails.

Dec 10, 7:55 PM: the trial passed on production in log mode: review logged 1, digest logged 1, rebook off (no REBOOK_WEEKS or POSTAL_ADDRESS), so TEST_TO, REVIEW_URL and DIGEST_TO are set and the jobs and database work there. His first run returned 404 because the push that added the route was queued behind a redeploy he had started (one build ran at a time) and the old build was still serving; the route went live at 7:53 PM. Resend's records for ivanbodywork.com already resolve in public DNS: the DKIM key at resend._domainkey, `send` as a CNAME to Resend Forge's return-path host, and DMARC at p=none. His next steps: confirm the domain reads Verified in Resend, create a sending-only API key, set RESEND_API_KEY, MAIL_FROM and REPLY_TO, switch SEND_MODE to test, redeploy, rerun the trial; two emails should reach TEST_TO. It stays in test mode until Ivan approves the wording, REVIEW_URL is his real review link and the Privacy page has its paragraph.

Dec 10, 8:03 PM: Brandon already put a Resend API key in Vercel earlier. Keep it rather than make a new one. If Resend lists it as Full access, edit it to Sending access restricted to ivanbodywork.com: Resend allows editing a key's permission and domain in its dashboard, so the value in Vercel stays the same. If another app uses that same key, leave it and give this app its own Sending access key instead.

Dec 10, 8:04 PM: Brandon asked whether hello@ivanbodywork.com needs an alias. It doesn't: Resend sends from any address at a verified domain without that address existing anywhere (resend.com/docs/knowledge-base/how-do-I-create-an-email-address-or-sender-in-resend). Replies go to REPLY_TO and bounces to the return path on `send`. The root domain has no MX record, so mail typed to hello@ by hand doesn't reach Ivan; nothing publishes that address, so it stays that way until Ivan wants to use it.

Dec 10, 8:09 PM: trial in test mode after Brandon's 8:08 redeploy: review sent 1, digest sent 1, so Resend accepted both for TEST_TO, and at 8:10 PM Brandon reported both arrived. His checks: inbox and not spam, sender reads Ivan, Reply fills in Ivan's Yahoo, the unsubscribe link works, and Gmail's Show original reads PASS for SPF, DKIM and DMARC. Then he forwards the review email to Ivan to approve the wording.

Dec 10, 8:12 PM: Brandon answered "YUUUUUP all is good" to the five Gmail checks and to the offer to write the Privacy paragraph. Added a section, "After your session", to the Privacy page, shown while bookingEmbedUrl is set: Cal.com also sends each booking to the follow-up system, which keeps name, email, session times and a note of what it sent, runs on Vercel, stores with Neon and sends through Resend; it emails once, the morning after the first session booked on the site, to ask for a Google review, sends nothing else, and the email has an unsubscribe link. The "Nothing else" line under Booking and messages now names that one email. Checked: types, lint, build; apart from the new build id only the Privacy page changed. Delivered as ivanbodywork-site-2026-12-10-privacy.zip; content/site.ts synced to the Mac. Recommendation: Ivan reads this section with the review email, and once he OKs both, the zip goes up and SEND_MODE goes to live the same day. If reminders to book again are switched on later, this section changes first.

Dec 10, 8:17 PM: Brandon asked what to change in Vercel to go live. Two variables, then a redeploy: SEND_MODE=live, and REVIEW_URL set to Ivan's own review link (Business Profile, Read reviews, Get more reviews, Copy), opened in a private window first because the profile isn't public yet and it isn't known whether the form opens before then. MAIL_FROM, REPLY_TO and DIGEST_TO are already his; TEST_TO and CRON_SECRET stay. The first live morning also emails clients whose sessions ended in the past three days, since test mode sent theirs only to Brandon. In live mode /api/test refuses to run.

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
11. Motion. Settled Dec 9 by Brandon: the light bar, the studio photo opening and the photo drift, described under "Motion, Dec 9". The tradeoff: the brand brief's one moment of motion is gone, the home page is longer by the stretch that holds the studio photo, and while the words beside that photo fade in on a wide screen they are dim for about 150px of scrolling. Ivan not wanting it would change my mind, and so would phone visitors leaving before the booking sections. It comes out by removing one component and one block of CSS.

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
