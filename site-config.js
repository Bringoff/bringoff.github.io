const SITE_DOMAIN = "artem.fyi";
const SITE_URL = `https://${SITE_DOMAIN}`;
const SITE_EMAILS = {
  hello: `hello@${SITE_DOMAIN}`,
  binny: `binny@${SITE_DOMAIN}`,
};

if (typeof window !== "undefined") {
  window.SITE = { DOMAIN: SITE_DOMAIN, URL: SITE_URL, EMAILS: SITE_EMAILS };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-site-email]").forEach((el) => {
      const email = SITE_EMAILS[el.dataset.siteEmail];
      if (email) el.href = `mailto:${email}`;
    });

    document.querySelectorAll("[data-site-url]").forEach((el) => {
      const url = `${SITE_URL}${el.dataset.siteUrl}`;
      if (el.tagName === "A") el.href = url;
      if (el.hasAttribute("data-site-url-text")) el.textContent = url;
    });
  });
}
