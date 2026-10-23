import { clsx, type ClassValue } from "clsx";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password: string) => {
  const errors = [];

  if (password.length < 8) {
    errors.push("8 characters");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("1 uppercase letter");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("1 lowercase letter");
  }
  if (!/\d/.test(password)) {
    errors.push("1 number");
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push("1 special character");
  }

  if (errors.length === 0) {
    return null;
  } else {
    return `Password must contain at least ${errors.join(", ")}.`;
  }
};

export const normalizeUrl = (url: string): string => {
  try {
    let normalized = url.replace(/^https?:\/\//, "");

    normalized = normalized.split("/")[0];

    return normalized;
  } catch (error) {
    console.warn("Failed to normalize URL:", url, error);
    return url;
  }
};

export const getSiteConfig = () => {
  const siteUrl =
    (typeof window !== "undefined" &&
      (window as any)?.ZIPLINKS_CONFIG?.siteUrl) ||
    import.meta.env.VITE_SITE_URL;

  const apiUrl = import.meta.env.VITE_NODE_URI;

  if (!apiUrl) {
    toast("API URL is not configured");
    throw new Error("API URL is not configured");
  }

  if (!siteUrl) {
    toast("Site URL is not configured");
    throw new Error("Site URL is not configured");
  }

  return {
    SITE_URL: siteUrl,
    API_BASE_URL: apiUrl,
  };
};

export const getShortUrl = (shortCode: string) => {
  const { SITE_URL } = getSiteConfig();
  const origin = /^https?:\/\//i.test(SITE_URL)
    ? SITE_URL
    : `https://${SITE_URL}`;

  return `${origin.replace(/\/+$/, "")}/${shortCode}`;
};

export const getShortLabel = (shortCode: string) =>
  `${normalizeUrl(getShortUrl(shortCode))}/${shortCode}`;

export const toAbsoluteUrl = (url: string) =>
  /^https?:\/\//i.test(url) ? url : `https://${url}`;

export const toAlias = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9-]/g, "");

export const pluralize = (count: number, word: string) =>
  `${count.toLocaleString()} ${word}${count === 1 ? "" : "s"}`;

export const formatTimeAgo = (date: string, now = Date.now()) => {
  const minutes = Math.floor((now - new Date(date).getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${pluralize(hours, "hour")} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${pluralize(days, "day")} ago`;
  return new Date(date).toLocaleDateString([], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const copyToClipboard = async (text: string, message: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
    return true;
  } catch {
    toast.error("Could not copy the link. Please copy it manually.");
    return false;
  }
};

export const isValidUrl = (string: string) => {
  try {
    const trimmedUrl = string.trim();

    if (!trimmedUrl) return false;

    const urlObj = new URL(toAbsoluteUrl(trimmedUrl));

    if (
      !urlObj.hostname ||
      urlObj.hostname === "localhost" ||
      urlObj.hostname === "127.0.0.1"
    ) {
      return false;
    }

    if (!urlObj.hostname.includes(".")) {
      return false;
    }

    return true;
  } catch (_) {
    return false;
  }
};

export const sortDeviceBreakdown = (
  devices: Array<{ name: string; value: number }>
) => {
  if (!devices || devices.length === 0) return devices;

  const others = devices.filter((d) => d.name.toLowerCase() === "others");
  const nonOthers = devices
    .filter((d) => d.name.toLowerCase() !== "others")
    .sort((a, b) => b.value - a.value);

  return [...nonOthers, ...others];
};

export const sortGeoDistribution = (
  countries: Array<{
    country: string;
    clicks: number;
    percentage: number | string;
  }>
) => {
  if (!countries || countries.length === 0) return countries;

  const others = countries.filter((c) => c.country.toLowerCase() === "others");
  const nonOthers = countries
    .filter((c) => c.country.toLowerCase() !== "others")
    .sort((a, b) => b.clicks - a.clicks);

  return [...nonOthers, ...others];
};
