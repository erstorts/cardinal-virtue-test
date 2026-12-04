/* Client-side scoring for the cardinal virtues assessment.
   Reverse-worded items are flipped (1 <-> 5) before any average.
   Bands use the mean rounded to two decimals, so the printed
   number and the band cannot disagree:
     Low:     below 2.50
     Average: 2.50 through 3.50
     High:    above 3.50
   A virtue score is the mean of its items, not the mean of its part scores.
*/
(function (root) {
  var VIRTUE_ORDER = ["Prudence", "Justice", "Fortitude", "Temperance"];

  var PART_ORDER = {
    Prudence: [
      "Memory",
      "Understanding",
      "Docility",
      "Shrewdness",
      "Reason",
      "Foresight",
      "Circumspection",
      "Caution",
    ],
    Justice: ["Do good", "Avoid evil"],
    Fortitude: ["Attack", "Endurance", "Magnanimity", "Patience", "Perseverance"],
    Temperance: ["Shamefacedness", "Honesty"],
  };

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function formatMean(n) {
    return round2(n).toFixed(2);
  }

  function bandFor(mean) {
    var rounded = round2(mean);
    if (rounded < 2.5) return "Low";
    if (rounded > 3.5) return "High";
    return "Average";
  }

  function scoredValue(item, raw) {
    return item.reverse ? 6 - raw : raw;
  }

  function readRaw(answers, id) {
    var raw = answers instanceof Map ? answers.get(id) : answers[id];
    var value = Number(raw);
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      throw new Error("Missing or invalid answer for " + id + ".");
    }
    return value;
  }

  function summarize(values, fields) {
    if (!values.length) {
      throw new Error("Cannot score an empty group.");
    }
    var sum = 0;
    for (var i = 0; i < values.length; i += 1) sum += values[i];
    var rawMean = sum / values.length;
    var mean = round2(rawMean);
    var result = {
      mean: mean,
      meanText: mean.toFixed(2),
      band: bandFor(rawMean),
      count: values.length,
    };
    var keys = Object.keys(fields);
    for (var k = 0; k < keys.length; k += 1) result[keys[k]] = fields[keys[k]];
    return result;
  }

  function scoreAssessment(items, answers) {
    if (!items || items.length !== 100) {
      throw new Error("The assessment requires exactly 100 items.");
    }

    var byVirtue = {};
    var byPart = {};
    var i;
    for (i = 0; i < VIRTUE_ORDER.length; i += 1) {
      byVirtue[VIRTUE_ORDER[i]] = [];
      byPart[VIRTUE_ORDER[i]] = {};
    }

    for (i = 0; i < items.length; i += 1) {
      var item = items[i];
      if (!byVirtue[item.virtue] || !PART_ORDER[item.virtue]) {
        throw new Error("Unknown virtue on " + item.id + ".");
      }
      if (PART_ORDER[item.virtue].indexOf(item.integral_part) === -1) {
        throw new Error("Unknown integral part on " + item.id + ".");
      }
      var scored = scoredValue(item, readRaw(answers, item.id));
      byVirtue[item.virtue].push(scored);
      if (!byPart[item.virtue][item.integral_part]) {
        byPart[item.virtue][item.integral_part] = [];
      }
      byPart[item.virtue][item.integral_part].push(scored);
    }

    var virtues = [];
    var parts = [];
    for (i = 0; i < VIRTUE_ORDER.length; i += 1) {
      var virtue = VIRTUE_ORDER[i];
      if (byVirtue[virtue].length !== 25) {
        throw new Error(virtue + " must have 25 items.");
      }
      virtues.push(summarize(byVirtue[virtue], { virtue: virtue }));
      var order = PART_ORDER[virtue];
      var p;
      for (p = 0; p < order.length; p += 1) {
        var partName = order[p];
        var values = byPart[virtue][partName];
        if (!values || !values.length) {
          throw new Error("No items for " + virtue + " / " + partName + ".");
        }
        parts.push(
          summarize(values, { virtue: virtue, integralPart: partName })
        );
      }
    }

    return { virtues: virtues, parts: parts };
  }

  root.VirtueScoring = {
    VIRTUE_ORDER: VIRTUE_ORDER,
    PART_ORDER: PART_ORDER,
    round2: round2,
    formatMean: formatMean,
    bandFor: bandFor,
    scoredValue: scoredValue,
    scoreAssessment: scoreAssessment,
  };
})(typeof window !== "undefined" ? window : globalThis);
