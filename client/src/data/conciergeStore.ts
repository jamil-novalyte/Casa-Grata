export type StylingInquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  room: string;
  budget: string;
  dimensions: string;
  notes: string;
  status: "new" | "in_review" | "responded";
};

export type NewsletterSignup = {
  email: string;
  createdAt: string;
};

export type AdminCurationConfig = {
  hiddenHandles: string[];
  featuredSlugs: string[];
  roomOverrides: Record<string, string>;
};

const INQUIRIES_KEY = "casa-grata-styling-inquiries";
const NEWSLETTER_KEY = "casa-grata-newsletter-signups";
const CURATION_KEY = "casa-grata-admin-curation";

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or private mode */
  }
}

export function listStylingInquiries(): StylingInquiry[] {
  return safeRead<StylingInquiry[]>(INQUIRIES_KEY, []);
}

export function saveStylingInquiry(input: Omit<StylingInquiry, "id" | "createdAt" | "status">): StylingInquiry {
  const entry: StylingInquiry = {
    ...input,
    id: `inq_${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  const current = listStylingInquiries();
  safeWrite(INQUIRIES_KEY, [entry, ...current]);
  return entry;
}

export function listNewsletterSignups(): NewsletterSignup[] {
  return safeRead<NewsletterSignup[]>(NEWSLETTER_KEY, []);
}

export function saveNewsletterSignup(email: string): NewsletterSignup {
  const clean = email.trim().toLowerCase();
  const current = listNewsletterSignups();
  const existing = current.find((item) => item.email === clean);
  if (existing) return existing;
  const entry: NewsletterSignup = { email: clean, createdAt: new Date().toISOString() };
  safeWrite(NEWSLETTER_KEY, [entry, ...current]);
  return entry;
}

export function readAdminCuration(defaultHiddenHandles: string[]): AdminCurationConfig {
  return safeRead<AdminCurationConfig>(CURATION_KEY, {
    hiddenHandles: defaultHiddenHandles,
    featuredSlugs: [
      "cream-boucle-curved-sofa",
      "marcel-olive-lounge-chair",
      "winnie-round-coffee-table",
      "cream-ceramic-table-lamp",
    ],
    roomOverrides: {},
  });
}

export function writeAdminCuration(config: AdminCurationConfig) {
  safeWrite(CURATION_KEY, config);
}
