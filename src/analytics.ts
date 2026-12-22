const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
export const analyticsAvailable = import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(id ?? "");
export const preferenceKey = "portfolio.analytics";
export type Preference = "accepted" | "rejected";

export function readPreference(): Preference | null {
  try {
    const value = localStorage.getItem(preferenceKey);
    if (value === "accepted" || value === "rejected") return value;
  } catch {
    // Storage may be blocked. Consent then lasts only for the current page.
  }
  return null;
}

type PortfolioEvent =
  | "resume_download" | "resume_request" | "github_click" | "linkedin_click"
  | "project_view" | "project_demo_click" | "blog_click" | "contact_submit";

const browser = window as Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;

};
let initialized = false;
let enabled = false;
const seen = new Set<Element>();

export function track(event: PortfolioEvent) {
  if (enabled) browser.gtag?.("event", event);
}

function handleLink(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link) return;
  if (link.closest("#blog")) track("blog_click");
  if (link.pathname === "/assets/Sumit_Pandey_Resume.pdf") track("resume_download");
  if (/^(www\.)?github\.com$/.test(link.hostname)) track("github_click");
  if (/^(www\.)?linkedin\.com$/.test(link.hostname)) track("linkedin_click");
}

function initialize() {
  // Enhanced measurement can read the address directly. Keep only known anchors.
  const hash = location.hash;
  const anchor = [...document.querySelectorAll("header[id], main section[id]")]
    .some((section) => "#" + section.id === hash) ? hash : "";
  if (location.search || hash !== anchor) {
    history.replaceState(history.state, "", location.pathname + anchor);
  }
  const referrer = document.referrer ? new URL(document.referrer) : null;
  browser.dataLayer ??= [];
  browser.gtag ??= function () {
    browser.dataLayer?.push(arguments);
  };
  const tag = browser.gtag;
  tag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  tag("js", new Date());
  // One automatic page_view for this single-page site.
  tag("config", id, {
    page_location: location.origin + "/",
    page_referrer: referrer?.origin ?? "",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);
  initialized = true;
}

export function enableAnalytics() {
  if (!analyticsAvailable) return;
  Reflect.set(browser, `ga-disable-${id}`, false);
  if (!initialized) initialize();
  enabled = true;
  document.addEventListener("click", handleLink, true);
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!enabled || !entry.isIntersecting || seen.has(entry.target)) continue;
      seen.add(entry.target);
      observer.unobserve(entry.target);
      browser.gtag?.("event", "section_view", { section_id: entry.target.id });
    }
  }, { rootMargin: "-15% 0px -15% 0px" });
  document.querySelectorAll("header[id], main section[id]").forEach((section) => {
    if (!seen.has(section)) observer.observe(section);
  });
  return () => {
    enabled = false;
    Reflect.set(browser, `ga-disable-${id}`, true);
    observer.disconnect();
    document.removeEventListener("click", handleLink, true);
  };
}
