// Every fact, price, service, question and link on the site lives in this file.
// Pages read from it. Change a value here and the site follows.
//
// Where the facts come from: Part 3 of BUILD-PROMPT.md, which records Ivan's
// Instagram bio, his license, and his own messages. "His answers of Dec 8"
// means the answers he sent on Dec 8, 2026. A line marked "Open" is waiting on
// Ivan; the status section at the top of docs/plan.md lists what is still open.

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
    availability: "By appointment only",
  },
  /** His answers of Dec 8: every day, 8 AM to 10 PM, booked in advance. */
  hours: {
    label: "Every day, 8 AM to 10 PM",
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
   * the FAQ, the Privacy page and the Book page's search description go back to
   * their by-message wording on their own.
   */
  bookingEmbedUrl: "https://cal.com/ivanbodywork/session" as string | null,
  instagram: {
    handle: "ivan.bodywork",
    url: "https://www.instagram.com/ivan.bodywork/",
  },
  /**
   * Text only: he doesn't take calls (answers of Dec 8). The site links this
   * number as a text message and never as a call.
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
  /** His answers of Dec 8. Open: whether he also takes Cash App. */
  payment: "Cash or Zelle. Cash is preferred.",
};

/** His answers of Dec 8: the price is the same for every technique. */
export const sessions = [
  { id: "studio-60", label: "60 minutes", price: 120 },
  { id: "studio-90", label: "90 minutes", price: 170 },
  { id: "studio-120", label: "2 hours", price: 200 },
] as const;

/**
 * What he offers. Every name is his (messages of Dec 5 and Dec 8, 2026).
 * The therapeutic and relaxation groups are his, item for item: on Dec 8 he
 * said what goes under therapeutic massage and asked for a separate
 * relaxation massage group. He named sports massage as a category in the same
 * message. He didn't mention facial massage, so it stays as it was.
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
export const alsoOffered = "Also: anti-cellulite massage.";

/**
 * Ivan's own About text, sent Dec 8, 2026. It is word for word: change it only
 * on his say. The About page shows all five paragraphs.
 */
export const aboutText = [
  "Hi! I’m Ivan, a licensed massage therapist based in Chicago with over 4 years of professional experience.",
  "My journey began in Russia, where I received extensive professional training and worked at one of the country’s most prestigious luxury spa hotels, serving high-profile guests, including well-known Russian celebrities and performers.",
  "I specialize in combining different massage techniques to create a personalized experience for every client. To me, massage is an art of touch, where knowledge, care, and professionalism come together.",
  "After moving to the United States, I completed an additional 9 months of professional education and successfully passed the challenging state licensing examination, earning my Illinois State Massage Therapy License.",
  "Whether you need muscle recovery, tension relief, or simply time to relax, I’d be happy to welcome you!",
];

export const home = {
  hero: {
    /** The title of one of his posts. Shown in capitals. */
    headline: ["Who am I", "for your body?"],
    lead: "Massage and bodywork by Ivan, a licensed massage therapist. Studio sessions in Edgewater. Mobile sessions by arrangement.",
  },
  facts: [
    {
      fact: "Licensed in Illinois",
      detail: `Massage therapist license ${site.license.number}`,
    },
    { fact: "60, 90 or 120 minutes", detail: "$120, $170 or $200" },
    {
      fact: "Studio in Edgewater",
      detail: `${site.hours.label}, by appointment`,
    },
    { fact: "Mobile sessions", detail: "Two hours or more, at your place" },
  ],
  services: {
    title: "What I do.",
    /** His words, from his message of Dec 5, 2026. */
    lead: "I combine different techniques depending on your preferences and what your body needs.",
    pricesLabel: "Sessions",
  },
  /** `photo` is an id from content/photos.json. `focus` is the part of the photo to keep in view when it is cropped. */
  work: [
    { photo: "forearm", caption: "Forearm work", focus: "50% 28%" },
    { photo: "stretch", caption: "Assisted stretch", focus: "45% 42%" },
    { photo: "hands", caption: "Hands", focus: "50% 45%" },
  ] as const,
  studio: {
    title: "The studio.",
    /** His words, from one of his posts. */
    lead: "A place that feels like a warm hug.",
    caption: "The studio",
    /** His answers of Dec 8. */
    details: [
      { label: "Where", value: site.studio.place },
      { label: "Hours", value: site.hours.label },
      { label: "Booking", value: "In advance, by appointment only" },
      { label: "Parking", value: "Free on the street" },
    ],
  },
  mobile: {
    title: "Mobile sessions.",
    lead: "I can come to you for two hours of massage or more. Here is how it works.",
    /**
     * His terms, from his answers of Dec 8. They replace his Dec 5 terms.
     * "There and back" is from Brandon (Dec 5): two fares, at cost.
     * Open: what a mobile booking costs, and what moves the travel fee above $20.
     */
    terms: [
      {
        title: "Two to three hours",
        text: "You cover my Uber there and back, plus a travel fee that starts at $20.",
      },
      {
        title: "Three hours or more",
        text: "You cover only my Uber there and back.",
      },
      {
        title: "Share the time",
        text: "Two or three people can split one booking. Three people can share three hours, one hour each.",
      },
    ],
    bringTitle: "What I bring",
    bring:
      "Everything: a professional massage table, clean sheets and linens, towels, massage oils, and the creams and cleansers for facial massage. You only need a suitable space.",
    arrange: "To set one up, text me or message me on Instagram.",
  },
  about: {
    title: "Who I am.",
    /** The homepage shows his first and third paragraphs. The rest is on the About page. */
    paragraphs: [aboutText[0], aboutText[2]],
  },
  questions: {
    title: "Questions.",
    items: [
      {
        question: "How long is a session, and what does it cost?",
        answer:
          "60 minutes is $120. 90 minutes is $170. Two hours is $200. The price is the same for every technique.",
      },
      {
        question: "Where is the studio?",
        answer:
          "In Edgewater, on Chicago’s north side, near Loyola University. Sessions are by appointment only.",
      },
      {
        question: "Do you come to me?",
        answer:
          "Yes, for two hours of massage or more. For three hours or more you cover only my Uber there and back. For two hours there is also a travel fee that starts at $20.",
      },
      {
        question: "Are you licensed?",
        answer: `Yes. I’m a Licensed Massage Therapist in Illinois, license ${site.license.number}.`,
      },
      {
        question: "Which technique should I book?",
        answer:
          "You don’t have to pick one. I combine different techniques depending on your preferences and what your body needs.",
      },
    ],
  },
  closing: {
    /** From his caption of Jan 16, 2026. Shown in capitals. */
    title: "Invite me.",
    lead: `Edgewater, Chicago. ${site.hours.label}, by appointment only.`,
  },
};

/** The links in the header. */
export const mainNav = [
  { href: "/services/", label: "What I do" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "Questions" },
  { href: "/gift-certificates/", label: "Gift certificates" },
];

/** The extra links in the footer and the phone menu. */
export const footerNav = [
  { href: "/policies/", label: "Policies" },
  { href: "/privacy/", label: "Privacy" },
];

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

/**
 * The inner pages. `metaTitle` is the browser tab and search result title
 * (60 characters or fewer). `metaDescription` is the search result text
 * (155 characters or fewer).
 */
export const pages = {
  services: {
    path: "/services/",
    metaTitle: `Massage Services and Prices in Chicago | ${site.name}`,
    metaDescription:
      "Therapeutic, sports, relaxation and facial massage in Edgewater, Chicago. 60, 90 or 120 minutes: $120, $170 or $200, any technique. Mobile by arrangement.",
    title: "What I do.",
    lead: home.services.lead,
    sessionsTitle: "Sessions.",
    sessionsNote:
      "One price for every technique. Every session is by appointment.",
    techniquesTitle: "Massage.",
  },
  about: {
    path: "/about/",
    metaTitle: "About Ivan, Licensed Massage Therapist in Chicago",
    metaDescription: `Ivan is a licensed massage therapist in Chicago, Illinois license ${site.license.number}, trained at Estelle Medical Academy in Skokie. Studio in Edgewater.`,
    title: "Who I am.",
    paragraphs: aboutText,
    /** His text doesn't carry the license number, and the About page must show it. This block does. */
    credentialsTitle: "Training and license.",
    credentials: [
      {
        label: "License",
        value: `${site.license.state} ${site.license.title}, ${site.license.number}`,
      },
      { label: "School", value: "Estelle Medical Academy, Skokie, Illinois" },
      { label: "Program", value: "Massage therapy, 600 hours, completed in 2026" },
    ],
    verify: {
      text: "The state lists the status of every license it issues.",
      label: "Check a license at idfpr.illinois.gov",
      url: "https://idfpr.illinois.gov/",
    },
  },
  gift: {
    path: "/gift-certificates/",
    metaTitle: `Massage Gift Certificates in Chicago | ${site.name}`,
    metaDescription:
      "Personalized digital gift certificates for a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Pay by Zelle or cash.",
    title: "Gift certificates.",
    /** Everything on this page is from his answers of Dec 8. */
    lead: "A personalized digital gift certificate, made for the person you name.",
    stepsTitle: "How it works.",
    steps: [
      "Tell me who it’s for and how long the session should be.",
      "Pay by Zelle or cash.",
      "I prepare the certificate with their name on it and send it by email or text.",
      "They contact me to schedule their session.",
    ],
    /** Open: Ivan confirms a certificate costs the same as the session. */
    lengthsTitle: "Session lengths.",
    buy: "To buy one, text me or message me on Instagram.",
  },
  faq: {
    path: "/faq/",
    metaTitle: `Questions: Sessions, Prices, Mobile Visits | ${site.name}`,
    metaDescription:
      "Session lengths and prices, hours, how to book, parking, payment and mobile sessions. Answers to read before you book a massage in Chicago.",
    title: "Questions.",
    /** The homepage shows the five in home.questions.items; this page adds these. */
    more: [
      {
        question: "When are you available?",
        answer: `${site.hours.label}. Every session is booked in advance, so there are no walk-ins.`,
      },
      {
        question: "How do I book?",
        answer: site.bookingEmbedUrl
          ? `Pick a length and a time on the Book page, and I’ll confirm it. You can also text me at ${site.phone} or message me on Instagram. I don’t take calls.`
          : `Text me at ${site.phone} or message me on Instagram, and we’ll set a time. I don’t take calls.`,
      },
      {
        question: "How do I pay?",
        answer: site.payment,
      },
      {
        question: "What if I need to cancel?",
        answer:
          "There is no cancellation fee. If your plans change, tell me as early as you can.",
      },
      {
        question: "What happens when I arrive?",
        answer:
          "There is free street parking around the building. Text me when you’re about five minutes away, and I’ll come downstairs and meet you at the entrance.",
      },
      {
        question: "Can two people book a mobile session together?",
        answer:
          "Yes. Two or three people can split one booking. Three people can share three hours, one hour each.",
      },
      {
        question: "What do I need for a mobile session?",
        answer:
          "Only a suitable space. I bring the massage table, clean sheets and linens, towels, oils and everything else.",
      },
      {
        question: "Do you sell gift certificates?",
        answer:
          "Yes. They are digital and personalized. Text me or message me on Instagram to buy one.",
      },
      {
        question: "Is massage a replacement for medical care?",
        answer:
          "No. Massage is not medical care. If you have a medical condition, talk to your doctor before you book.",
      },
    ],
  },
  policies: {
    path: "/policies/",
    metaTitle: `Policies | ${site.name}, Massage in Chicago`,
    metaDescription:
      "No cancellation fee, professional standards and a health note for every session with Ivan, a licensed massage therapist in Edgewater, Chicago.",
    title: "Policies.",
    lead: "What you can expect from me, and what I ask of you.",
    /** Open (item 23): Ivan confirms this wording. */
    sections: [
      {
        title: "Professional standards",
        items: [
          "Sessions are therapeutic only.",
          "You are draped during the session.",
          "I end any session for inappropriate conduct, and that session is charged in full.",
        ],
      },
      {
        title: "Your health",
        items: [
          "Massage is not medical care.",
          "If you have a medical condition, talk to your doctor before you book.",
        ],
      },
    ],
    /**
     * His answers of Dec 8: no fee for now, and he appreciates notice.
     * Null hides the section. He gave no late-arrival or no-show terms.
     */
    cancellation: {
      title: "If your plans change",
      items: [
        "There is no cancellation fee.",
        "Tell me as early as you can.",
      ],
    } as { title: string; items: string[] } | null,
  },
  privacy: {
    path: "/privacy/",
    metaTitle: `Privacy | ${site.name}, Massage in Chicago`,
    metaDescription: site.bookingEmbedUrl
      ? "What this site collects, how visits are counted without cookies, and what the booking calendar receives when you book a session with Ivan."
      : "What this site collects (nothing you type), how visits are counted without cookies, and what happens to the messages you send to book.",
    title: "Privacy.",
    lead: "This site is built to collect as little as possible.",
    /**
     * Hosted on Brandon's cPanel with no analytics script (any visit count comes
     * from the server's own log) and no Meta Pixel. Re-read it if either changes.
     *
     * The booking wording follows bookingEmbedUrl. The calendar wording was
     * checked against the Cal.com link on Dec 9, 2026: the form asks for a name,
     * an email, a mobile number and which massage, and Cal.com sets cookies of its own
     * (Cloudflare's bot check, and one that holds a picked time). Check it
     * again whenever the link's booking form changes. A notes box on that form
     * would invite health details, so it stays switched off.
     *
     * Since Dec 10, 2026, Cal.com also posts each booking to ivan-followups
     * (Brandon's app on Vercel, with Neon and Resend). It keeps name, email,
     * session times and a log of what it sent, and emails one review request
     * after a client's first session. If its reminders to book again are
     * switched on, or it starts keeping more, change "After your session" first.
     */
    sections: [
      {
        title: "What this site collects",
        items: site.bookingEmbedUrl
          ? [
              "Nothing you type. This site’s own pages have no forms and no accounts, and they set no cookies.",
              "Booking is the one exception: the calendar belongs to Cal.com, a scheduling service. The section on booking says what it receives.",
            ]
          : [
              "Nothing you type. There are no forms and no accounts here.",
              "The site sets no cookies.",
            ],
      },
      {
        title: "How visits are counted",
        items: [
          "The server that hosts this site keeps a standard log of each request: the page, the time, the IP address, the browser, and the page that linked here, if there was one. Visits are counted from that log.",
          "There are no tracking scripts, and nothing follows you to other sites.",
        ],
      },
      {
        title: "Booking and messages",
        items: site.bookingEmbedUrl
          ? [
              "The booking calendar is run by Cal.com. On a wide screen the Book page shows it in a frame, so opening that page connects your browser to Cal.com. On a smaller screen it opens on Cal.com’s own page when you tap the button.",
              "Cal.com receives what you enter to book: your name, your email, your mobile number, the massage you want and the time you pick. It passes that to me and emails you when I confirm.",
              "A confirmed session goes on my calendar, which is a Google Calendar.",
              "Cal.com sets cookies of its own while you use the calendar, to tell people from automated traffic and to hold a time while you fill in the form. Its privacy policy is at cal.com/privacy.",
              "You can also book by text message or on Instagram. This site never sees those messages.",
              "I use what you send me to reply, to manage your appointment and for the one email described below. Nothing else.",
            ]
          : [
              "You book by text message or on Instagram. This site never sees those messages.",
              "I use what you send me to reply and to manage your appointment. Nothing else.",
            ],
      },
      ...(site.bookingEmbedUrl
        ? [
            {
              title: "After your session",
              items: [
                "When you book here, Cal.com also sends the booking to a small system that handles my follow-up email. It keeps your name, your email, your session times and a note of any email it sends you, nothing more. It runs on Vercel, stores them with Neon and sends the email through Resend.",
                "The morning after the first session you book here, it emails you once to ask for an honest review on Google. It sends you nothing else.",
                "That email has a link to unsubscribe.",
              ],
            },
          ]
        : []),
    ],
  },
  book: {
    path: "/book/",
    metaTitle: `Book a Massage in Edgewater, Chicago | ${site.name}`,
    metaDescription: site.bookingEmbedUrl
      ? "Book a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Pick a time online and Ivan confirms it. Every day, 8 AM to 10 PM, by appointment."
      : "Book a 60, 90 or 120 minute massage with Ivan in Edgewater, Chicago. Text or message to set a time. Every day, 8 AM to 10 PM, by appointment only.",
    title: "Book a session.",
    /** How he books by message (answers of Dec 8). Shown while there is no calendar link. */
    byMessage:
      "To book, text me or message me on Instagram, and we’ll set a time.",
    /** Shown at the top of the page once bookingEmbedUrl is set. */
    lead: "Pick a length and a time. I confirm each request.",
    calendarTitle: "Ivan’s booking calendar",
    /** The button that opens the calendar on screens too narrow for the frame. */
    openCalendar: "Pick a time",
    fallback: "Calendar not loading? Open it in a new tab.",
    paymentLabel: "Payment",
    beforeTitle: "Before you book.",
    policiesLink: "Read the full policies",
    /**
     * His answers of Dec 8. Null hides the section.
     * Open: how a client gets the address, since the site doesn't show it.
     */
    after: {
      title: "When you arrive.",
      items: [
        "There is free street parking around the building, and a spot is usually easy to find.",
        "Text me when you’re about five minutes away.",
        "I’ll come downstairs and meet you at the building entrance.",
      ],
    } as { title: string; items: string[] } | null,
  },
  notFound: {
    metaTitle: `Page Not Found | ${site.name}`,
    title: "Nothing here.",
    text: "This page doesn’t exist. These do.",
  },
};

export const labels = {
  book: "Book a session",
  instagram: "Instagram",
  text: "Text",
  textOnly: "Text only, no calls",
  email: "Email",
  directions: "Directions",
  skip: "Skip to main content",
  menu: "Menu",
  home: "Home",
  allServices: "All services and prices",
  moreAbout: "More about me",
  allQuestions: "All questions",
  shareImageAlt:
    "Ivan works on a client on a massage table by the lake in Chicago.",
};
