// Measures element rects (CSS px, document coords) on the live pages so overlays line up with the screenshots.
// puppeteer-core ships with the hyperframes CLI; override with PUPPETEER_CORE if needed
const { execSync } = require("child_process");
const puppeteer = require(process.env.PUPPETEER_CORE || require("path").join(execSync("npm root -g").toString().trim(), "hyperframes/node_modules/puppeteer-core"));
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const fs = require("fs"), path = require("path");
const BASE = "https://teolohiya.site";

const pages = {
  home: { url: "/", w: 1440 },
  browse: { url: "/browse", w: 1440 },
  book0: { url: "/book/0168cbfe-9189-4b85-9ce9-090ee307d501", w: 1440 },
  book1: { url: "/book/90d552d9-6c4e-4d80-a2a7-3df9d0ec8d00", w: 1440 },
  guidelines: { url: "/guidelines", w: 1440 },
  sell: { url: "/sell", w: 1440 },
  mhome: { url: "/", w: 430 },
};

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
  const out = {};
  for (const [k, p] of Object.entries(pages)) {
    const page = await browser.newPage();
    await page.setViewport({ width: p.w, height: 900, deviceScaleFactor: 1 });
    await page.goto(BASE + p.url, { waitUntil: "networkidle0", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 2500));
    out[k] = await page.evaluate(() => {
      const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.left + scrollX), y: Math.round(b.top + scrollY), w: Math.round(b.width), h: Math.round(b.height) }; };
      const byText = (sel, t) => [...document.querySelectorAll(sel)].find((e) => e.textContent.trim() === t);
      const res = { docH: document.documentElement.scrollHeight };
      res.h1 = r(document.querySelector("main h1"));
      res.search = r(document.querySelector("form[role=search]"));
      res.q = r(document.querySelector("#q"));
      for (const c of ["Reformed Theology", "Puritan Literature", "Systematic Theology", "Church History", "All 15 categories"]) res["cat:" + c] = r(byText("main a", c));
      res.spines = r(document.querySelector("main [aria-hidden].flex"));
      res.recent = r(byText("main h2", "Recently listed"));
      for (const id of ["category", "condition", "location", "min", "max"]) res["f:" + id] = r(document.getElementById(id));
      res.cards = [...document.querySelectorAll("main a[href^='/book/']")].map(r);
      res.contact = r(byText("a", "Contact seller"));
      res.report = r(byText("button", "Report this listing"));
      res.disclaimer = r([...document.querySelectorAll("main p")].find((e) => /handle payments/.test(e.textContent)));
      res.dl = r(document.querySelector("main dl"));
      res.gallery = r(document.querySelector("main .aspect-\\[3\\/4\\], main img")?.closest("div"));
      res.imgs = [...document.querySelectorAll("main img")].map((i) => ({ ...r(i), src: i.currentSrc.slice(0, 80) }));
      res.mainH1 = r(document.querySelector("main h1"));
      res.footer = r(document.querySelector("footer"));
      res.guideHeads = [...document.querySelectorAll("main h2")].slice(0, 12).map((h) => ({ t: h.textContent.trim(), ...r(h) }));
      return res;
    });
    await page.close();
  }
  fs.writeFileSync(path.resolve(__dirname, "../rects.json"), JSON.stringify(out, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
