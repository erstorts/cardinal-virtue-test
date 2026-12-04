/* Builds the multi-page report entirely in the browser with pdf-lib.
   Standard fonts only. Text is WinAnsi, so report copy stays within Latin-1.
*/
(function (root) {
  var PAGE_WIDTH = 612;
  var PAGE_HEIGHT = 792;
  var MARGIN_X = 68;
  var MARGIN_TOP = 72;
  var MARGIN_BOTTOM = 64;

  function formatLongDate(date) {
    var months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    return months[date.getMonth()] + " " + date.getDate() + ", " + date.getFullYear();
  }

  function wrapText(text, font, size, maxWidth) {
    var words = String(text).trim().split(/\s+/);
    var lines = [];
    var current = "";
    var i;
    for (i = 0; i < words.length; i += 1) {
      var word = words[i];
      if (!word) continue;
      var trial = current ? current + " " + word : word;
      if (font.widthOfTextAtSize(trial, size) <= maxWidth) {
        current = trial;
        continue;
      }
      if (current) lines.push(current);
      if (font.widthOfTextAtSize(word, size) > maxWidth) {
        var chunk = "";
        var c;
        for (c = 0; c < word.length; c += 1) {
          var next = chunk + word.charAt(c);
          if (font.widthOfTextAtSize(next, size) <= maxWidth) chunk = next;
          else {
            if (chunk) lines.push(chunk);
            chunk = word.charAt(c);
          }
        }
        current = chunk;
      } else {
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  }

  async function buildReportPdf(options) {
    var lib = root.PDFLib;
    if (!lib) throw new Error("The PDF library did not load.");
    var scores = options.scores;
    var content = options.content;
    var generatedAt = options.generatedAt || new Date();
    if (!scores || !content) throw new Error("Report content is missing.");

    var pdfDoc = await lib.PDFDocument.create();
    var font = await pdfDoc.embedFont(lib.StandardFonts.TimesRoman);
    var bold = await pdfDoc.embedFont(lib.StandardFonts.TimesRomanBold);
    var italic = await pdfDoc.embedFont(lib.StandardFonts.TimesRomanItalic);
    var ink = lib.rgb(0.12, 0.11, 0.1);
    var muted = lib.rgb(0.38, 0.35, 0.31);
    var rule = lib.rgb(0.75, 0.71, 0.66);
    var accent = lib.rgb(0.55, 0.17, 0.16);
    var contentWidth = PAGE_WIDTH - MARGIN_X * 2;

    var pages = [];
    var page = null;
    var y = 0;

    function addPage() {
      page = pdfDoc.addPage();
      page.setSize(PAGE_WIDTH, PAGE_HEIGHT);
      pages.push(page);
      y = PAGE_HEIGHT - MARGIN_TOP;
      if (pages.length > 1) {
        page.drawText("Thomistic Cardinal Virtues Assessment", {
          x: MARGIN_X,
          y: PAGE_HEIGHT - 42,
          size: 9,
          font: italic,
          color: muted,
        });
        page.drawLine({
          start: { x: MARGIN_X, y: PAGE_HEIGHT - 50 },
          end: { x: PAGE_WIDTH - MARGIN_X, y: PAGE_HEIGHT - 50 },
          thickness: 0.4,
          color: rule,
        });
      }
      return page;
    }

    function ensure(height) {
      if (y - height < MARGIN_BOTTOM) addPage();
    }

    function startSection() {
      var top = PAGE_HEIGHT - MARGIN_TOP;
      if (Math.abs(y - top) > 2) addPage();
    }

    function drawWrapped(text, opts) {
      var size = opts.size || 11;
      var used = opts.font || font;
      var color = opts.color || ink;
      var lineGap = opts.lineGap || size + 4;
      var paragraphGap = opts.paragraphGap == null ? 11 : opts.paragraphGap;
      var paragraphs = String(text).split(/\n+/);
      var p;
      for (p = 0; p < paragraphs.length; p += 1) {
        var lines = wrapText(paragraphs[p], used, size, contentWidth);
        var n;
        for (n = 0; n < lines.length; n += 1) {
          ensure(lineGap);
          page.drawText(lines[n], {
            x: MARGIN_X,
            y: y,
            size: size,
            font: used,
            color: color,
          });
          y -= lineGap;
        }
        y -= paragraphGap;
      }
    }

    function drawTracked(text, size, tracking) {
      ensure(size + 8);
      var x = MARGIN_X;
      var i;
      for (i = 0; i < text.length; i += 1) {
        var ch = text.charAt(i);
        page.drawText(ch, { x: x, y: y, size: size, font: bold, color: accent });
        x += bold.widthOfTextAtSize(ch, size) + tracking;
      }
      y -= size + 16;
    }

    function drawRuleLine(color) {
      ensure(18);
      y -= 4;
      page.drawLine({
        start: { x: MARGIN_X, y: y },
        end: { x: PAGE_WIDTH - MARGIN_X, y: y },
        thickness: 0.8,
        color: color || rule,
      });
      y -= 16;
    }

    function requireBlock(block, label) {
      if (!block || !block.high || !block.low) {
        throw new Error("Missing report text for " + label + ".");
      }
      return block;
    }

    function drawPoles(block) {
      ensure(78);
      drawWrapped("When the score is high", {
        font: bold,
        size: 12,
        paragraphGap: 4,
        lineGap: 15,
      });
      drawWrapped(block.high, { size: 11, lineGap: 15 });
      ensure(78);
      drawWrapped("When the score is low", {
        font: bold,
        size: 12,
        paragraphGap: 4,
        lineGap: 15,
      });
      drawWrapped(block.low, { size: 11, lineGap: 15 });
      if (block.citation) {
        drawWrapped(block.citation, {
          font: italic,
          size: 10,
          color: muted,
          paragraphGap: 8,
          lineGap: 13,
        });
      }
    }

    function drawResult(row) {
      drawWrapped(
        "Mean of " + row.count + " items: " + row.meanText + " / 5.00. Band: " + row.band + ".",
        { font: italic, size: 12, paragraphGap: 10, lineGap: 16 }
      );
    }

    addPage();
    drawTracked("CARDINAL VIRTUES", 11, 1.35);
    drawWrapped("A self-assessment\nof the four cardinal virtues", {
      font: bold,
      size: 26,
      lineGap: 32,
      paragraphGap: 10,
    });
    drawWrapped("Drawn from St. Thomas Aquinas, Summa Theologica, II-II.", {
      font: italic,
      size: 12,
      color: muted,
      paragraphGap: 4,
      lineGap: 16,
    });
    drawWrapped(formatLongDate(generatedAt), {
      size: 12,
      color: muted,
      paragraphGap: 6,
    });
    drawRuleLine(accent);
    drawWrapped("Disclaimer", { font: bold, size: 13, paragraphGap: 6, lineGap: 16 });
    drawWrapped(content.disclaimer, { size: 11, lineGap: 15 });
    drawWrapped("How to read the scores", {
      font: bold,
      size: 13,
      paragraphGap: 6,
      lineGap: 16,
    });
    drawWrapped(content.reading, { size: 11, lineGap: 15 });

    startSection();
    drawWrapped("Summary", { font: bold, size: 20, paragraphGap: 6, lineGap: 24 });
    drawWrapped(
      "The four cardinal virtues, each averaged across its 25 items.",
      { font: italic, size: 12, color: muted, paragraphGap: 12, lineGap: 16 }
    );
    var v;
    for (v = 0; v < scores.virtues.length; v += 1) {
      var virtueRow = scores.virtues[v];
      var virtueBlock = requireBlock(content.virtues[virtueRow.virtue], virtueRow.virtue);
      ensure(36);
      page.drawText(virtueBlock.label || virtueRow.virtue, {
        x: MARGIN_X,
        y: y,
        size: 13,
        font: bold,
        color: ink,
      });
      var summary = virtueRow.meanText + " / 5.00";
      var band = virtueRow.band;
      var bandWidth = bold.widthOfTextAtSize(band, 13);
      page.drawText(summary, {
        x: MARGIN_X + 250,
        y: y,
        size: 13,
        font: font,
        color: ink,
      });
      page.drawText(band, {
        x: PAGE_WIDTH - MARGIN_X - bandWidth,
        y: y,
        size: 13,
        font: bold,
        color: ink,
      });
      y -= 26;
    }
    y -= 8;
    drawWrapped(
      "Integral-part scores follow in the section for each virtue. Parts with more items do not outweigh parts with fewer items inside the virtue score; the virtue score is the mean of all 25 items.",
      { size: 11, lineGap: 15 }
    );

    for (v = 0; v < scores.virtues.length; v += 1) {
      virtueRow = scores.virtues[v];
      virtueBlock = requireBlock(content.virtues[virtueRow.virtue], virtueRow.virtue);
      startSection();
      drawWrapped(virtueBlock.label || virtueRow.virtue, {
        font: bold,
        size: 20,
        paragraphGap: 4,
        lineGap: 24,
      });
      if (virtueBlock.citation) {
        drawWrapped(virtueBlock.citation, {
          font: italic,
          size: 11,
          color: muted,
          paragraphGap: 8,
          lineGap: 14,
        });
      }
      drawRuleLine(accent);
      drawWrapped(virtueBlock.definition, { size: 11, lineGap: 15 });
      if (virtueBlock.note) {
        drawWrapped(virtueBlock.note, { font: italic, size: 11, lineGap: 15 });
      }
      drawResult(virtueRow);
      drawPoles(virtueBlock);

      var parts = scores.parts.filter(function (part) {
        return part.virtue === virtueRow.virtue;
      });
      var p;
      for (p = 0; p < parts.length; p += 1) {
        var partRow = parts[p];
        var key = partRow.virtue + "|" + partRow.integralPart;
        var partBlock = requireBlock(content.parts[key], key);
        ensure(120);
        y -= 6;
        drawRuleLine(rule);
        drawWrapped(partBlock.label || partRow.integralPart, {
          font: bold,
          size: 14,
          paragraphGap: 3,
          lineGap: 18,
        });
        if (partBlock.citation) {
          drawWrapped(partBlock.citation, {
            font: italic,
            size: 10,
            color: muted,
            paragraphGap: 6,
            lineGap: 13,
          });
        }
        drawResult(partRow);
        drawPoles(partBlock);
      }
    }

    ensure(150);
    y -= 8;
    drawRuleLine(accent);
    drawWrapped("Sources", { font: bold, size: 16, paragraphGap: 6, lineGap: 20 });
    drawWrapped(content.sources, { size: 11, lineGap: 15 });

    var total = pages.length;
    var n;
    for (n = 0; n < total; n += 1) {
      var label = String(n + 1);
      var width = font.widthOfTextAtSize(label, 9);
      pages[n].drawText(label, {
        x: (PAGE_WIDTH - width) / 2,
        y: 34,
        size: 9,
        font: font,
        color: muted,
      });
    }

    pdfDoc.setTitle(content.title || "Thomistic Cardinal Virtues Assessment");
    pdfDoc.setAuthor("Cardinal Virtues Assessment");
    pdfDoc.setSubject("Personal reflection based on the Summa Theologica II-II");
    pdfDoc.setCreator("Cardinal Virtues Assessment (client-side)");
    pdfDoc.setCreationDate(generatedAt);
    pdfDoc.setModificationDate(generatedAt);

    return pdfDoc.save();
  }

  root.buildReportPdf = buildReportPdf;
  root.formatReportDate = formatLongDate;
})(typeof window !== "undefined" ? window : globalThis);
