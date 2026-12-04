import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

global.window = global;

function load(relativePath) {
  const text = fs.readFileSync(relativePath, "utf8");
  assertAscii(relativePath, text);
  vm.runInThisContext(text, { filename: relativePath });
}

function assertAscii(file, text) {
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) > 126) {
      throw new Error(file + " has a non-ASCII character at index " + i + ": " + text[i]);
    }
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

load("js/questions.js");
load("js/report-templates.js");
load("js/scoring.js");
load("js/pdf-generator.js");

const items = global.ITEM_BANK;
const content = global.REPORT_CONTENT;
const scoring = global.VirtueScoring;

const expectedParts = {
  Prudence: {
    Memory: 3,
    Understanding: 3,
    Docility: 3,
    Shrewdness: 3,
    Reason: 3,
    Foresight: 3,
    Circumspection: 3,
    Caution: 4,
  },
  Justice: { "Do good": 12, "Avoid evil": 13 },
  Fortitude: {
    Attack: 8,
    Endurance: 8,
    Magnanimity: 3,
    Patience: 3,
    Perseverance: 3,
  },
  Temperance: { Shamefacedness: 12, Honesty: 13 },
};

assert(items.length === 100, "expected 100 items, got " + items.length);

const ids = new Set();
const texts = new Set();
const counts = {};

for (const item of items) {
  assert(!ids.has(item.id), "duplicate id " + item.id);
  ids.add(item.id);
  assert(!texts.has(item.text), "duplicate text " + item.id);
  texts.add(item.text);
  assert(typeof item.text === "string" && item.text.endsWith("."), item.id + " text should end with a period");
  assert(item.text.length >= 40 && item.text.length <= 280, item.id + " text length out of range");
  assert(typeof item.reverse === "boolean", item.id + " reverse flag");
  assert(typeof item.source_note === "string" && /^ST II-II, Q\.\d+/.test(item.source_note), item.id + " source");
  assert(expectedParts[item.virtue], item.id + " virtue");
  assert(Object.prototype.hasOwnProperty.call(expectedParts[item.virtue], item.integral_part), item.id + " part");
  const key = item.virtue + "|" + item.integral_part;
  counts[key] = (counts[key] || 0) + 1;
  const partItems = items.filter((candidate) => candidate.virtue === item.virtue && candidate.integral_part === item.integral_part);
  if (partItems.length === counts[key] && counts[key] === expectedParts[item.virtue][item.integral_part]) {
    const reverses = partItems.filter((candidate) => candidate.reverse).length;
    assert(reverses >= 1 && reverses < partItems.length, key + " needs a mix of forward and reverse items");
  }
}

for (const virtue of Object.keys(expectedParts)) {
  let total = 0;
  for (const part of Object.keys(expectedParts[virtue])) {
    const key = virtue + "|" + part;
    assert(counts[key] === expectedParts[virtue][part], key + " count " + counts[key]);
    total += counts[key];
    const block = content.parts[key];
    assert(block && block.high && block.low && block.label && block.citation, "missing part copy " + key);
    assert(block.high.length > 120 && block.low.length > 120, "short part copy " + key);
    assert(!/TODO|TBD|lorem/i.test(block.high + block.low), "placeholder in " + key);
  }
  assert(total === 25, virtue + " total");
  const virtueBlock = content.virtues[virtue];
  assert(virtueBlock && virtueBlock.definition && virtueBlock.high && virtueBlock.low, "missing virtue copy " + virtue);
}

assert(content.disclaimer.length > 200, "disclaimer");
assert(content.reading.includes("2.50") && content.reading.includes("3.50"), "reading guide thresholds");
assert(content.sources.includes("Question 49") && content.sources.includes("shamefacedness"), "sources");

assert(scoring.bandFor(2.49) === "Low", "2.49 low");
assert(scoring.bandFor(2.5) === "Average", "2.50 average");
assert(scoring.bandFor(3.5) === "Average", "3.50 average");
assert(scoring.bandFor(3.51) === "High", "3.51 high");
assert(scoring.scoredValue({ reverse: true }, 1) === 5, "reverse 1");
assert(scoring.scoredValue({ reverse: true }, 5) === 1, "reverse 5");
assert(scoring.scoredValue({ reverse: false }, 4) === 4, "forward 4");

function profile(high) {
  const answers = {};
  for (const item of items) {
    answers[item.id] = high ? (item.reverse ? 1 : 5) : (item.reverse ? 5 : 1);
  }
  return answers;
}

const highScores = scoring.scoreAssessment(items, profile(true));
const lowScores = scoring.scoreAssessment(items, profile(false));
const midAnswers = {};
for (const item of items) midAnswers[item.id] = 3;
const midScores = scoring.scoreAssessment(items, midAnswers);

for (const row of highScores.virtues.concat(highScores.parts)) {
  assert(row.mean === 5 && row.band === "High", "high profile " + (row.integralPart || row.virtue));
}
for (const row of lowScores.virtues.concat(lowScores.parts)) {
  assert(row.mean === 1 && row.band === "Low", "low profile " + (row.integralPart || row.virtue));
}
for (const row of midScores.virtues) {
  assert(row.meanText === "3.00" && row.band === "Average" && row.count === 25, "mid virtue");
}

let threw = false;
try {
  scoring.scoreAssessment(items, {});
} catch (error) {
  threw = /Missing or invalid/.test(error.message);
}
assert(threw, "missing answers should throw");

const PDFLib = require("../vendor/pdf-lib.min.js");
global.PDFLib = PDFLib;
const bytes = await global.buildReportPdf({
  scores: midScores,
  content,
  generatedAt: new Date(2026, 11, 4),
});
assert(bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46, "pdf header");
const doc = await PDFLib.PDFDocument.load(bytes);
const pages = doc.getPageCount();
assert(pages >= 8 && pages <= 24, "unexpected page count " + pages);

assertAscii("js/app.js", fs.readFileSync("js/app.js", "utf8"));
assertAscii("index.html", fs.readFileSync("index.html", "utf8"));
assertAscii("css/styles.css", fs.readFileSync("css/styles.css", "utf8"));

console.log("verify ok: 100 items, scoring bands, PDF pages " + pages);
