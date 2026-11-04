// Derives the 9:16 composition (composition-vertical/index.html) from the landscape composition.
// Same timeline, score, captures and overlays; only layout/camera constants change.
// Usage: node make-vertical.cjs   (run from anywhere)
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../..");
const src = path.join(root, "composition/index.html");
const outDir = path.join(root, "composition-vertical");
let s = fs.readFileSync(src, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw new Error("missing: " + a); s = s.split(a).join(b); };

// canvas
rep('data-resolution="landscape"', 'data-resolution="portrait"');
rep('content="width=1920, height=1080"', 'content="width=1080, height=1920"');
rep("html, body { width: 1920px; height: 1080px;", "html, body { width: 1080px; height: 1920px;");
rep("#root { position: relative; width: 1920px; height: 1080px;", "#root { position: relative; width: 1080px; height: 1920px;");
rep('data-width="1920" data-height="1080"', 'data-width="1080" data-height="1920"');
rep('<svg id="grain" width="1920" height="1080"', '<svg id="grain" width="1080" height="1920"');
rep('<rect width="1920" height="1080"', '<rect width="1080" height="1920"');
rep('<div id="m4" data-motion-blur="off" style="position:absolute;left:0;top:0;width:1920px;height:1080px">', '<div id="m4" data-motion-blur="off" style="position:absolute;left:0;top:0;width:1080px;height:1920px">');

// scene 1
rep("#s1 .glow { position: absolute; width: 1400px; height: 900px; left: 260px; top: 90px;", "#s1 .glow { position: absolute; width: 1000px; height: 1300px; left: 40px; top: 300px;");
rep("#s1-line { position: absolute; left: 0; right: 0; top: 380px;", "#s1-line { position: absolute; left: 0; right: 0; top: 760px;");
rep("font-weight: 300; font-size: 112px; line-height: 1.05;", "font-weight: 300; font-size: 92px; line-height: 1.08;");
rep("#s1-mark { position: absolute; left: 0; right: 0; top: 388px;", "#s1-mark { position: absolute; left: 0; right: 0; top: 800px;");
rep("font-weight: 400; font-size: 168px; letter-spacing: -0.025em; line-height: 1; }", "font-weight: 400; font-size: 134px; letter-spacing: -0.025em; line-height: 1; }");
rep("top: 620px; height: 110px; }", "top: 990px; height: 110px; }");
rep("#s1-rule { position: absolute; left: 50%; top: 730px; width: 760px; height: 1px; margin-left: -380px;", "#s1-rule { position: absolute; left: 50%; top: 1100px; width: 760px; height: 1px; margin-left: -380px;");

// cream stage + browser: browser sits in the lower half, text stacks above
rep("#ground .floor { position: absolute; left: 700px; right: 0; bottom: 0; height: 260px;", "#ground .floor { position: absolute; left: 0; right: 0; bottom: 0; height: 420px;");
rep("perspective-origin: 70% 50%;", "perspective-origin: 50% 66%;");
rep("#browser { position: absolute; left: 240px; top: 68px;", "#browser { position: absolute; left: -180px; top: 700px;");
s = s.replace(/tl\.(to|fromTo)\("#browser",[\s\S]*?\);/g, (m) =>
  m.replace(/x: (\d+)/g, (_, n) => "x: " + Math.round((n - 280) * 0.15))
   .replace(/scale: (0\.\d+)/g, (_, n) => "scale: " + (n * 0.94).toFixed(3))
   .replace(/rotationY: (-?\d+)/g, (_, n) => "rotationY: " + Math.round(n * 0.55))
   .replace(/rotationX: (\d+)/g, (_, n) => "rotationX: " + (Number(n) + 4))
   .replace(/y: (\d+), z:/g, "y: $1, z:"));

// text column on top
rep(".col { position: absolute; left: 112px; top: 0; width: 600px; height: 1080px; }", ".col { position: absolute; left: 84px; top: 0; width: 912px; height: 820px; }");
rep(".eyebrow { position: absolute; left: 0; top: 326px;", ".eyebrow { position: absolute; left: 0; top: 290px;");
rep(".head { position: absolute; left: 0; top: 376px;", ".head { position: absolute; left: 0; top: 342px;");
rep(".sub { position: absolute; left: 0; font: 400 21px/1.5 var(--sans); color: var(--muted); width: 470px; }", ".sub { position: absolute; left: 0; font: 400 30px/1.4 var(--sans); color: var(--muted); width: 860px; }");
rep('<span class="ln"><span>Discover</span></span><span class="ln"><span>Christian</span></span><span class="ln"><span>theological</span></span><span class="ln"><span><em>books.</em></span></span>',
    '<span class="ln"><span>Discover Christian</span></span><span class="ln"><span>theological <em>books.</em></span></span>');
rep('<div class="head" style="font-size:104px">', '<div class="head" style="font-size:112px">');
rep('<div class="head" style="font-size:74px">', '<div class="head" style="font-size:84px">');
rep('<span class="ln"><span>Connecting</span></span><span class="ln"><span>Christian readers</span></span><span class="ln"><span>across the</span></span><span class="ln"><span><em>Philippines.</em></span></span>',
    '<span class="ln"><span>Connecting Christian</span></span><span class="ln"><span>readers across</span></span><span class="ln"><span>the <em>Philippines.</em></span></span>');
s = s.replace(/data-layout-allow-overlap style="top:720px">/g, 'data-layout-allow-overlap style="top:634px">');

// montage: text on top, shots centred below
rep("#s5-text { position: absolute; left: 112px; top: 380px; width: 560px;", "#s5-text { position: absolute; left: 84px; top: 344px; width: 912px;");
rep("#s5-count { position: absolute; left: 112px; top: 326px;", "#s5-count { position: absolute; left: 84px; top: 290px;");
rep('<span class="ln"><span>Built for readers.</span></span><span class="ln"><span>Made for the</span></span><span class="ln"><span><em>community.</em></span></span>',
    '<span class="ln"><span>Built for readers.</span></span><span class="ln"><span>Made for the <em>community.</em></span></span>');
rep("const C = [1235, 540];", "const C = [540, 1230];");
rep('crop($("#m0"), { x: 130, y: 96, w: 900, h: 560 }, 1100, 684, C);', 'crop($("#m0"), { x: 150, y: 110, w: 720, h: 560 }, 940, 731, C);');
rep('crop($("#m1"), { x: 150, y: 120, w: 1140, h: 720 }, 1100, 694, C);', 'crop($("#m1"), { x: 160, y: 130, w: 560, h: 760 }, 700, 950, C);');
rep('crop($("#m2"), { x: 150, y: 56, w: 1140, h: 760 }, 1100, 733, C);', 'crop($("#m2"), { x: 150, y: 56, w: 1140, h: 760 }, 940, 627, C);');
rep('crop($("#m3"), { x: 140, y: 64, w: 1160, h: 720 }, 1100, 683, C);', 'crop($("#m3"), { x: 140, y: 64, w: 760, h: 900 }, 860, 1018, C);');
rep('crop($("#m5"), { x: 120, y: 1440, w: 1200, h: 408 }, 1160, 394, C);', 'crop($("#m5"), { x: 120, y: 1440, w: 1200, h: 408 }, 960, 326, C);');
rep('c.style.left = (C[0] - 550) + "px"; c.style.top = "930px";', 'c.style.left = "84px"; c.style.right = "84px"; c.style.textAlign = "center"; c.style.top = "1730px";');

// final frame
rep("#seal { position: absolute; left: 50%; top: 120px;", "#seal { position: absolute; left: 50%; top: 600px;");
rep("#s6-title { position: absolute; left: 0; right: 0; top: 486px; text-align: center; font-family: var(--serif); font-weight: 500; font-size: 84px;", "#s6-title { position: absolute; left: 0; right: 0; top: 980px; text-align: center; font-family: var(--serif); font-weight: 500; font-size: 70px;");
rep("#s6-tag { position: absolute; left: 0; right: 0; top: 600px;", "#s6-tag { position: absolute; left: 60px; right: 60px; top: 1090px;");
rep("font-style: italic; font-weight: 400; font-size: 46px; color: var(--muted); }", "font-style: italic; font-weight: 400; font-size: 46px; line-height: 1.2; color: var(--muted); }");
rep("width: max-content; top: 702px;", "width: max-content; top: 1210px;");
rep("#s6-shelf { left: 0; right: 0; justify-content: center; bottom: 0; height: 120px; }", "#s6-shelf { left: 0; right: 0; justify-content: center; bottom: 0; height: 140px; }");
rep('const shelf6 = buildShelf($("#s6-shelf"), 30, 1.35, SPINE);', 'const shelf6 = buildShelf($("#s6-shelf"), 40, 1.5, SPINE);');
rep("tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: \"back.out(1.4)\" }, 35.4 + Math.abs(i - 14.5) * 0.035)", "tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: \"back.out(1.4)\" }, 35.4 + Math.abs(i - 19.5) * 0.03)");

fs.mkdirSync(outDir, { recursive: true });
fs.cpSync(path.join(root, "composition/assets"), path.join(outDir, "assets"), { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), s);
console.log("wrote", path.join(outDir, "index.html"));
