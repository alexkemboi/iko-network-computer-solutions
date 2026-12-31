/*
 * Contact-form spam guard.
 *
 * Three layers, all invisible to real visitors:
 *  1. Form tokens: the page fetches a signed, single-use token before posting.
 *     Scripts that post straight to /api/contact never have one.
 *  2. Content scoring: fake phone numbers, sales-pitch phrases, links and
 *     self-promotion add up to a score; high scores are quarantined, not emailed.
 *  3. Repeats: the same message, or the same sender, is accepted only so often.
 */
import crypto from "node:crypto";

const TOKEN_MIN_AGE_MS = 2000; // nobody fills the form in under two seconds
const TOKEN_MAX_AGE_MS = 24 * 60 * 60 * 1000;
export const SPAM_THRESHOLD = 3;

// Stable across restarts when a secret is configured, so open forms keep working
const formSecret = () => {
  const s = process.env.CONTACT_FORM_SECRET || process.env.IKONEX_SETTINGS_KEY;
  if (s) return crypto.createHash("sha256").update(`contact-form|${s}`).digest();
  formSecret.random ||= crypto.randomBytes(32);
  return formSecret.random;
};

const sign = (body) => crypto.createHmac("sha256", formSecret()).update(body).digest("base64url");

export const issueFormToken = (now = Date.now()) => {
  const body = `${now.toString(36)}.${crypto.randomBytes(9).toString("base64url")}`;
  return `${body}.${sign(body)}`;
};

// Nonces already spent, kept until their token would have expired anyway
const usedNonces = new Map();

/**
 * Returns "ok", "missing" (no token or not ours: treat as a bot),
 * "stale" (expired or signed by an old secret: ask the visitor to refresh),
 * "early" (submitted faster than a person can) or "reused".
 */
export const checkFormToken = (token, now = Date.now()) => {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return "missing";
  const [ts, nonce, sig] = parts;
  const issued = parseInt(ts, 36);
  if (!Number.isFinite(issued) || !nonce) return "missing";
  const expected = Buffer.from(sign(`${ts}.${nonce}`));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return "stale";
  const age = now - issued;
  if (age > TOKEN_MAX_AGE_MS || age < -60_000) return "stale";
  if (age < TOKEN_MIN_AGE_MS) return "early";
  for (const [n, exp] of usedNonces) if (exp < now) usedNonces.delete(n);
  if (usedNonces.has(nonce)) return "reused";
  usedNonces.set(nonce, issued + TOKEN_MAX_AGE_MS);
  return "ok";
};

// ---- content scoring --------------------------------------------------------
export const isFakePhone = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return false;
  if (digits.length < 9 || digits.length > 15) return true;
  if (/^(\d)\1+$/.test(digits)) return true; // 0000000000, 7777777777
  if (/^\d0+$/.test(digits)) return true; // 1000000000
  if ("01234567890123456789".includes(digits) || "98765432109876543210".includes(digits)) return true;
  return false;
};

// Phrases from unsolicited sales pitches and form-spam campaigns
const PITCH_PATTERNS = [
  [/you pay nothing|no (?:upfront )?(?:cost|fees?|commission)|free of charge listing/i, 2],
  [/(?:send|reply|answer|write)(?: (?:me|us|back))?(?: with)? ["“']?yes["”']?/i, 2],
  [/register yourself|sign up (?:yourself|for free) at/i, 1],
  [/(?:no interest|not interested)\?|i will stop (?:writing|emailing|contacting)|stop writing|unsubscribe|opt[- ]out/i, 1],
  [/some time ago i (?:wrote|reached out|contacted)|following up on my (?:previous|last|earlier) (?:message|email)/i, 1],
  [/\bseo\b|backlinks?|guest posts?|domain authority|first page of google|rank(?:ing)? (?:your|on) google|web traffic|organic traffic/i, 2],
  [/crypto|bitcoin|forex|casino|betting tips|binary options|investment opportunity|loan offer/i, 2],
  [/lead generation|cold (?:email|outreach)|virtual assistant services|outsourc(?:e|ing) (?:your|our)/i, 1],
  [/\b(?:catalog(?:ue)?|directory|marketplace) for (?:travellers|travelers|tourists|businesses)\b|list(?:ing)? your (?:business|property|hotel)/i, 1],
];

const URL_RE = /\bhttps?:\/\/\S+|\bwww\.\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|info|biz|io|co|xyz|site|online|top|ru|shop|store|click|link)\b/gi;

export const scoreMessage = ({ name = "", email = "", phone = "", message = "" }) => {
  const reasons = [];
  let score = 0;
  const add = (points, reason) => {
    score += points;
    reasons.push(reason);
  };

  if (isFakePhone(phone)) add(2, "fake phone number");

  for (const [re, points] of PITCH_PATTERNS) {
    const m = message.match(re);
    if (m) add(points, `phrase: "${m[0].slice(0, 40)}"`);
  }

  const links = message.match(URL_RE) || [];
  if (links.length >= 3) add(2, `${links.length} links`);
  else if (links.length) add(1, "contains a link");

  const domain = String(email).split("@")[1]?.toLowerCase();
  if (domain && !/^(gmail|yahoo|outlook|hotmail|icloud|live|aol|proton(?:mail)?|ymail)\./.test(domain) &&
      message.toLowerCase().includes(domain)) {
    add(1, "promotes the sender's own domain");
  }

  if (/[Ѐ-ӿ一-鿿]/.test(message)) add(1, "foreign script");
  if (/https?:\/\//i.test(name)) add(3, "link in name");

  return { score, reasons, spam: score >= SPAM_THRESHOLD };
};

// ---- repeats ------------------------------------------------------------------
const seen = new Map(); // key -> expiry
export const isRepeat = (key, windowMs, now = Date.now()) => {
  for (const [k, exp] of seen) if (exp < now) seen.delete(k);
  if (seen.has(key)) return true;
  seen.set(key, now + windowMs);
  return false;
};

export const messageFingerprint = (message) =>
  crypto.createHash("sha256").update(String(message).toLowerCase().replace(/\W+/g, " ").trim()).digest("hex");
