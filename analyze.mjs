import fs from "fs";
const html = fs.readFileSync("framer_home.html", "utf8");

// Font names in framer format
const framerFonts = [...html.matchAll(/--framer-font-family:\s*"([^"]+)"/g)].map(m => m[1]);
console.log("Framer fonts:", [...new Set(framerFonts)]);

// Top colors
const rgbMatches = [...html.matchAll(/rgba?\([0-9\s,\.]+\)/g)].map(m => m[0]);
const hexMatches = [...html.matchAll(/#[0-9a-fA-F]{3,6}/g)].map(m => m[0].toLowerCase());
const allColors = [...rgbMatches, ...hexMatches];
const counts = {};
allColors.forEach(c => counts[c] = (counts[c] || 0) + 1);
console.log("Top colors:", Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 20));
