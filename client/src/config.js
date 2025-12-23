const DEFAULT_API_BASE_URL = "http://localhost:8800/api";

const trimTrailingSlash = (url) => url.replace(/\/+$/, "");

const deriveUploadsUrl = (apiUrl) => {
  const normalized = trimTrailingSlash(apiUrl);
  if (normalized.endsWith("/api")) {
    return `${normalized.slice(0, -4)}/upload`;
  }
  return `${normalized}/upload`;
};

export const API_BASE_URL = trimTrailingSlash(
  import.meta.env.VITE_API_URL ?? DEFAULT_API_BASE_URL
);

export const UPLOAD_BASE_URL = trimTrailingSlash(
  import.meta.env.VITE_UPLOAD_URL ?? deriveUploadsUrl(API_BASE_URL)
);
