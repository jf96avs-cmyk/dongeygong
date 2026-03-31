export const COMPANY = {
  name: "Callexio",
  tagline: "Turn Missed Calls Into Jobs",
  supportEmail: "support@callexio.com",
  contactEmail: "hello@callexio.com",
};

export const PRICING = {
  setupFee: 500,
  monthlyFee: 297,
  setupLabel: "$500",
  monthlyLabel: "$297/mo",
};

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "ROI", href: "#roi" },
  { label: "Pricing", href: "#pricing" },
  { label: "Get Started", href: "#get-started" },
];

export const FEATURES = [
  {
    id: "missed-call",
    icon: "PhoneOff",
    title: "Missed-Call Text Back & Lead Capture",
    description:
      "When a call goes unanswered, Callexio instantly fires a personalized text message to the caller — capturing their info before they dial your competitor.",
    highlight: "Responds in seconds, not hours.",
  },
  {
    id: "quote-followup",
    icon: "FileText",
    title: "Quote Follow-Up",
    description:
      "Automated follow-up sequences keep your quotes top of mind. No more leads going cold because you were too busy on the job to send a reminder.",
    highlight: "Convert more quotes without lifting a finger.",
  },
  {
    id: "review-requests",
    icon: "Star",
    title: "Review Requests",
    description:
      "After every completed job, Callexio sends a review request at the right moment — when the customer is most satisfied — and routes happy customers to Google.",
    highlight: "Build your 5-star reputation automatically.",
  },
];

export const ROI_STATS = [
  {
    value: "$1,200",
    label: "Average service job value",
    sublabel: "HVAC, plumbing, and electrical average ticket",
  },
  {
    value: "$2,400–$4,800",
    label: "Lost revenue per month",
    sublabel: "From just 3–4 missed jobs going to competitors",
  },
  {
    value: "6× ROI",
    label: "From a single recovered job",
    sublabel: "One job pays for your monthly fee six times over",
  },
];

export const ROI_EXAMPLES = [
  {
    industry: "HVAC",
    icon: "Thermometer",
    scenario:
      "A busy HVAC company misses 4 calls on a Tuesday when the crew is running back-to-back installs. Callexio fires a text to all 4 callers. 2 book a service call. At $1,400 average ticket, that's $2,800 recovered.",
    recovered: "$2,800",
    period: "in one day",
    color: "blue",
  },
  {
    industry: "Plumbing",
    icon: "Droplets",
    scenario:
      "A plumber misses 3 emergency calls over a weekend. Callexio captures all 3 leads instantly. 2 book same-day service. At $900 per call, that's $1,800 that would have gone to the next plumber in Google Maps.",
    recovered: "$1,800",
    period: "over one weekend",
    color: "teal",
  },
  {
    industry: "Electrical",
    icon: "Zap",
    scenario:
      "An electrical contractor sends quote follow-ups to 6 stalled leads. 2 respond and move forward. At $1,500 average project value, that's $3,000 in jobs from automated texts they never had to send manually.",
    recovered: "$3,000",
    period: "from stalled quotes",
    color: "gold",
  },
];

export const INDUSTRIES = [
  {
    name: "HVAC Companies",
    icon: "Thermometer",
    points: [
      "Capture every emergency call — even at 2am",
      "Follow up on seasonal tune-up quotes automatically",
      "Build 5-star reviews after every install",
    ],
  },
  {
    name: "Plumbing Companies",
    icon: "Droplets",
    points: [
      "Respond to burst-pipe emergencies before competitors do",
      "Re-engage quote leads who went quiet",
      "Turn one-time customers into repeat reviewers",
    ],
  },
  {
    name: "Electrical Contractors",
    icon: "Zap",
    points: [
      "Capture project inquiries missed during job site hours",
      "Follow up on panel upgrade and rewire quotes",
      "Automate the review ask after every service call",
    ],
  },
];

export const MONTHLY_INCLUDES = [
  "Missed-call text back (unlimited)",
  "Automated lead capture & follow-up",
  "Quote follow-up sequences",
  "Automated review requests",
  "Lead dashboard & reporting",
  "Dedicated onboarding support",
];
