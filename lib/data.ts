// All event content in one place — edit here to update the whole site.

export const EVENT = {
  name: "AUC Grand Dog Show 2026",
  subtitle: "3rd & 4th All Breed Championship Dog Show",
  tagline: "Promoting Canine Excellence | Supporting Animal Welfare",
  dateISO: "2026-12-20T09:00:00+05:30",
  dateLabel: "Sunday, 20 December 2026",
  time: "9:00 AM Onwards",
  lastEntry: "10 December 2026",
  fee: "₹1,500",
  venue: "Maa Khandwari Devi P.G. College, Play Ground",
  venueCity: "Chahaniya, Chandauli (U.P.)",
  mapQuery: "Maa Khandwari Devi PG College Chahaniya Chandauli Uttar Pradesh",
  affiliation: "Affiliated to United Kennel Club of India",
  partner: "Rahul Pets",
};

export const TEAM = [
  { name: "Ajay Singh", role: "Chairman" },
  { name: "Rahul Singh", role: "President", phone: "7007050774" },
  { name: "Akash Singh", role: "Vice President" },
  { name: "Rahul Ratan Maurya", role: "General Secretary & Show Secretary", phone: "9335552233" },
];

export const CONTACTS = TEAM.filter((p): p is typeof TEAM[number] & { phone: string } => Boolean(p.phone));

export const JUDGES = [
  { name: "V. P. Yadav", role: "All Breed Judge" },
  { name: "Amar Singh Rajpoot", role: "All Breed Judge" },
];

// Primary number used for WhatsApp registrations / inquiries
export const WHATSAPP_NUMBER = "919335552233";

export const BREEDS = [
  "German Shepherd", "Labrador", "Golden Retriever", "Rottweiler", "Doberman",
  "English Mastiff", "Siberian Husky", "Indian Indie (Desi)", "Dalmatian",
  "Beagle", "Pure Breeds", "Mixed Breeds", "Best Pet & Fun Category",
];

export const ACTIVITIES = [
  "Breed Competition",
  "Best Male & Best Female",
  "Best Puppy Competition",
  "Best Grooming",
  "Best Handling",
  "Special Awards & Honours",
  "Many More Exciting Activities",
];

export const RULES = [
  "Dogs must be healthy and fit to show.",
  "Bring valid UKC registration & updated vaccination record (minimum Anti-Rabies).",
  "Keep your dog on a secure leash at all times.",
  "Dogs with contagious diseases will not be allowed.",
  "Safety rules apply for aggressive dogs.",
  "No mistreatment of any dog will be tolerated.",
  "Entry fee is non-refundable under any circumstances.",
];

export const BENEFITS = [
  { icon: "Trophy", text: "Showcase your dog's talent on a prestigious stage" },
  { icon: "Users", text: "Meet experts, judges and experienced breeders" },
  { icon: "BookOpen", text: "Learn about breed, care, health & training" },
  { icon: "Handshake", text: "Share experiences with fellow dog owners" },
  { icon: "Medal", text: "Win trophies, medals & certificates" },
  { icon: "Heart", text: "Boost your dog's confidence & social behaviour" },
];

export const FAQS = [
  {
    q: "What is a Dog Show?",
    a: "An official event where dogs of various breeds are judged by experts on body structure, health, temperament, gait and overall quality — and the best are honoured.",
  },
  {
    q: "Does my dog need professional training?",
    a: "Not at all! Even if your dog has never been trained, you can bring them to the show. This opportunity is for every dog owner.",
  },
  {
    q: "Can only expensive breeds participate?",
    a: "No! The show is not limited to expensive breeds. Indian Indie (Desi) dogs and regular household dogs will also get the chance to participate.",
  },
  {
    q: "I'm not comfortable presenting my dog in the ring. What now?",
    a: "We provide experienced handlers. The handler only assists in presentation — ownership stays with you, and trophies & awards are given in the registered participant's name.",
  },
  {
    q: "What is the last date to register?",
    a: "The last date for entry is 10 December 2026. The entry fee is ₹1,500 per dog.",
  },
];

export const FACILITIES = [
  { icon: "Target", label: "2 Square Show Rings" },
  { icon: "Mic", label: "Main Stage & Award Ceremony" },
  { icon: "House", label: "Kennel & Exhibitor Stalls" },
  { icon: "Store", label: "Sponsor & Brand Zone" },
  { icon: "Crown", label: "VIP Lounge" },
  { icon: "Gavel", label: "Judges Lounge" },
  { icon: "ClipboardList", label: "Registration & Help Desk" },
  { icon: "Stethoscope", label: "Veterinary Support" },
  { icon: "UtensilsCrossed", label: "Food Court" },
  { icon: "Camera", label: "Selfie Points" },
  { icon: "Car", label: "Ample Parking" },
];

export const MAIN_SPONSORS = [
  {
    tier: "Full Show Sponsorship",
    price: "₹2,50,000",
    featured: true,
    perks: [
      "Exclusive overall partnership (entire event)",
      "“Powered By” title with maximum visibility",
      "Prime logo on all event materials",
      "Complimentary stalls (2 Nos.)",
      "VIP seating & felicitation on stage",
      "Special mention in all announcements",
    ],
  },
  {
    tier: "Title Sponsor",
    price: "₹51,000",
    perks: [
      "Premium brand association & highest visibility",
      "Logo on main backdrop & key branding",
      "Complimentary stall (1 No.)",
      "Mention in announcements",
      "Certificate & memento of appreciation",
    ],
  },
  {
    tier: "Gold Sponsor",
    price: "₹25,000",
    perks: [
      "High-impact branding & showcase",
      "Logo in event catalogue & selected branding",
      "Stall at event (50% concession)",
      "Mention in announcements",
      "Certificate of appreciation",
    ],
  },
  {
    tier: "Silver Sponsor",
    price: "₹15,000",
    perks: [
      "Logo in event catalogue",
      "Brand display at venue",
      "Mention in announcements",
      "Certificate of appreciation",
    ],
  },
  {
    tier: "Associate Sponsor",
    price: "₹11,000",
    perks: [
      "Event partner recognition",
      "Logo mention in selected branding",
      "Certificate of appreciation",
    ],
  },
];

export const TROPHY_SPONSORS = [
  {
    tier: "Bronze",
    price: "₹10,000",
    color: "from-amber-700 to-orange-400",
    perks: ["Category / class trophies (limited)", "Logo in event catalogue", "Acknowledgement during prize distribution"],
  },
  {
    tier: "Silver",
    price: "₹25,000",
    color: "from-slate-400 to-slate-200",
    perks: ["Multiple category / group trophies", "Logo on prize table", "Mention in announcements", "Event recognition certificate"],
  },
  {
    tier: "Gold",
    price: "₹50,000",
    color: "from-yellow-500 to-amber-300",
    perks: ["Major awards & special trophies", "Prominent branding (prize table & backdrop)", "On-stage recognition", "Memento & certificate"],
  },
];

export const OTHER_SPONSORS = [
  { name: "Single Ring Sponsorship", price: "₹25,000", note: "Exclusive branding around the ring" },
  { name: "Exhibition / Sales Stall", price: "₹10,000", note: "Standard size stall & brand display" },
  { name: "Kennel Space", price: "₹10,000", note: "Dedicated kennel with name board" },
];

export const CATALOGUE_ADS = [
  { name: "Front Cover (Exclusive)", price: "₹15,000" },
  { name: "Backside Cover", price: "₹12,000" },
  { name: "Front Inner", price: "₹10,000" },
  { name: "Middle Double Spread", price: "₹10,000" },
  { name: "Inner Backside", price: "₹8,000" },
  { name: "Other Pages (per page)", price: "₹5,000" },
];

export const VIDEOS = [
  { src: "/videos/announcement.mp4", poster: "/images/announcement-poster.jpg", title: "Official Announcement", caption: "3rd & 4th All Breed Championship" },
  { src: "/videos/dog-reel.mp4", poster: "/images/dog-reel-poster.jpg", title: "Grand Show Reel", caption: "AUC Grand Dog Show 2026" },
  { src: "/videos/grand-show.mp4", poster: "/images/grand-show-poster.jpg", title: "Grand Show Invite", caption: "Join us on 20th December" },
  { src: "/videos/interview.mp4", poster: "/images/interview-poster.jpg", title: "On the Ground", caption: "Voices from the dog community" },
];

// ---------------------------------------------------------------------------
// Previous show — photos from our last championship (Varanasi, 15 March 2026)
// ---------------------------------------------------------------------------

export const PAST_SHOW = {
  title: "AUC Championship Dog Show — Varanasi",
  date: "15 March 2026",
  affiliation: "United Kennel Club of India (UKC)",
  credit: "Photo: Diganta Dhara · Dogs99.com",
  highlights: [
    { value: "UKC", label: "Affiliated championship show" },
    { value: "All Breeds", label: "Labradors to Great Danes in the ring" },
    { value: "Day → Night", label: "Morning judging to evening prize-giving" },
    { value: "Trophies", label: "Cups, plaques & honours for winners" },
  ],
};

export type GalleryCategory = "Ring Action" | "Winners" | "Ceremony" | "Trophies" | "Posters";

export type GalleryItem = {
  src: string;
  title: string;
  category: GalleryCategory;
  w: number;
  h: number;
  /** photos from the previous show carry a photographer credit */
  past?: boolean;
};

export const GALLERY_CATEGORIES: { key: "All" | GalleryCategory; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Ring Action", label: "In the Ring" },
  { key: "Winners", label: "Winners" },
  { key: "Ceremony", label: "Ceremony & Guests" },
  { key: "Trophies", label: "Trophies" },
  { key: "Posters", label: "Posters & Downloads" },
];

const p = (file: string, title: string, category: GalleryCategory): GalleryItem => ({
  src: `/images/past-show/${file}.jpg`, title, category, w: 1600, h: 1066, past: true,
});

export const GALLERY: GalleryItem[] = [
  // In the ring
  p("gsd-stacked", "German Shepherd stacked for the judge", "Ring Action"),
  p("great-dane-gaiting", "Great Dane on the move", "Ring Action"),
  p("lab-gaiting", "Labrador heelwork in the ring", "Ring Action"),
  p("dobermann-heel-1", "Dobermann in perfect heel", "Ring Action"),
  p("mastiff-stacked", "Mastiff standing for assessment", "Ring Action"),
  p("great-dane-stacked", "Great Dane in show stance", "Ring Action"),
  p("lab-sit", "Labrador on a steady sit", "Ring Action"),
  p("mastiff-gaiting", "Mastiff gaiting around the ring", "Ring Action"),
  p("dobermann-heel-2", "Dobermann working with the handler", "Ring Action"),
  p("lab-heelwork-crowd", "Heelwork in front of the crowd", "Ring Action"),
  p("gsd-under-tent", "Long-coat German Shepherd at the benches", "Ring Action"),
  p("mastiff-closeup", "Mastiff close-up", "Ring Action"),
  // Winners
  p("winner-labrador", "Labrador — prize presentation", "Winners"),
  p("winner-rottweiler", "Rottweiler — prize presentation", "Winners"),
  p("winner-husky", "Siberian Husky — prize presentation", "Winners"),
  // Ceremony & guests
  p("felicitation-stage", "Felicitation on the main stage", "Ceremony"),
  p("dignitaries-four", "Guests of honour at the main stage", "Ceremony"),
  p("team-group-trophies", "The AUC team with the trophies", "Ceremony"),
  p("garland-welcome-2", "Welcoming guests with garlands", "Ceremony"),
  p("garland-welcome-3", "Greetings on stage", "Ceremony"),
  p("garland-welcome-6", "Garland welcome on stage", "Ceremony"),
  p("garland-welcome-1", "A warm welcome on stage", "Ceremony"),
  p("garland-welcome-4", "Honouring our guests", "Ceremony"),
  p("garland-welcome-5", "Felicitation of a guest", "Ceremony"),
  p("judge-portrait", "Distinguished guest at the show ground", "Ceremony"),
  p("team-trio-1", "Organising team", "Ceremony"),
  p("guest-seated-1", "Guest on stage", "Ceremony"),
  p("guest-seated-2", "Guest on stage", "Ceremony"),
  p("guest-seated-3", "Guest on stage", "Ceremony"),
  // Trophies
  p("stage-trophies-wide", "The trophy stage", "Trophies"),
  p("trophy-table-1", "Championship trophies", "Trophies"),
  p("trophy-centrepiece", "Championship cup", "Trophies"),
  p("organiser-trophy-table", "Trophies lined up for the winners", "Trophies"),
  p("trophy-table-2", "Group & class trophies", "Trophies"),
  p("trophy-cups-stage", "Grand cups on stage", "Trophies"),
  p("award-plaques-1", "Award plaques", "Trophies"),
  p("award-plaques-2", "Award plaques", "Trophies"),
  p("trophy-stage-wide", "Prize table", "Trophies"),
  p("organiser-trophies", "Ready for prize-giving", "Trophies"),
  // Posters & downloads (upcoming show)
  { src: "/images/poster-judges-2026.jpg", title: "Official Poster — Judges Edition", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/poster-india-gate-2026.jpg", title: "Grand Dog Show 2026 — India Gate", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/poster-gsd-night-2026.jpg", title: "Grand Dog Show 2026 — Night Edition", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/poster-palace-2026.jpg", title: "Grand Dog Show 2026 — Palace Edition", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/poster-landscape-2026.jpg", title: "Grand Dog Show 2026 — Team Banner", category: "Posters", w: 1280, h: 853 },
  { src: "/images/poster-portrait-2026.jpg", title: "Grand Dog Show 2026 — Official Poster", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/poster-main.jpeg", title: "Official Poster", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/cat-fashion-show-poster.jpg", title: "AUC Cat Fashion Show", category: "Posters", w: 853, h: 1280 },
  { src: "/images/stall-booking-poster.jpg", title: "Book Your Stall", category: "Posters", w: 1199, h: 1312 },
  { src: "/images/event-layout.jpeg", title: "Event Layout & Plan", category: "Posters", w: 1280, h: 853 },
  { src: "/images/poster-hindi.jpeg", title: "Show Guide (Hindi)", category: "Posters", w: 1024, h: 1536 },
  { src: "/images/sponsorship.jpeg", title: "Sponsorship Tariff", category: "Posters", w: 1199, h: 1312 },
  { src: "/images/entry-form.jpeg", title: "Entry Form", category: "Posters", w: 1054, h: 1490 },
  { src: "/images/invitation.jpeg", title: "Special Guest Invitation", category: "Posters", w: 1060, h: 1484 },
];

// ---------------------------------------------------------------------------
// Cat Fashion Show — runs alongside the dog show on the same day
// ---------------------------------------------------------------------------

export const CAT_SHOW = {
  name: "AUC Cat Fashion Show",
  tagline: "A special cat show celebrating style, grace & feline beauty",
  poster: "/images/cat-fashion-show-poster.jpg",
  fee: "₹1,500",
  features: [
    { icon: "Shirt", title: "Feline Fashion Walk", text: "Dress up your cat and walk the ramp in style." },
    { icon: "Trophy", title: "Best Dressed Cat Awards", text: "Honours for the most stylish and graceful entries." },
    { icon: "Gift", title: "Attractive Prizes", text: "Trophies and prizes for the winning cats." },
    { icon: "PawPrint", title: "Open for All Cat Breeds", text: "Persian, British Shorthair, Indian cats — all welcome." },
  ],
};

// ---------------------------------------------------------------------------
// Stall booking — exhibition stalls at the show ground
// ---------------------------------------------------------------------------

export const STALLS = {
  fee: "₹10,000",
  poster: "/images/stall-booking-poster.jpg",
  contact: { name: "Rahul Ratan Maurya", phone: "9335552233" },
  types: [
    { icon: "Dog", label: "Dog / Breed Stall" },
    { icon: "Cat", label: "Cat Stall" },
    { icon: "Bird", label: "Exotic Birds Stall" },
    { icon: "Fish", label: "Aquarium & Fish Stall" },
    { icon: "Turtle", label: "Exotic Pets Stall" },
    { icon: "ShoppingCart", label: "Pet Shop & Products Stall" },
  ],
  benefits: [
    { icon: "Users", text: "Meet hundreds of visitors and pet lovers face to face" },
    { icon: "Megaphone", text: "Promote your brand, products & services" },
    { icon: "Handshake", text: "Network with breeders, kennel owners & dealers" },
    { icon: "TrendingUp", text: "Win new customers and grow your business" },
    { icon: "Award", text: "Build a strong brand identity in the pet industry" },
  ],
};

// The founder's name wasn't given in the source material — update it here.
export const FOUNDER = {
  name: "Our Founder",
  role: "Founder, Alliance for Universal Care Foundation",
  photo: "/images/founder.jpeg",
};

export const CATEGORIES = [
  "German Shepherd", "Labrador", "Golden Retriever", "Rottweiler", "Doberman", "English Mastiff",
  "Other Pure Breeds", "Indian Indie (Desi) Dogs", "Mixed Breed Dogs", "Best Pet & Fun Category",
];

// ---------------------------------------------------------------------------
// Payment — fill in upiId / bank to show them on the site. Left empty, the site
// tells people that the team shares payment details on WhatsApp.
// ---------------------------------------------------------------------------

export const PAYMENT = {
  upiId: "", // e.g. "aucfoundation@upi"
  upiName: "AUC Foundation",
  qr: {
    image: "/images/phonepe-qr.png",
    payee: "Rahul Ratan Maurya",
    app: "PhonePe",
  },
  bank: null as null | { accountName: string; accountNo: string; ifsc: string; bankName: string },
  methods: [
    { icon: "Smartphone", title: "UPI", text: "Google Pay, PhonePe, Paytm or any UPI app." },
    { icon: "Banknote", title: "Cash", text: "Pay at the registration desk, as guided by our team." },
  ],
  fees: [
    { label: "Dog Show Entry (per dog)", amount: "₹1,500" },
    { label: "Cat Fashion Show Entry (per cat)", amount: "₹1,500" },
    { label: "Exhibition / Sales Stall", amount: "₹10,000" },
  ],
  notes: [
    "Send your entry on WhatsApp first, then scan the QR code with any UPI app to pay the fee.",
    "Pay before the last date for entry (10 December 2026).",
    "After paying, tap “Share Screenshot” and send the payment screenshot on WhatsApp +91 93355 52233.",
    "Entry fee is non-refundable under any circumstances.",
  ],
};

// ---------------------------------------------------------------------------
// Vaccination & health
// ---------------------------------------------------------------------------

export const VACCINATION = {
  mandatory: [
    "Valid Anti-Rabies vaccination — original record / vaccination card must be carried",
    "Dog or cat must be healthy and fit to show",
    "No contagious disease — such animals will not be allowed in",
  ],
  dogRecommended: [
    { name: "Anti-Rabies", note: "Mandatory for entry" },
    { name: "DHPPi / Multi-vaccine", note: "Distemper, Hepatitis, Parvovirus, Parainfluenza" },
    { name: "Leptospirosis", note: "Often given with the multi-vaccine" },
    { name: "Kennel Cough", note: "Useful where many dogs meet" },
  ],
  catRecommended: [
    { name: "Anti-Rabies", note: "Mandatory for entry" },
    { name: "FVRCP (Tricat)", note: "Feline rhinotracheitis, calicivirus, panleukopenia" },
  ],
  checklist: [
    "Vaccination card / record",
    "UKC registration certificate (if registered)",
    "Secure leash & collar (carrier for cats)",
    "Drinking water & bowl",
    "Recent deworming and tick / flea treatment",
    "Entry confirmation on your phone",
  ],
};

// ---------------------------------------------------------------------------
// FAQ page — grouped
// ---------------------------------------------------------------------------

export const FAQ_GROUPS = [
  { key: "General", icon: "PawPrint", items: FAQS },
  {
    key: "Registration",
    icon: "ClipboardList",
    items: [
      { q: "How do I register?", a: "Fill in the online entry form on the Register page and press “Send Entry via WhatsApp”. You can also download the printable entry form and send it to us." },
      { q: "Can I enter more than one dog?", a: "Yes. Each dog needs its own entry, and the entry fee of ₹1,500 applies per dog." },
      { q: "Does my dog need UKC registration?", a: "If your dog is UKC-registered, enter the number and bring the certificate. Indian Indie (Desi), mixed-breed and household dogs can also take part." },
      { q: "When do entries close?", a: "The last date for entry is 10 December 2026." },
    ],
  },
  {
    key: "Payment",
    icon: "Wallet",
    items: [
      { q: "How much is the entry fee?", a: "₹1,500 per dog for the dog show and ₹1,500 per cat for the Cat Fashion Show. A stall costs ₹10,000." },
      { q: "How do I pay?", a: "By UPI or cash, as guided by our team. After you send your entry on WhatsApp, we share the payment details." },
      { q: "Is the fee refundable?", a: "No. The entry fee is non-refundable under any circumstances." },
    ],
  },
  {
    key: "Vaccination & Health",
    icon: "Syringe",
    items: [
      { q: "Which vaccination is compulsory?", a: "A valid Anti-Rabies vaccination is the minimum requirement. Carry the vaccination card / record to the show." },
      { q: "Will there be a vet at the venue?", a: "Yes. A Veterinary Support & Health Desk is part of the show ground." },
      { q: "Can a sick dog take part?", a: "No. Dogs must be healthy and fit to show, and animals with contagious diseases will not be allowed." },
    ],
  },
  {
    key: "Show Day",
    icon: "CalendarDays",
    items: [
      { q: "What time does the show start?", a: "Sunday, 20 December 2026, from 9:00 AM onwards." },
      { q: "Where is the venue?", a: "Maa Khandwari Devi P.G. College, Play Ground, Chahaniya, Chandauli (U.P.)." },
      { q: "Is there parking and food?", a: "Yes — ample parking for cars and two-wheelers, plus a food court and refreshment area." },
      { q: "Can visitors come without a dog?", a: "Yes, families and dog lovers are welcome to watch the show. Contact us for any visitor details." },
    ],
  },
  {
    key: "Cat Show & Stalls",
    icon: "Cat",
    items: [
      { q: "Can cats take part?", a: "Yes! The AUC Cat Fashion Show runs on the same day and is open to all cat breeds, with a fashion walk and Best Dressed Cat awards." },
      { q: "How do I book a stall?", a: "Stall booking costs ₹10,000. Contact Rahul Ratan Maurya on 9335552233 to book." },
    ],
  },
];

// ---------------------------------------------------------------------------
// Media / press kit
// ---------------------------------------------------------------------------

export const PRESS_KIT = [
  { title: "AUC Logo", src: "/images/logo-transparent.png", file: "AUC-Logo.png", type: "PNG" },
  { title: "Official Poster 2026", src: "/images/poster-judges-2026.jpg", file: "AUC-Grand-Dog-Show-2026-Poster.jpg", type: "JPG" },
  { title: "Judges Edition Poster", src: "/images/poster-india-gate-2026.jpg", file: "AUC-Grand-Dog-Show-2026-India-Gate.jpg", type: "JPG" },
  { title: "Night Edition Poster", src: "/images/poster-gsd-night-2026.jpg", file: "AUC-Grand-Dog-Show-2026-Night.jpg", type: "JPG" },
  { title: "Palace Edition Poster", src: "/images/poster-palace-2026.jpg", file: "AUC-Grand-Dog-Show-2026-Palace.jpg", type: "JPG" },
  { title: "Event Banner (Landscape)", src: "/images/poster-landscape-2026.jpg", file: "AUC-Grand-Dog-Show-2026-Banner.jpg", type: "JPG" },
  { title: "Event Layout & Plan", src: "/images/event-layout.jpeg", file: "AUC-Event-Layout.jpeg", type: "JPEG" },
  { title: "Cat Fashion Show Poster", src: "/images/cat-fashion-show-poster.jpg", file: "AUC-Cat-Fashion-Show.jpg", type: "JPG" },
  { title: "Show Guide (Hindi)", src: "/images/poster-hindi.jpeg", file: "AUC-Show-Guide-Hindi.jpeg", type: "JPEG" },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/event", label: "Event" },
  { href: "/participate", label: "Participate" },
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/gallery", label: "Gallery" },
  { href: "/media", label: "Media" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
