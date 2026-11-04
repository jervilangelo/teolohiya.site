// Captures real screenshots of the live teolohiya.site at 2x DPR for the brag video.
// Seller display names are swapped for a neutral stand-in ("A fellow reader") for privacy.
// puppeteer-core ships with the hyperframes CLI; override with PUPPETEER_CORE if needed
const { execSync } = require("child_process");
const puppeteer = require(process.env.PUPPETEER_CORE || require("path").join(execSync("npm root -g").toString().trim(), "hyperframes/node_modules/puppeteer-core"));
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const path = require("path");
const OUT = path.resolve(__dirname, "../shots");
require("fs").mkdirSync(OUT, { recursive: true });

const BASE = "https://teolohiya.site";
const W = 1440, H = 900;

async function prep(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // privacy: replace real seller display names
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walk.nextNode())) {
      if (/Jervil|De Leon/i.test(n.nodeValue)) n.nodeValue = "A fellow reader";
      if (/thebruisedpilgrim/i.test(n.nodeValue)) n.nodeValue = "";
    }
    // reveal-on-scroll content: force visible
    document.querySelectorAll(".rise,.reveal,[data-reveal]").forEach((el) => {
      el.style.animation = "none"; el.style.opacity = "1"; el.style.transform = "none";
    });
    // hide skip link / caret
    const s = document.querySelector('a[href="#main"]'); if (s) s.style.display = "none";
  });
  await new Promise((r) => setTimeout(r, 600));
}

async function shot(browser, url, name, opts = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width: opts.w || W, height: opts.h || H, deviceScaleFactor: 2 });
  await page.goto(BASE + url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));
  // scroll through to trigger lazy content, then back
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 1500));
  await prep(page);
  if (opts.before) await opts.before(page);
  await page.screenshot({ path: path.join(OUT, name + ".png"), fullPage: !!opts.full });
  const links = await page.evaluate(() => [...document.querySelectorAll("a[href^='/book/']")].map((a) => a.getAttribute("href")));
  const text = await page.evaluate(() => document.body.innerText.slice(0, 1500));
  console.log("==", name, url, "\n", text.replace(/\n+/g, " | ").slice(0, 700));
  await page.close();
  return links;
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true, args: ["--hide-scrollbars"],
  });
  const books = await shot(browser, "/", "home-full", { full: true });
  await shot(browser, "/", "home");
  await shot(browser, "/browse", "browse-full", { full: true });
  for (const c of ["Reformed Theology", "Puritan Literature", "Systematic Theology", "Church History"]) {
    await shot(browser, "/browse?category=" + encodeURIComponent(c), "cat-" + c.split(" ")[0].toLowerCase(), { full: true });
  }
  const uniq = [...new Set(books)];
  for (let i = 0; i < uniq.length; i++) await shot(browser, uniq[i], "book-" + i, { full: true });
  await shot(browser, "/guidelines", "guidelines-full", { full: true });
  await shot(browser, "/sell", "sell", { full: true });
  // vertical captures
  await shot(browser, "/", "m-home-full", { w: 430, h: 932, full: true });
  if (uniq[0]) await shot(browser, uniq[0], "m-book-0", { w: 430, h: 932, full: true });
  await shot(browser, "/browse", "m-browse-full", { w: 430, h: 932, full: true });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
