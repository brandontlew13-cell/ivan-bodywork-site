// Every fact, price, service, question and link on the site lives in this file.
// Pages read from it. Change a value here and the site follows.
//
// Where the facts come from: Part 3 of BUILD-PROMPT.md, which records Ivan's
// Instagram bio, his license, and his own messages. "His answers of Dec 8"
// means the answers he sent on Dec 8, 2026. A line marked "Open" is waiting on
// Ivan; the status section at the top of docs/plan.md lists what is still open.
//
// Who is speaking: Ivan, in the first person, on every page. A line marked
// "His words" is his and is not edited. Every other line states a fact from
// the record, and its reason where the record gives one. A fact is said where
// a visitor needs it; only the Questions page repeats what other pages say.

export const site = {
  /**
   * The wordmark and the business name. His choice for now (answers of Dec 8).
   * In the copy the person is still "Ivan".
   */
  name: "IVAN.BODYWORK",
  /** From his Instagram bio. */
  tagline: "Bodywork and massage, Chicago",
  /** Browser tab and search result title. Keep it at 60 characters or fewer. */
  title: "IVAN.BODYWORK | Massage Therapist in Edgewater, Chicago",
  /** Search result description. Keep it at 155 characters or fewer. */
  description:
    "Licensed massage therapist in Edgewater, Chicago. Studio sessions of 60, 90 or 120 minutes and mobile sessions by arrangement. By appointment only.",
  license: {
    state: "Illinois",
    title: "Licensed Massage Therapist",
    /** Illinois law puts this number on every advertisement, so it is on every page. */
    number: "227.034792",
  },
  studio: {
    neighborhood: "Edgewater",
    city: "Chicago",
    /**
     * How the site says where the studio is. The street address is not
     * published: his choice (answers of Dec 8). Never add it to this file.
     */
    place: "Edgewater, near Loyola University",
  },
  /** His answers of Dec 8: every day, 8 AM to 10 PM, booked in advance. */
  hours: {
    /**
     * For use inside a sentence: "every day from 8 AM to 10 PM". The spaces
     * inside each time are non-breaking, so a line never ends on the number.
     */
    range: "8\u00a0AM to 10\u00a0PM",
    /** The same hours in 24-hour time, for search engines. */
    opens: "08:00",
    closes: "22:00",
  },
  /**
   * The site's address, with no slash at the end. Brandon bought the domain on
   * Dec 8, 2026. The bare domain is the address, and www redirects to it at the
   * host. Set to null, the pages carry no canonical link or share image, and
   * the sitemap is empty.
   */
  url: "https://ivanbodywork.com" as string | null,
  /** Where every Book button points. */
  bookingPath: "/book/",
  /**
   * His booking link on Cal.com, set up Dec 9, 2026 under his own account: one
   * link, three lengths, and every request waits for his approval. The copy
   * says "I confirm each request", so the link has to stay on "Requires
   * confirmation". With a link here the Book page shows the calendar in a
   * frame. Set to null, the Book page sends people to Text and Instagram, and
   * the Questions page, the Privacy page, the mobile terms and the Book page's
   * search description go back to their by-message wording on their own.
   */
  bookingEmbedUrl: "https://cal.com/ivanbodywork/session" as string | null,
  instagram: {
    handle: "ivan.bodywork",
    url: "https://www.instagram.com/ivan.bodywork/",
  },
  /**
   * Text only: he doesn't take calls (answers of Dec 8). The site links this
   * number as a text message and never as a call, and prints it nowhere
   * outside that link: a bare number in a sentence is a number a phone
   * offers to call.
   * Write it the way it should read, like "(312) 555-0100".
   */
  phone: "(929) 796-5855" as string | null,
  /** His rule and his reason, shown beside the number. */
  phoneNote:
    "Text only, please. Calls interrupt my sessions, so I don’t take them.",
  /** Open: he will add an email later. Once set, the footer shows it. */
  email: null as string | null,
  /** The street address is not published, so this stays null: no Directions action and no map. */
  directionsUrl: null as string | null,
  /**
   * His answers of Dec 8: cash and Zelle, cash preferred. It says what he
   * takes and nothing about what he doesn't. Open: whether he also takes
   * Cash App. Its "I" keeps to the next word (\u00a0), so the price note on
   * the Book page never ends a line on it.
   */
  payment: "I\u00a0take cash or Zelle and prefer cash.",
};

/**
 * His answers of Dec 8: the price is the same for every technique. The
 * longest session is "120 minutes" everywhere, as in his bio and on his
 * booking link. The lengths are also written by hand in four search
 * descriptions (site.description, and the metaDescription of services, gift
 * and book), and the three prices in the services one. Change them with these.
 */
export const sessions = [
  { id: "studio-60", label: "60 minutes", price: 120 },
  { id: "studio-90", label: "90 minutes", price: 170 },
  { id: "studio-120", label: "120 minutes", price: 200 },
] as const;

/**
 * What he offers. Every name is his (messages of Dec 5 and Dec 8, 2026).
 * The therapeutic and relaxation groups are his, item for item: on Dec 8 he
 * said what goes under therapeutic massage and asked for a separate
 * relaxation massage group. He named sports massage as a category in the same
 * message. He didn't mention facial massage, so it stays as it was. He asked
 * for no description per technique, so each group is its name and its styles.
 * Open (item 21): confirm cupping before launch.
 */
export const techniqueGroups = [
  {
    title: "Therapeutic massage",
    styles:
      "Russian classical massage, deep tissue massage, cupping therapy, stretching and lymphatic drainage massage",
  },
  {
    title: "Sports massage",
    styles: "Oil-free myofascial, deep tissue sports and pre-competition massage",
  },
  {
    title: "Relaxation massage",
    styles:
      "Swedish massage, Spanish massage, hot stone therapy and Hawaiian Lomi Lomi",
  },
  {
    title: "Facial massage",
    styles: "Classic, lifting and oil-free myofascial facial massage",
  },
] as const;

/**
 * The one name from his Dec 5 list that his Dec 8 groups leave out.
 * Open: Ivan says which group anti-cellulite massage goes in, or that it comes off.
 */
export const alsoOffered = "I also do anti-cellulite massage.";

/**
 * Ivan's own About text, sent Dec 8, 2026. It is word for word: change it only
 * on his say, and use a paragraph whole or not at all. The About page shows
 * all five.
 */
export const aboutText = [
  "Hi! I’m Ivan, a licensed massage therapist based in Chicago with over 4 years of professional experience.",
  "My journey began in Russia, where I received extensive professional training and worked at one of the country’s most prestigious luxury spa hotels, serving high-profile guests, including well-known Russian celebrities and performers.",
  "I specialize in combining different massage techniques to create a personalized experience for every client. To me, massage is an art of touch, where knowledge, care, and professionalism come together.",
  "After moving to the United States, I completed an additional 9 months of professional education and successfully passed the challenging state licensing examination, earning my Illinois State Massage Therapy License.",
  "Whether you need muscle recovery, tension relief, or simply time to relax, I’d be happy to welcome you!",
];

/**
 * "60, 90 or 120 minutes", built from the sessions above. It reads the number
 * off each label, so a label that is not "N minutes" stops the build.
 */
const lengths = (() => {
  const minutes = sessions.map(
    (session) => /^(\d+) minutes$/.exec(session.label)?.[1],
  );
  if (minutes.includes(undefined)) {
    throw new Error(
      'content/site.ts: every session label has to read "N minutes". If one changes, rewrite `lengths` and the search descriptions that list the lengths.',
    );
  }
  return `${minutes.slice(0, -1).join(", ")} or ${minutes[minutes.length - 1]} minutes`;
})();

/**
 * The terms of a session, written once. The Policies page prints each group
 * under its title. Above the calendar the Book page shows only the terms that
 * can cost a client money, with a link to the rest. A sentence here that
 * starts with "I" joins it to the next word with a non-breaking space
 * (\u00a0), so no line ends on a lone "I".
 * Open (item 23): Ivan confirms this wording, the conduct sentence most of all.
 */
const standards = {
  title: "Professional standards",
  draped: "Sessions are therapeutic only, and you are draped throughout.",
  /** The standard that can cost a client money, so the Book page shows it too. */
  conduct:
    "I\u00a0end any session for inappropriate conduct, and that session is charged in full.",
};

const health = {
  title: "Your health",
  text: "Massage is not medical care, so if you have a medical condition, talk to your doctor before you book.",
};

/**
 * His answers of Dec 8: no cancellation fee for now, and he appreciates
 * notice. He gave no late-arrival or no-show terms. `text` goes under the
 * title on the Policies page. `inline` is the same term where no title
 * stands above it: the Book page's terms and the Questions page. Null takes
 * the term off all three pages and out of the Policies search description.
 */
const cancellation = {
  title: "If your plans change",
  text: "I\u00a0don’t charge a cancellation fee, but tell me as early as you can.",
  inline:
    "I\u00a0don’t charge a cancellation fee. If your plans change, tell me as early as you can.",
} as { title: string; text: string; inline: string } | null;

/**
 * His answers of Dec 8 on parking and on how a client is met.
 * Open: how a client gets the address, since the site doesn't show it.
 */
const arrival =
  "There is free street parking around the building, and a spot is usually easy to find. Text me when you’re about five minutes away. I’ll come downstairs and meet you at the building entrance.";

export const home = {
  hero: {
    /**
     * His words: the title of one of his posts. Shown in capitals. The break
     * after "Who am I" is fixed; on a phone the rest wraps once more.
     */
    headline: ["Who am I", "for your body?"],
    /** His words: the first paragraph of his About text answers the headline. */
    intro: aboutText[0],
    /** Where and when, from his answers of Dec 8. */
    where: `My studio is in ${site.studio.place}. I work every day from ${site.hours.range}, by appointment only.`,
  },
  sessions: {
    title: "Sessions",
    /**
     * The four kinds are his categories of Dec 8. "At my studio" is there
     * because what a mobile session costs is still open.
     */
    text: "I do therapeutic, sports, relaxation and facial massage. At my studio the price is the same for every technique.",
    more: "All the techniques I use",
  },
  studio: {
    /** His words, from the lettering on one of his posts. Shown in capitals. */
    title: "A place that feels like a warm hug.",
    /** His answers of Dec 8 on parking and on how a client is met. */
    text: "When you come for your massage, there is free street parking around the building, and a spot is usually easy to find. Text me when you’re about five minutes away, and I’ll come downstairs and meet you at the building entrance.",
  },
  mobile: {
    title: "Mobile sessions",
    /**
     * The short version. The fees and the rest are in pages.services.mobile.
     * What he brings stays in the sentence that says he comes to you, and so
     * does how to set one up: the calendar books the studio only.
     */
    text: "I can come to you for two hours of massage or more. I bring the massage table, clean sheets and linens, towels and oils, so you only need a suitable space.",
    arrange: "To set up a mobile session, text me or message me on Instagram.",
    more: "Travel fees and terms",
  },
  about: {
    /** His words: the third paragraph of his About text. The rest is on the About page. */
    paragraph: aboutText[2],
    more: "More about me",
  },
  closing: {
    /** His words, from his caption of Jan 16, 2026. Shown in capitals, and used once on the site. */
    title: "Invite me.",
    /** The word massage stays in this sentence: his line needs it beside it. */
    text: `Book a massage at my studio in ${site.studio.neighborhood}, any day from ${site.hours.range}.`,
  },
};

/**
 * The inner pages. `name` is what the menus and the search-engine breadcrumb
 * call the page. `metaTitle` is the browser tab and search result title
 * (60 characters or fewer). `metaDescription` is the search result text
 * (155 characters or fewer). `title` is the page's one <h1>.
 */
export const pages = {
  services: {
    path: "/services/",
    name: "What I do",
    metaTitle: `Massage Services and Prices in Chicago | ${site.name}`,
    metaDescription:
      "Therapeutic, sports, relaxation and facial massage in Edgewater, Chicago. 60, 90 or 120 minutes: $120, $170 or $200, any technique. Mobile by arrangement.",
    title: "What I do",
    /** His words, from his message of Dec 5, 2026. */
    lead: "I combine different techniques depending on your preferences and what your body needs.",
    pricesTitle: "Prices",
    /** "At my studio" because what a mobile session costs is still open. */
    pricesText:
      "You don’t have to pick a technique. At my studio in Edgewater the price is the same for all of them.",
    /**
     * The full terms of a mobile session, and the only place they are given.
     * His terms, from his answers of Dec 8. They replace his Dec 5 terms.
     * "There and back" is from Brandon (Dec 5): two fares, at cost.
     * Open: what a mobile booking costs, and what moves the travel fee above $20.
     */
    mobile: {
      title: "Mobile sessions",
      lead: "I can come to you for two hours of massage or more.",
      fees: [
        {
          title: "Under three hours",
          text: "You cover my Uber there and back, plus a travel fee that starts at $20.",
        },
        {
          title: "Three hours or more",
          text: "You cover only my Uber there and back.",
        },
      ],
      share:
        "Two or three people can split one booking. Three people can share three hours, one hour each.",
      bring:
        "I bring everything: a professional massage table, clean sheets and linens, towels, massage oils, and the creams and cleansers for facial massage. You only need a suitable space.",
      arrange: `${
        site.bookingEmbedUrl ? "The booking calendar is for my studio. " : ""
      }To set up a mobile session, text me or message me on Instagram.`,
    },
  },
  about: {
    path: "/about/",
    name: "About",
    metaTitle: "About Ivan, Licensed Massage Therapist in Chicago",
    metaDescription: `Ivan is a licensed massage therapist in Chicago, trained at Estelle Medical Academy in Skokie. His Illinois license is ${site.license.number}. Studio in Edgewater.`,
    title: "About me",
    paragraphs: aboutText,
    /** His text doesn't carry the license number, and the About page must show it. This block does. */
    credentialsTitle: "Training and license",
    credentials: [
      {
        label: "License",
        value: `${site.license.state} ${site.license.title}, ${site.license.number}`,
      },
      { label: "School", value: "Estelle Medical Academy, Skokie, Illinois" },
      { label: "Program", value: "Massage therapy, 600 hours, completed in 2026" },
    ],
    /** `linkText` is the part of `text` that becomes the link. */
    verify: {
      text: "You can look up my license with the state at idfpr.illinois.gov.",
      linkText: "idfpr.illinois.gov",
      url: "https://idfpr.illinois.gov/",
    },
  },
  gift: {
    path: "/gift-certificates/",
    name: "Gift certificates",
    metaTitle: `Massage Gift Certificates in Chicago | ${site.name}`,
    metaDescription:
      "Personalized digital gift certificates for a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Pay by Zelle or cash.",
    title: "Gift certificates",
    /** Everything on this page is from his answers of Dec 8. */
    lead: "My gift certificates are digital. Each one has the name of the person it’s for and the length of their massage.",
    /**
     * The lengths are named without prices.
     * Open: Ivan confirms a certificate costs the same as the session.
     */
    steps: [
      `Tell me who it’s for and how long the session should be: ${lengths}.`,
      "Pay by Zelle or cash.",
      "I prepare the certificate with their name on it and send it by email or text.",
      "They contact me to schedule their session.",
    ],
    buy: "To buy one, text me or message me on Instagram.",
  },
  faq: {
    path: "/faq/",
    name: "Questions",
    metaTitle: `Questions: Sessions, Prices, Mobile Visits | ${site.name}`,
    metaDescription:
      "Session lengths and prices, hours, how to book, parking, payment and mobile sessions. Answers to read before you book a massage in Chicago.",
    title: "Questions",
    /**
     * The questions people send, in the order a new client asks them. Every
     * answer is printed open, so the page reads without a tap. `link` adds a
     * link under an answer. The phone number is never written into an answer:
     * the buttons at the foot of the page carry it. The mobile fees and the
     * sharing rule are given on the What I do page only; the answer here links
     * to them.
     */
    items: [
      {
        question: "Where is the studio?",
        answer:
          "In Edgewater, Chicago, near Loyola University. Street parking around the building is free.",
      },
      {
        question: "When are you available?",
        answer: `I work every day from ${site.hours.range}. Every session is booked in advance, so there are no walk-ins.`,
      },
      {
        question: "How long is a session, and what does it cost?",
        answer: `${sessions
          .map((session) => `${session.label} is $${session.price}`)
          .join(", ")
          .replace(/, ([^,]*)$/, " and $1")} at my studio, whichever technique you choose.`,
        link: { label: "What I do", href: "/services/" },
      },
      {
        question: "How do I book?",
        answer: site.bookingEmbedUrl
          ? "Pick a length and a time on the Book page. I confirm each request, and you get an email when I do. You can also text me or message me on Instagram."
          : "Text me or message me on Instagram, and we’ll set a time.",
        link: { label: "Book a session", href: site.bookingPath },
      },
      {
        question: "How do I pay?",
        answer: site.payment,
      },
      ...(cancellation
        ? [{ question: "What if I need to cancel?", answer: cancellation.inline }]
        : []),
      {
        question: "What happens when I arrive?",
        answer:
          "Text me when you’re about five minutes away. I’ll come downstairs and meet you at the building entrance.",
      },
      {
        question: "Do you come to me?",
        answer:
          "I do, for two hours of massage or more. I bring the massage table, sheets and towels, so you only need a suitable space. To set up a mobile session, text me or message me on Instagram.",
        link: { label: "Travel fees and terms", href: "/services/#mobile" },
      },
      {
        question: "Do you sell gift certificates?",
        answer:
          "I make digital gift certificates, each with the name of the person it’s for.",
        link: { label: "Gift certificates", href: "/gift-certificates/" },
      },
    ] satisfies { question: string; answer: string; link?: { label: string; href: string } }[],
    /**
     * The line over the buttons at the foot of the page. Two answers above
     * already say "text me or message me on Instagram", and the buttons under
     * this line name both ways.
     */
    more: "For anything else, send me a message.",
  },
  policies: {
    path: "/policies/",
    name: "Policies",
    metaTitle: `Policies | ${site.name}, Massage in Chicago`,
    metaDescription: `${
      cancellation
        ? "No cancellation fee, professional standards"
        : "Professional standards"
    } and a health note for every session with Ivan, a licensed massage therapist in Edgewater, Chicago.`,
    title: "Policies",
    /**
     * The terms, each group under its title. The Book page shows the ones
     * that can cost a client money (pages.book.before); both read from the
     * terms near the top of this file.
     */
    sections: [
      {
        title: standards.title,
        items: [`${standards.draped} ${standards.conduct}`],
      },
      ...(cancellation
        ? [{ title: cancellation.title, items: [cancellation.text] }]
        : []),
      { title: health.title, items: [health.text] },
    ],
  },
  privacy: {
    path: "/privacy/",
    name: "Privacy",
    metaTitle: `Privacy | ${site.name}, Massage in Chicago`,
    metaDescription: site.bookingEmbedUrl
      ? "What this site collects, how visits are counted without cookies, and what the booking calendar receives when you book a session with Ivan."
      : "This site has no forms, no accounts and no cookies. How visits are counted from the server log, and what happens to the messages you send to book.",
    title: "Privacy",
    /**
     * Hosted on Brandon's cPanel with no analytics script (any visit count comes
     * from the server's own log) and no Meta Pixel. Re-read it if either changes.
     *
     * The booking wording follows bookingEmbedUrl. The calendar wording was
     * checked against the Cal.com link on Dec 9, 2026: the form asks for a name,
     * an email, a mobile number and which massage, and Cal.com sets cookies of its own
     * (Cloudflare's bot check, and one that holds a picked time). Check it
     * again whenever the link's booking form changes, and whenever the Book
     * page changes where the calendar sits. A notes box on that form would
     * invite health details, so it stays switched off.
     *
     * Checked again Dec 20, 2026 on the built Book page at 1440px with nothing
     * clicked: the frame's first response sets the bot check (`__cf_bm`) and
     * also sends `__Secure-cal_acquisition_v1` (90 days, SameSite=Lax), which
     * a browser drops inside the frame and would keep on Cal.com's own page.
     * That is why the sentence says cookies come as soon as the calendar loads
     * and says "including". What a phone keeps after "Pick a time" opens
     * Cal.com's own page has not been read.
     *
     * Since Dec 10, 2026, Cal.com also posts each booking to ivan-followups
     * (Brandon's app on Vercel, with Neon and Resend). It keeps name, email,
     * session times and a log of what it sent, and emails one review request
     * after a client's first session. If its reminders to book again are
     * switched on, or it starts keeping more, change "After your first
     * session" first.
     */
    lead: site.bookingEmbedUrl
      ? "The pages of this site have no forms and no accounts, and they set no cookies. The one place you type anything is the booking calendar, which belongs to Cal.com, a scheduling service."
      : "The pages of this site have no forms and no accounts, and they set no cookies.",
    /** A statement is a sentence or two. One with a `link` turns that part of its text into a link. */
    sections: [
      {
        title: "When you book",
        items: site.bookingEmbedUrl
          ? [
              "The Book page holds the calendar in a frame, so opening that page can connect your browser to Cal.com. On a wide screen the calendar shows in that frame. On a smaller screen the frame is hidden, and the button on that page opens the calendar on Cal.com’s own page.",
              "Cal.com receives what you enter to book: your name, your email, your mobile number, the massage you want and the time you pick. It passes that to me and emails you when I confirm.",
              "A confirmed session goes on my calendar, which is a Google Calendar.",
              {
                text: "Cal.com sets cookies of its own as soon as the calendar loads, including one to tell people from automated traffic. When you pick a time, it sets another to hold that time while you fill in the form. Its privacy policy is at cal.com/privacy.",
                link: { text: "cal.com/privacy", href: "https://cal.com/privacy" },
              },
              "You can also book by text message or on Instagram. This site never sees those messages.",
              "I use what you send me only to reply, to manage your appointment and for the one email after your first session.",
            ]
          : [
              "You book by text message or on Instagram. This site never sees those messages.",
              "I use what you send me only to reply and to manage your appointment.",
            ],
      },
      ...(site.bookingEmbedUrl
        ? [
            {
              title: "After your first session",
              items: [
                "When you book here, Cal.com also sends the booking to a small system that handles my follow-up email. That system keeps only your name, your email, your session times and a note of any email it sends you. It runs on Vercel, stores those details with Neon and sends the email through Resend.",
                "The morning after the first session you book here, it emails you once to ask for an honest review on Google. It sends you nothing else, and that email has a link to unsubscribe.",
              ],
            },
          ]
        : []),
      {
        title: "How visits are counted",
        items: [
          "The server that hosts this site keeps a standard log of each request: the page, the time, the IP address, the browser, and the page that linked here, if there was one. Visits are counted from that log.",
          "This site has no tracking scripts.",
        ],
      },
    ] satisfies {
      title: string;
      items: (string | { text: string; link: { text: string; href: string } })[];
    }[],
  },
  book: {
    path: "/book/",
    name: "Book a session",
    metaTitle: `Book a Massage in Edgewater, Chicago | ${site.name}`,
    metaDescription: site.bookingEmbedUrl
      ? "Book a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Pick a time online and Ivan confirms it. Every day, 8 AM to 10 PM, by appointment."
      : "Book a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Text or message to set a time. Every day, 8 AM to 10 PM, by appointment only.",
    title: "Book a session",
    /**
     * How he books by message (answers of Dec 8). Shown under the heading
     * while there is no calendar link. It and `lead` say massage, which the
     * heading and the terms on a phone's first screen leave out. In both, the
     * "I" that starts the second sentence keeps to the next word (\u00a0), as
     * in the terms.
     */
    byMessage: `To book a massage, text me or message me on Instagram, and we’ll set a time. I\u00a0work every day from ${site.hours.range}.`,
    /** Shown under the heading once bookingEmbedUrl is set. */
    lead: "Pick a length and a time for a massage at my studio in Edgewater. I\u00a0confirm each request.",
    calendarTitle: "Ivan’s booking calendar",
    /** The button that opens the calendar on screens too narrow for the frame. */
    openCalendar: "Pick a time",
    fallback: "Calendar not loading? Open it in a new tab.",
    /**
     * Where nobody can pick a time without passing them: the terms that can
     * cost a client money, from the same terms as the Policies page and in
     * its order, and a link to the full policies under them. Late-arrival
     * and no-show terms, once Ivan gives them, belong here too.
     */
    beforeTitle: "Before you book",
    before: [
      standards.conduct,
      ...(cancellation ? [cancellation.inline] : []),
    ].join(" "),
    policiesLink: "Read the full policies",
    /**
     * On a phone it comes before the button, because that button leaves the
     * site for Cal.com. On a wide screen it follows the calendar. Null hides
     * the section.
     */
    arrive: { title: "When you arrive", text: arrival } as {
      title: string;
      text: string;
    } | null,
    pricesNote: `The price is the same for every technique. ${site.payment}`,
    /**
     * The calendar books the studio and says nothing about mobile sessions,
     * so the page says it.
     */
    elsewhere:
      "The booking calendar is for sessions at my studio. For a mobile session, where I bring the massage table to you, text me or message me on Instagram. You can book a studio session that way too.",
    /** The Book page has to show the license number in its own text. */
    license: `I’m a licensed massage therapist in ${site.license.state}, license ${site.license.number}.`,
  },
  notFound: {
    metaTitle: `Page Not Found | ${site.name}`,
    metaDescription:
      "There is no page at this address. The home page has the prices and the link to book a massage with Ivan in Edgewater, Chicago.",
    title: "Page not found",
    text: "There is no page at this address.",
  },
};

/** The links in the header. */
export const mainNav = [pages.services, pages.about, pages.faq, pages.gift].map(
  (page) => ({ href: page.path, label: page.name }),
);

/** The extra links in the footer and the phone menu. */
export const footerNav = [pages.policies, pages.privacy].map((page) => ({
  href: page.path,
  label: page.name,
}));

/**
 * Who built the site. The last line of the footer, added Dec 9, 2026. The
 * footer sets it in capitals: WEBSITE BY BLUEFRAME SYSTEMS.
 */
export const credit = {
  lead: "Website by",
  name: "Blueframe Systems",
  url: "https://blueframesystems.com/",
} as const;

/** Every page on the site. The sitemap is built from this list. */
export const routes = [
  "/",
  "/book/",
  "/services/",
  "/about/",
  "/gift-certificates/",
  "/faq/",
  "/policies/",
  "/privacy/",
];

export const labels = {
  book: "Book a session",
  instagram: "Instagram",
  text: "Text",
  textOnly: "I don’t take calls",
  directions: "Directions",
  skip: "Skip to main content",
  menu: "Menu",
  home: "Home",
  shareImageAlt:
    "Ivan works on a client on a massage table by the lake in Chicago.",
};
