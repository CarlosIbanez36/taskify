const REDIRECT_BASE_URL = "https://taskify.invalid";
const AUTH_ROUTES = /^\/(login|register)(\/|$)/i;
const UNSAFE_CHARACTERS = /[\u0000-\u001f\u007f\\]/;

export const DEFAULT_REDIRECT = "/dashboard";

export function getSafeRedirect(from) {
  if (typeof from !== "string") {
    return DEFAULT_REDIRECT;
  }

  const candidate = from.trim();

  if (
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    UNSAFE_CHARACTERS.test(candidate)
  ) {
    return DEFAULT_REDIRECT;
  }

  let url;

  try {
    url = new URL(candidate, REDIRECT_BASE_URL);
  } catch {
    return DEFAULT_REDIRECT;
  }

  if (url.origin !== REDIRECT_BASE_URL || AUTH_ROUTES.test(url.pathname)) {
    return DEFAULT_REDIRECT;
  }

  return `${url.pathname}${url.search}${url.hash}`;
}
