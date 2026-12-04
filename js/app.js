/* Session-only UI. Answers live in memory until the page is closed. */
(function () {
  var OPTIONS = [
    [1, "Strongly disagree"],
    [2, "Disagree"],
    [3, "Neither"],
    [4, "Agree"],
    [5, "Strongly agree"],
  ];

  var state = {
    phase: "start",
    index: 0,
    order: [],
    answers: new Map(),
    scores: null,
    pdfUrl: null,
    generatedAt: null,
    errorMessage: "",
  };

  var renderToken = 0;
  var finishing = false;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function shuffleOrder() {
    var order = ITEM_BANK.slice();
    var i;
    for (i = order.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = order[i];
      order[i] = order[j];
      order[j] = swap;
    }
    state.order = order;
  }

  function currentItem() {
    return state.order[state.index];
  }

  function allAnswered() {
    var i;
    for (i = 0; i < ITEM_BANK.length; i += 1) {
      if (!state.answers.has(ITEM_BANK[i].id)) return false;
    }
    return true;
  }

  function firstUnanswered() {
    var i;
    for (i = 0; i < state.order.length; i += 1) {
      if (!state.answers.has(state.order[i].id)) return i;
    }
    return 0;
  }

  function fileStamp(date) {
    var month = String(date.getMonth() + 1);
    var day = String(date.getDate());
    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function fileName() {
    var stamp = state.generatedAt ? fileStamp(state.generatedAt) : fileStamp(new Date());
    return "cardinal-virtues-assessment-" + stamp + ".pdf";
  }

  function setTitle(text) {
    document.title = text;
  }

  function paint() {
    return new Promise(function (resolve) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(resolve);
      });
    });
  }

  function progressHeader(index) {
    var current = index + 1;
    var width = (current / ITEM_BANK.length) * 100;
    return (
      '<header class="top">' +
      '<div class="top-row">' +
      '<p class="brand">Cardinal Virtues</p>' +
      '<p class="count">Question ' + current + ' <span>of ' + ITEM_BANK.length + "</span></p>" +
      "</div>" +
      '<div class="track" role="progressbar" aria-label="Assessment progress" aria-valuemin="1" aria-valuemax="' + ITEM_BANK.length +
      '" aria-valuenow="' + current + '" aria-valuetext="Question ' + current + " of " + ITEM_BANK.length + '">' +
      '<div class="fill" style="width:' + width.toFixed(2) + '%"></div>' +
      "</div></header>"
    );
  }

  function startHtml() {
    return (
      '<div class="start">' +
      '<div class="sheet start-sheet">' +
      '<p class="brand">Summa Theologica II-II</p>' +
      "<h1>Cardinal Virtues</h1>" +
      '<p class="lede">A self-assessment of prudence, justice, fortitude, and temperance, as St. Thomas Aquinas treats the acquired moral virtues.</p>' +
      '<p class="honest">Answer as you actually are. Do not answer as the person you hope to become, and do not answer as you think God or other people expect you to answer. Describe your real, usual conduct.</p>' +
      "<p>One hundred statements, one at a time, in a random order. Some ask about related matters in different words. Answer each one on its own. When you finish, this page builds a PDF report in your browser. Your answers are not sent anywhere and are not stored. If you close or refresh the page, they are gone.</p>" +
      '<dl class="virtues">' +
      "<div><dt>Prudence</dt><dd>Right reason about what is to be done.</dd></div>" +
      "<div><dt>Justice</dt><dd>A steady will to give each person what is due.</dd></div>" +
      "<div><dt>Fortitude</dt><dd>Firmness of mind amid fear and difficulty.</dd></div>" +
      "<div><dt>Temperance</dt><dd>Moderation of bodily pleasure, especially in food, drink, and sex, according to reason.</dd></div>" +
      "</dl>" +
      '<p class="scale-key">The scale is 1 strongly disagree, 2 disagree, 3 neither agree nor disagree, 4 agree, 5 strongly agree. The report turns reverse-worded items around, then averages each virtue and each of its parts. Low is below 2.50, Average is 2.50 to 3.50, and High is above 3.50. Those bands are cutoffs, not comparisons with other people.</p>' +
      '<button type="button" class="button" id="begin">Begin assessment</button>' +
      '<p class="fine">About 15 minutes. You can move back and change an earlier answer. The result is for personal reflection. It is not an examination of conscience, and it is not spiritual direction.</p>' +
      "</div></div>"
    );
  }

  function questionHtml() {
    var item = currentItem();
    var selected = state.answers.get(item.id) || 0;
    var last = state.index === ITEM_BANK.length - 1;
    var choices = OPTIONS.map(function (option) {
      var value = option[0];
      var label = option[1];
      return (
        '<label class="choice">' +
        '<input type="radio" name="response" value="' + value + '"' +
        (selected === value ? " checked" : "") +
        ' aria-label="' + esc(label) + ", " + value + ' of 5">' +
        '<span class="dot" aria-hidden="true"></span>' +
        '<span class="choice-label">' + esc(label) + "</span>" +
        "</label>"
      );
    }).join("");

    return (
      '<div class="question-view">' +
      progressHeader(state.index) +
      '<div class="question-body">' +
      '<div class="sheet">' +
      '<h1 class="prompt" id="q-text" tabindex="-1">' + esc(item.text) + "</h1>" +
      '<div class="scale" role="radiogroup" aria-labelledby="q-text">' + choices + "</div>" +
      '<div class="nav">' +
      '<button type="button" id="back"' + (state.index === 0 ? " disabled" : "") + ">Back</button>" +
      '<button type="button" id="next"' + (selected ? "" : " disabled") + ">" +
      (last ? "Create report" : "Next") +
      "</button></div>" +
      (state.index === 0
        ? '<p class="fine center">Arrow keys move between answers. Enter continues.</p>'
        : "") +
      "</div></div></div>"
    );
  }

  function virtueLabel(name) {
    var block = REPORT_CONTENT.virtues[name];
    return block && block.label ? block.label : name;
  }

  function partLabel(virtue, part) {
    var block = REPORT_CONTENT.parts[virtue + "|" + part];
    return block && block.label ? block.label : part;
  }

  function scoreList(rows, labelFor) {
    return rows.map(function (row) {
      return (
        "<li><span class=\"name\">" + esc(labelFor(row)) + "</span>" +
        '<span class="mean">' + esc(row.meanText) + " / 5.00</span>" +
        '<span class="band band-' + esc(row.band.toLowerCase()) + '">' + esc(row.band) + "</span></li>"
      );
    }).join("");
  }

  function partsHtml() {
    return VirtueScoring.VIRTUE_ORDER.map(function (virtue) {
      var rows = state.scores.parts.filter(function (part) {
        return part.virtue === virtue;
      });
      return (
        '<section class="part-block"><h3>' + esc(virtueLabel(virtue)) + "</h3><ul class=\"scores\">" +
        scoreList(rows, function (row) { return partLabel(row.virtue, row.integralPart); }) +
        "</ul></section>"
      );
    }).join("");
  }

  function doneHtml() {
    var dateLine = state.generatedAt ? formatReportDate(state.generatedAt) : "";
    return (
      '<div class="sheet done">' +
      '<p class="brand">Cardinal Virtues</p>' +
      "<h1>Your report is ready</h1>" +
      "<p>A download should have started. If the file did not appear, use the link below. The report stays available on this page until you leave or refresh. Nothing is saved after that.</p>" +
      '<p class="fine">' + esc(dateLine) + "</p>" +
      '<a class="button" id="download" href="' + state.pdfUrl + '" download="' + esc(fileName()) + '">Download the report</a>' +
      '<h2>The four virtues</h2>' +
      '<ul class="scores">' + scoreList(state.scores.virtues, function (row) {
        return virtueLabel(row.virtue);
      }) + "</ul>" +
      "<details><summary>Scores for the parts of each virtue</summary>" +
      partsHtml() +
      "</details>" +
      '<button type="button" class="text-button" id="restart">Start over</button>' +
      "</div>"
    );
  }

  function generatingHtml() {
    return (
      '<div class="sheet status-sheet">' +
      '<p class="brand">Cardinal Virtues</p>' +
      '<p class="status" role="status">Generating report...</p>' +
      "<p>The PDF is being built in this browser. Your answers are not being sent anywhere.</p>" +
      "</div>"
    );
  }

  function errorHtml() {
    return (
      '<div class="sheet status-sheet">' +
      '<p class="brand">Cardinal Virtues</p>' +
      "<h1>The report was not created</h1>" +
      '<p role="alert">' + esc(state.errorMessage) + "</p>" +
      '<button type="button" class="button" id="retry">Try again</button>' +
      "</div>"
    );
  }

  function render() {
    var token = ++renderToken;
    var main = document.getElementById("main");
    if (state.phase === "start") {
      setTitle("Cardinal Virtues Assessment");
      main.innerHTML = startHtml();
    } else if (state.phase === "question") {
      setTitle("Question " + (state.index + 1) + " of " + ITEM_BANK.length + " - Cardinal Virtues");
      main.innerHTML = questionHtml();
    } else if (state.phase === "generating") {
      setTitle("Generating report - Cardinal Virtues");
      main.innerHTML = generatingHtml();
    } else if (state.phase === "done") {
      setTitle("Report ready - Cardinal Virtues");
      main.innerHTML = doneHtml();
    } else {
      setTitle("Report error - Cardinal Virtues");
      main.innerHTML = errorHtml();
    }
    bind(token);
    var focusTarget = state.phase === "question"
      ? document.getElementById("q-text")
      : main.querySelector("h1");
    if (focusTarget) focusTarget.focus();
  }

  function bind(token) {
    var begin = document.getElementById("begin");
    if (begin) {
      begin.addEventListener("click", function () {
        shuffleOrder();
        state.phase = "question";
        state.index = 0;
        render();
      });
    }

    var back = document.getElementById("back");
    if (back) back.addEventListener("click", goBack);

    var next = document.getElementById("next");
    if (next) next.addEventListener("click", goNext);

    var scale = document.querySelector(".scale");
    if (scale) {
      var itemId = currentItem().id;
      scale.addEventListener("change", function (event) {
        var value = Number(event.target.value);
        if (value >= 1 && value <= 5) state.answers.set(itemId, value);
        var nextButton = document.getElementById("next");
        if (nextButton) nextButton.disabled = false;
      });
      scale.addEventListener("click", function (event) {
        if (!event.detail) return;
        var choice = event.target.closest(".choice");
        if (!choice) return;
        var value = Number(choice.querySelector("input").value);
        window.setTimeout(function () {
          if (token !== renderToken) return;
          if (state.phase !== "question") return;
          state.answers.set(itemId, value);
          goNext();
        }, 80);
      });
      scale.addEventListener("keydown", function (event) {
        if (event.key !== "Enter") return;
        if (!state.answers.has(itemId)) return;
        event.preventDefault();
        goNext();
      });
    }

    var restart = document.getElementById("restart");
    if (restart) restart.addEventListener("click", startOver);

    var retry = document.getElementById("retry");
    if (retry) {
      retry.addEventListener("click", function () {
        finishing = false;
        finish();
      });
    }
  }

  function goBack() {
    if (state.index === 0) return;
    state.index -= 1;
    render();
  }

  function goNext() {
    var item = currentItem();
    if (!state.answers.has(item.id)) return;
    if (state.index < ITEM_BANK.length - 1) {
      state.index += 1;
      render();
      return;
    }
    finish();
  }

  function replacePdfUrl(bytes) {
    if (state.pdfUrl) URL.revokeObjectURL(state.pdfUrl);
    var blob = new Blob([bytes], { type: "application/pdf" });
    state.pdfUrl = URL.createObjectURL(blob);
  }

  async function finish() {
    if (finishing) return;
    if (!allAnswered()) {
      state.phase = "question";
      state.index = firstUnanswered();
      render();
      return;
    }
    finishing = true;
    state.phase = "generating";
    state.errorMessage = "";
    render();
    await paint();
    try {
      var generatedAt = new Date();
      var scores = VirtueScoring.scoreAssessment(ITEM_BANK, state.answers);
      var bytes = await buildReportPdf({
        scores: scores,
        content: REPORT_CONTENT,
        generatedAt: generatedAt,
      });
      state.scores = scores;
      state.generatedAt = generatedAt;
      replacePdfUrl(bytes);
      state.phase = "done";
      render();
      var link = document.getElementById("download");
      if (link) link.click();
    } catch (error) {
      finishing = false;
      state.errorMessage = error && error.message
        ? error.message
        : "The report could not be created.";
      state.phase = "error";
      render();
    }
  }

  function startOver() {
    var ok = window.confirm(
      "Start over? The answers on this page will be cleared. Download the report first if you want to keep it."
    );
    if (!ok) return;
    if (state.pdfUrl) URL.revokeObjectURL(state.pdfUrl);
    state.answers = new Map();
    state.order = [];
    state.index = 0;
    state.phase = "start";
    state.scores = null;
    state.pdfUrl = null;
    state.generatedAt = null;
    state.errorMessage = "";
    finishing = false;
    render();
  }

  function boot() {
    var problems = [];
    if (!window.ITEM_BANK || ITEM_BANK.length !== 100) problems.push("The item bank did not load.");
    if (!window.REPORT_CONTENT) problems.push("The report text did not load.");
    if (!window.VirtueScoring) problems.push("Scoring did not load.");
    if (!window.PDFLib) problems.push("The PDF library did not load.");
    if (!window.buildReportPdf) problems.push("The PDF generator did not load.");
    var main = document.getElementById("main");
    if (problems.length) {
      main.innerHTML = '<div class="sheet"><h1>This page did not finish loading</h1><p>' +
        esc(problems.join(" ")) + "</p></div>";
      return;
    }
    window.addEventListener("beforeunload", function (event) {
      if (state.phase === "start" || state.answers.size === 0) return;
      event.preventDefault();
      event.returnValue = "";
    });
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
