/* High and low descriptions for the report. Edit the prose here.
   Each paragraph is meant to stay close to the Summa questions named
   in the citation. Both poles are printed for every scale.
*/
(function (root) {
  root.REPORT_CONTENT = {
    title: "Thomistic Cardinal Virtues Assessment",
    disclaimer:
      "This report is a self-assessment for personal reflection and study. It is not a clinical evaluation, not a judgment of anyone's standing before God, and not a substitute for an examination of conscience or for spiritual direction.\nThe questions and the explanations follow St. Thomas Aquinas's account of the four cardinal virtues in the Summa Theologica (Second Part of the Second Part), and they concern the acquired moral virtues. They do not measure the theological virtues of faith, hope, and charity, and they do not measure grace.\nThe file was created in your browser from the answers given in that sitting. This tool does not send those answers to a server.",
    reading:
      "Each score is the average of the items in that group, after reverse-worded items have been turned around. The response scale runs from 1 (strongly disagree) to 5 (strongly agree). A mean below 2.50 is Low, a mean from 2.50 to 3.50 is Average, and a mean above 3.50 is High. These are fixed cutoffs on your own answers. They are not percentiles, and they are not a comparison with other people.\nBoth a high-score description and a low-score description are printed for every scale, so the two poles can be read together. The band named in your result is the one that matches your average. An Average band means the answers fell between those poles. The citations under each section are the place to check the sense against the Summa.",
    sources:
      "The items and the explanations follow St. Thomas Aquinas, Summa Theologica, II-II.\nPrudence: Questions 47-56, especially Question 49 on the eight quasi-integral parts (memory, understanding, docility, shrewdness, reason, foresight, circumspection, and caution), and Questions 53-54 on imprudence and negligence.\nJustice: Questions 57-62 on right, justice, judgment, and restitution; Question 66 on theft and robbery; Question 73 on backbiting; Question 77 on fraud in buying and selling; Question 79 on doing good and declining from evil; Question 108 on the due measure of vengeance. Where an item concerns truth owed to another, the annexed virtue is Questions 109-110.\nFortitude: Question 123, especially Article 6, where endurance is the chief act and attack is the other act; Questions 125-127 on fear, fearlessness, and daring; Questions 129, 130, and 133 on magnanimity, presumption, and pusillanimity; Question 136 on patience; Question 137 on perseverance.\nTemperance: Questions 141-145 on temperance and on its integral parts, shamefacedness and honesty, including the teaching that shamefacedness is a praiseworthy passion rather than a virtue in the full sense; Question 142 on insensibility; Questions 148-151 and 153 on gluttony, sobriety, drunkenness, chastity, and lust; Questions 168-169 on modesty in play, outward movement, and dress.\nAttack and endurance are the two acts of fortitude. Magnanimity, patience, and perseverance are potential parts reported with them. Shamefacedness is scored because Aquinas names it an integral part, and the report states his reservation about its status.",
    virtues: {
      Prudence: {
        label: "Prudence (prudentia)",
        citation: "ST II-II, Q.47-49, Q.53-54",
        definition:
          "Prudence is right reason applied to action. It takes counsel, judges among the means, and commands the particular act to be done.",
        high:
          "A high score describes someone who deliberates about what ought to be done, judges soundly about the means, and then actually commands the act. Present choices are ordered toward a due end, and attention stays on the particular facts in which human action always occurs.",
        low:
          "A low score describes the failures Aquinas gathers under imprudence. Action is rushed before counsel has been taken, important circumstances are left unconsidered, a good judgment is not carried into practice, or the person neglects to command the act that reason has already approved. Effort may also go toward an apparent good because the means were never ordered to a due end.",
      },
      Justice: {
        label: "Justice (iustitia)",
        citation: "ST II-II, Q.58, a.1",
        definition:
          "Justice is a constant and perpetual will to render each person what is due. It orders someone directly toward others, in exchanges, in common burdens and goods, and in the duties of a position.",
        high:
          "A high score describes someone who gives what is owed, and who does this because it is right, not only when it can be enforced. Agreements are kept, shares are assigned fairly, and another person's right is treated as real even when it is costly.",
        low:
          "A low score describes an unsteady will regarding what other people are owed. What is due is withheld, more than one's own is taken, or another person's right is treated as optional when it conflicts with private advantage.",
      },
      Fortitude: {
        label: "Fortitude (fortitudo)",
        citation: "ST II-II, Q.123, a.6",
        definition:
          "Fortitude is firmness of mind in the face of fear, so that difficulty or danger does not drive a person off the good. It has two acts, to endure and to attack. Endurance is the chief act, because it is harder to stand firm under a pressing difficulty than to move against it.",
        note:
          "Magnanimity, patience, and perseverance are potential parts joined to fortitude in this assessment. The attack items describe a reasoned facing of difficulty. They do not score daring that seeks danger for its own sake (ST II-II, Q.127).",
        high:
          "A high score describes someone who remains with a due good when it becomes hard or threatening. Fear may be felt. It does not get to set the rule. The person can withstand a pressing difficulty and can also step toward that difficulty when reason says it should be met.",
        low:
          "A low score describes the shrinking Aquinas opposes to fortitude. Fear of pain, loss, or trouble becomes the rule of action. A due good is abandoned, or it cannot be held once suffering arrives. Firmness here is not recklessness. Fortitude follows reason.",
      },
      Temperance: {
        label: "Temperance (temperantia)",
        citation: "ST II-II, Q.141-145",
        definition:
          "Temperance moderates the pleasures of touch, above all in food, drink, and sex, according to reason. Its integral parts are shamefacedness and honesty.",
        note:
          "These items chiefly distinguish temperance from intemperance. They are not a separate measure of insensibility, the vice of refusing pleasure beyond the measure of reason (ST II-II, Q.142).",
        high:
          "A high score describes someone who keeps eating, drinking, and sexual desire within need, health, duty, and what is honorable, instead of letting pleasure set the rule. Aquinas finds a certain beauty in that order, which is why he joins temperance so closely to the honorable.",
        low:
          "A low score describes intemperance. Pleasure in food, drink, or sex becomes the rule, and a judgment already made is pulled after the appetite. Aquinas holds that these desires especially need virtue because they are close at hand, strong, and tied to the life of the body.",
      },
    },
    parts: {
      "Prudence|Memory": {
        label: "Memory (memoria)",
        citation: "ST II-II, Q.49, a.1",
        high:
          "Memory supplies prudence with real experience. A high score describes someone who keeps hold of what has happened, sets it in some order, and calls it up when a similar choice returns, so that counsel is not cut off from the past.",
        low:
          "A low score describes experience allowed to fade, or recalled without care. Counsel then lacks the particular cases from which practical reason learns. Aquinas treats a true memory of many particulars as a needed part of prudence, because action is always about the singular.",
      },
      "Prudence|Understanding": {
        label: "Understanding (intelligentia)",
        citation: "ST II-II, Q.49, a.2",
        high:
          "Understanding, as a part of prudence, is a right grasp of practical principles and of the situation now present. A high score describes someone who looks at the case as it is, and who holds to plain truths that should govern action, including that good is to be done and evil avoided.",
        low:
          "A low score describes a blurred grasp of the facts, or of the first practical truths that ought to judge those facts. Later reasoning may be busy and still begin from a misread situation, or from a principle quietly set aside.",
      },
      "Prudence|Docility": {
        label: "Docility (docilitas)",
        citation: "ST II-II, Q.49, a.3",
        high:
          "Docility is readiness to be taught. Aquinas holds that no one can survey every relevant particular alone, so prudence needs a teachable mind, especially toward people of greater experience. A high score describes someone who seeks that counsel and can receive it before settling a course.",
        low:
          "A low score describes a refusal to be taught. The person prefers a private estimate even where others plainly know the matter better, and counsel is starved of experience the person does not have.",
      },
      "Prudence|Shrewdness": {
        label: "Shrewdness (solertia)",
        citation: "ST II-II, Q.49, a.4",
        high:
          "Shrewdness is a quick and sound read of the fitting means when a matter will not wait for a long inquiry. A high score describes someone who, in a sudden case, promptly finds a response aimed at the due end rather than at clever advantage.",
        low:
          "A low score describes slowness, or mere guessing, when a decision is urgent. The mind does not readily find the fitting course. Aquinas distinguishes this lack from a false cleverness that is quick in the service of a bad end. Shrewdness, as a part of prudence, is aimed at what is truly to be done.",
      },
      "Prudence|Reason": {
        label: "Reason (ratio)",
        citation: "ST II-II, Q.49, a.5",
        high:
          "Reason, among the parts of prudence, is the work of inquiring and comparing, so as to move from what is known to what ought to be done. A high score describes someone who, when time allows, lays possible courses side by side and follows that inquiry through to a judgment.",
        low:
          "A low score describes inquiry cut short. The person leaps from a first impression to action, or gathers considerations and never brings them to a conclusion. Counsel then fails to become a practical decision.",
      },
      "Prudence|Foresight": {
        label: "Foresight (providentia)",
        citation: "ST II-II, Q.49, a.6",
        high:
          "Foresight is the principal of these parts, and prudence takes its name from providence: the ordering of means to an end. A high score describes someone who chooses by looking to where a step leads, so that what is done now really serves the good that ought to be sought.",
        low:
          "A low score describes action aimed at what is convenient at the moment, with little ordering toward a due end. The person may be busy and still fail in foresight, because the steps taken are not directed to the good for whose sake they should be taken.",
      },
      "Prudence|Circumspection": {
        label: "Circumspection (circumspectio)",
        citation: "ST II-II, Q.49, a.7",
        high:
          "Circumspection compares a proposed means with the circumstances around it. A means good in itself can be unfit for this person, this time, or this place. A high score describes someone who looks around before acting, and who changes course when the circumstances make an otherwise fitting means unfitting.",
        low:
          "A low score describes a plan applied rigidly. The person sees that a course is good in the abstract and does not ask whether these circumstances change it. Judgment then misses the singular case, which is where human acts exist.",
      },
      "Prudence|Caution": {
        label: "Caution (cautio)",
        citation: "ST II-II, Q.49, a.8",
        high:
          "In contingent matters, evil is often mixed with good, and harm can accompany even a rightful means. Caution is care to avoid that harm without abandoning the good. A high score describes someone who watches for the injury a right action may bring with it, and who guards against that injury.",
        low:
          "A low score describes heedlessness. Once an end is judged good, the person stops watching for the harms the means may bring on that person or on others. Aquinas does not confuse this watchfulness with the fear that simply runs from a difficult good. Caution serves the good by refusing needless harm.",
      },
      "Justice|Do good": {
        label: "Doing good (facere bonum)",
        citation: "ST II-II, Q.79, a.1",
        high:
          "Doing good is a quasi-integral part of justice. It is not enough to refrain from injury. The due good has to be rendered. A high score describes someone who pays what was agreed, keeps faith with agreements, restores what belongs to another, and assigns shares fairly. To omit a due good is itself against justice.",
        low:
          "A low score describes omission. Obligations are delayed, left unfinished, or shifted onto other people. There may be no dramatic theft, and justice may still fail, because the good that was owed was never done.",
      },
      "Justice|Avoid evil": {
        label: "Avoiding evil (declinare a malo)",
        citation: "ST II-II, Q.79, a.1",
        high:
          "Declining from evil is the other quasi-integral part of justice. A high score describes a stable refusal to injure another person's body, goods, or name, and a refusal to gain by fraud, force, or an unfair judgment. What is undue is turned aside even when it would be easy and profitable.",
        low:
          "A low score describes transgression, a crossing onto what belongs to someone else. Goods are taken, a reputation is harmed, an exchange is dishonest, or more penalty is inflicted than the fault deserves. The will consents to injury because the injury is useful.",
      },
      "Fortitude|Attack": {
        label: "Attack (aggredi)",
        citation: "ST II-II, Q.123, a.3, a.6",
        high:
          "To attack, in this sense, is to move toward a difficult good rather than retreat from it, under the measure of reason. A high score describes someone who can begin a hard work while still afraid, speak a needed word, and meet an obstacle because the end is worth the cost.",
        low:
          "A low score describes flight from the difficult good. Excuses are found, fear is allowed to choose the path, or a duty is dropped at the first real cost. The defect described here is not a measured refusal of useless risk. It is the refusal to undertake what reason has already judged worth the difficulty.",
      },
      "Fortitude|Endurance": {
        label: "Endurance (sustinere)",
        citation: "ST II-II, Q.123, a.6",
        high:
          "Endurance is the principal act of fortitude: to stand firm under a difficulty that presses on and does not pass quickly. A high score describes someone who stays with a costly good when the hardship lengthens, holding to a judgment already made rather than betraying it for the sake of relief.",
        low:
          "A low score describes collapse under duration and pain. The first resolve may be sincere, and suffering still overturns it. Aquinas regards this standing firm as harder, and more central to fortitude, than the first move against an obstacle.",
      },
      "Fortitude|Magnanimity": {
        label: "Magnanimity (magnanimitas)",
        citation: "ST II-II, Q.129; Q.133",
        high:
          "Magnanimity stretches the mind toward great works that are worthy of honor, in proportion to the gifts a person has received. A high score describes readiness for a great good that is genuinely fitting, rather than a shrinking toward what is petty and safe.",
        low:
          "A low score describes pusillanimity: shrinking from honorable and demanding goods that could rightly be attempted, as though one's gifts counted for nothing. Aquinas treats that shrinking as a vice, because it withdraws a due work. These items do not separately measure presumption, which reaches beyond one's gifts (ST II-II, Q.130).",
      },
      "Fortitude|Patience": {
        label: "Patience (patientia)",
        citation: "ST II-II, Q.136",
        high:
          "Patience bears sorrow so that reason is not deserted. It is distinct from fortitude, which is concerned above all with fear, though the two support each other. A high score describes someone who can let sadness be real without letting it overthrow a judgment about what ought to be done.",
        low:
          "A low score describes sorrow taking command. Duties are set aside until the feeling passes, or grief withdraws the person from the good that reason had appointed. Patience, for Aquinas, is what preserves that good of reason against the pain of sorrow.",
      },
      "Fortitude|Perseverance": {
        label: "Perseverance (perseverantia)",
        citation: "ST II-II, Q.137",
        high:
          "Perseverance holds to a good work until the end, against the special difficulty that comes from length of time. A high score describes someone who finishes what ought to be finished, and who remains in a right course for as long as it ought to last, not merely while it is new.",
        low:
          "A low score describes time itself becoming the obstacle. Good works are begun and dropped when novelty fades, or a right course is kept only while it stays easy. Aquinas distinguishes this weariness of duration from the outside shocks that constancy resists. To remain to the end, both have to be borne.",
      },
      "Temperance|Shamefacedness": {
        label: "Shamefacedness (verecundia)",
        citation: "ST II-II, Q.144",
        high:
          "Shamefacedness is fear of disgrace. Aquinas calls it a praiseworthy passion, not a virtue in the full sense. A high score describes someone whom the disgrace of intemperate acts still repels, and who is helped by that recoil to refuse them. The fear is sharper where people whose judgment matters would know of the act.",
        low:
          "A low score describes shamelessness. Disgraceful excess in food, drink, or sex is treated as nothing to shrink from, so long as it is pleasant or safe from punishment. Aquinas does not confuse shamefacedness with perfected virtue, but he counts the loss of this restraining fear a real defect.",
      },
      "Temperance|Honesty": {
        label: "Honesty (honestas)",
        citation: "ST II-II, Q.145; Q.168-169",
        high:
          "Honesty, as an integral part of temperance, is the spiritual beauty of what is honorable, loved for its own sake. A high score describes someone drawn to what is fitting in appetite, speech, dress, and recreation, who keeps bodily pleasure inside a form that can be regarded as decent and not merely desired.",
        low:
          "A low score describes pleasure judged by appetite alone. The honorable stops attracting for its own sake. Excess in food or drink, sexual pleasure taken outside the order of reason, indecent speech, or recreation that no longer serves good work is then chosen because it is wanted, not because it is fitting.",
      },
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
