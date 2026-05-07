import fs from "fs";
import path from "path";

const POSTS_DIR = path.join(process.cwd(), "posts");

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function extractDateFromFilename(filename) {
  // Match patterns like 2026-05-04 anywhere in the filename
  const match = filename.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, y, m, d] = match;
    return { iso: `${y}-${m}-${d}`, year: y, month: m, day: d };
  }
  return null;
}

function extractTitle(html) {
  const m = html.match(/<title>([^<]+)<\/title>/i);
  if (m) return m[1].trim();
  const h1 = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  if (h1) return h1[1].trim();
  return "Untitled";
}

function extractSubtitle(html) {
  const m = html.match(/class=["']subtitle["'][^>]*>([^<]+)/i);
  if (m) return m[1].trim().replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
  return null;
}

function extractBody(html) {
  // Get content between <body> and </body>
  const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!m) return html;
  let body = m[1];
  // Strip the original <header>...</header> (we render our own)
  body = body.replace(/<header[\s\S]*?<\/header>/i, "");
  // Strip the original <footer>...</footer> (we render our own)
  body = body.replace(/<footer[\s\S]*?<\/footer>/i, "");
  return body.trim();
}

function summarize(html, maxLen = 220) {
  // Try to grab the first <p> outside of toc
  const stripped = html
    .replace(/<div class=["']toc["'][\s\S]*?<\/div>/i, "")
    .replace(/<header[\s\S]*?<\/header>/i, "");
  const p = stripped.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  if (!p) return "";
  let text = p[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  text = text.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&mdash;/g, "—").replace(/&ndash;/g, "–");
  if (text.length > maxLen) text = text.slice(0, maxLen).trim() + "…";
  return text;
}

function formatDateLong(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  const monthName = MONTHS[parseInt(m, 10) - 1];
  return `${monthName} ${parseInt(d, 10)}, ${y}`;
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".html"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.html$/, "");
    const fullPath = path.join(POSTS_DIR, file);
    const html = fs.readFileSync(fullPath, "utf-8");
    const date = extractDateFromFilename(file);
    return {
      slug,
      title: extractTitle(html),
      subtitle: extractSubtitle(html),
      excerpt: summarize(html),
      date: date?.iso || null,
      dateDisplay: date ? formatDateLong(date.iso) : "",
    };
  });
  // newest first
  posts.sort((a, b) => (a.date && b.date ? b.date.localeCompare(a.date) : 0));
  return posts;
}

export function getPost(slug) {
  const file = `${slug}.html`;
  const fullPath = path.join(POSTS_DIR, file);
  if (!fs.existsSync(fullPath)) return null;
  const html = fs.readFileSync(fullPath, "utf-8");
  const date = extractDateFromFilename(file);
  return {
    slug,
    title: extractTitle(html),
    subtitle: extractSubtitle(html),
    body: extractBody(html),
    date: date?.iso || null,
    dateDisplay: date ? formatDateLong(date.iso) : "",
  };
}

export function getPostSlugs() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.replace(/\.html$/, ""));
}
