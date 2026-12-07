/* Gap tekshirish (qoidalarga asoslangan, internetsiz). window.GC = { expand, check, TAGS }
   check(javob, [namunalar], {q: true/false}) -> { ok, best, msgs:[{tag,text}], tags:[] } */
(function (g) {
  const TAGS = {
    aux: ["Yordamchi fe'l", "Har zamonning o'z yordamchi fe'li bor: do / does / did, am / is / are, was / were, have / has / had, will. Gapni tuzishdan oldin avval shuni tanlang."],
    verb: ["Fe'l shakli", "Zamonga qarab fe'l shakli o'zgaradi: V1 (oddiy), V-s, V2 (o'tgan), V3 (3-shakl), V-ing. Noto'g'ri fe'llarning shakllarini yodlab oling: go → went → gone."],
    s: ["He / she / it bilan -s", "Present Simple da he / she / it dan keyin fe'lga -s yoki -es qo'shiladi: he works, she goes. Lekin does / doesn't dan keyin fe'l oddiy shaklda qoladi: he does not work."],
    neg: ["Inkor gap", "Inkor uchun yordamchi fe'ldan keyin not qo'yiladi: do not, does not, did not, am / is / are not, will not, have not, had not."],
    q: ["So'roq gap", "So'roq gapda yordamchi fe'l egadan oldin turadi: Do you...? Is he...? Will they...? Have you...? Did she...?"],
    order: ["So'z tartibi", "Ingliz gapida tartib qat'iy: ega + fe'l + to'ldiruvchi + holat. So'roqda: yordamchi fe'l + ega + fe'l. So'roq so'zi (what, how long) eng boshida turadi."],
    words: ["Tushib qolgan yoki ortiqcha so'z", "Har bir so'zni tekshiring: ega (I, he...), artikl (a, the), predlog (to, at, in, for) tushib qolmasin."],
    spell: ["Imlo", "So'zning yozilishini tekshiring. Harflar tushib qolmasin yoki ortiq bo'lmasin."]
  };
  const AUX = new Set("do does did am is are was were have has had will be been being".split(" "));
  // fe'llar oilalari: [asos, V2, V3] (noto'g'rilar). Boshqalari qoidaga ko'ra topiladi.
  const IRR = [["be", "was", "were", "been", "am", "is", "are", "being"], ["have", "has", "had", "having"], ["do", "does", "did", "done", "doing"], ["go", "goes", "went", "gone", "going"], ["see", "sees", "saw", "seen", "seeing"], ["eat", "eats", "ate", "eaten", "eating"], ["write", "writes", "wrote", "written", "writing"], ["buy", "buys", "bought", "buying"], ["read", "reads", "reading"], ["come", "comes", "came", "coming"], ["drink", "drinks", "drank", "drunk", "drinking"], ["speak", "speaks", "spoke", "spoken", "speaking"], ["sleep", "sleeps", "slept", "sleeping"], ["know", "knows", "knew", "known", "knowing"], ["take", "takes", "took", "taken", "taking"], ["give", "gives", "gave", "given", "giving"], ["leave", "leaves", "left", "leaving"], ["hear", "hears", "heard", "hearing"], ["run", "runs", "ran", "running"], ["make", "makes", "made", "making"], ["get", "gets", "got", "gotten", "getting"], ["say", "says", "said", "saying"], ["think", "thinks", "thought", "thinking"], ["live", "lives", "lived", "living"], ["work", "works", "worked", "working"], ["study", "studies", "studied", "studying"], ["watch", "watches", "watched", "watching"], ["cook", "cooks", "cooked", "cooking"], ["finish", "finishes", "finished", "finishing"], ["arrive", "arrives", "arrived", "arriving"], ["wait", "waits", "waited", "waiting"], ["learn", "learns", "learned", "learnt", "learning"], ["like", "likes", "liked", "liking"], ["help", "helps", "helped", "helping"], ["call", "calls", "called", "calling"], ["rain", "rains", "rained", "raining"], ["start", "starts", "started", "starting"], ["play", "plays", "played", "playing"], ["will", "would"]];
  const FAM = {}; IRR.forEach((fm, i) => fm.forEach(w => { if (!(w in FAM)) FAM[w] = i; }));
  const SUFFIX_FORMS = w => { const a = [w]; if (w.endsWith("ing")) { const s = w.slice(0, -3); a.push(s, s + "e"); if (s.length > 2 && s[s.length - 1] === s[s.length - 2]) a.push(s.slice(0, -1)); } if (w.endsWith("ied")) a.push(w.slice(0, -3) + "y"); if (w.endsWith("ed")) { const s = w.slice(0, -2); a.push(s, s + "e"); if (s.length > 2 && s[s.length - 1] === s[s.length - 2]) a.push(s.slice(0, -1)); } if (w.endsWith("ies")) a.push(w.slice(0, -3) + "y"); if (w.endsWith("es")) a.push(w.slice(0, -2)); if (w.endsWith("s")) a.push(w.slice(0, -1)); return a; };
  const sameVerb = (a, x) => {
    if (a === x) return true;
    const fa = FAM[a], fx = FAM[x];
    if (fa !== undefined && fx !== undefined) return fa === fx;
    if (fa !== undefined) return SUFFIX_FORMS(x).includes(IRR[fa][0]);
    if (fx !== undefined) return SUFFIX_FORMS(a).includes(IRR[fx][0]);
    const sa = SUFFIX_FORMS(a), sx = SUFFIX_FORMS(x);
    return sa.some(w => w.length >= 3 && sx.includes(w));
  };
  const ftype = w => w.endsWith("ing") ? "ing" : (w in FAM && IRR[FAM[w]].indexOf(w) > 0 && !w.endsWith("s")) ? "v23" : w.endsWith("ed") ? "v23" : (w.endsWith("s") && !w.endsWith("ss")) ? "s" : "base";

  // namuna belgilarini ochish: (a|b) va [x]
  function expand(p) {
    const re = /\(([^()\[\]]*)\)|\[([^\[\]()]*)\]/;
    const out = []; (function go(s) {
      const m = re.exec(s); if (!m) { out.push(s.replace(/\s+/g, " ").trim()); return; }
      const pre = s.slice(0, m.index), post = s.slice(m.index + m[0].length);
      if (m[1] !== undefined) m[1].split("|").forEach(o => go(pre + o + post)); else { go(pre + post); go(pre + m[2] + post); }
    })(p);
    return Array.from(new Set(out));
  }
  // javobni so'zlarga ajratish (qisqartmalar ochiladi)
  function variants(s) {
    s = String(s || "").toLowerCase().replace(/[’‘`]/g, "'");
    s = s.replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not").replace(/(\w)n't\b/g, "$1 not").replace(/\bi'm\b/g, "i am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/'d\b/g, " had");
    const outs = []; (function go(t) { const m = /\b(he|she|it|that|there|what|who|where|how)'s\b/.exec(t); if (!m) { outs.push(t); return; } go(t.replace(m[0], m[1] + " is")); go(t.replace(m[0], m[1] + " has")); })(s);
    return outs.map(t => t.replace(/[^a-z0-9' ]/g, " ").split(/\s+/).map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean));
  }
  const lev = (a, b) => { const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; } for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d; };
  function align(a, e) { // a - javob, e - namuna (so'zlar)
    const D = lev(a, e), ops = []; let i = a.length, j = e.length;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === e[j - 1] && D[i][j] === D[i - 1][j - 1]) { ops.push({ t: "eq" }); i--; j--; }
      else if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + 1) { ops.push({ t: "sub", a: a[i - 1], e: e[j - 1], pa: e.slice(0, j - 1).some(t => AUX.has(t)) }); i--; j--; }
      else if (j > 0 && D[i][j] === D[i][j - 1] + 1) { ops.push({ t: "del", e: e[j - 1] }); j--; }
      else { ops.push({ t: "ins", a: a[i - 1] }); i--; }
    }
    return ops.reverse();
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function check(answer, pats, opt) {
    opt = opt || {};
    const user = variants(answer);
    if (!user[0] || !user[0].length) return { ok: false, empty: true, best: "", msgs: [], tags: [] };
    const cands = []; (Array.isArray(pats) ? pats : [pats]).forEach(p => expand(p).forEach(t => { const v = variants(t)[0]; if (v && v.length) cands.push({ t, w: v }); }));
    const key = w => w.join(" ");
    for (const u of user) for (const c of cands) if (key(u) === key(c.w)) return { ok: true, best: c.t, msgs: [], tags: [] };
    // eng yaqin namuna
    let best = null, bu = user[0];
    for (const u of user) for (const c of cands) { const d = lev(u, c.w)[u.length][c.w.length]; if (!best || d < best.d) { best = { d, c }; bu = u; } }
    const e = best.c.w, shown = cap(best.c.t) + (opt.q ? "?" : ".");
    const msgs = [], add = (tag, text) => { if (!msgs.some(m => m.text === text)) msgs.push({ tag, text }); };
    if (key(bu.slice().sort()) === key(e.slice().sort())) { add("order", "So'z tartibi noto'g'ri."); }
    else {
      const ops = align(bu, e);
      if (opt.q && AUX.has(e[0]) && !AUX.has(bu[0]) && e.length > 1) add("q", "So'roq gap yordamchi fe'l bilan boshlanadi: «" + e[0] + "…».");
      for (const o of ops) {
        if (o.t === "eq") continue;
        if (o.t === "del") {
          if (o.e === "not") add("neg", "Inkor uchun «not» tushib qolgan.");
          else if (AUX.has(o.e)) add("aux", "Yordamchi fe'l «" + o.e + "» tushib qolgan.");
          else add("words", "«" + o.e + "» so'zi tushib qolgan.");
        } else if (o.t === "ins") {
          if (o.a === "not") add("neg", "Ortiqcha «not» yozilgan.");
          else if (AUX.has(o.a)) add("aux", "Ortiqcha yordamchi fe'l «" + o.a + "» yozilgan.");
          else add("words", "«" + o.a + "» so'zi ortiqcha.");
        } else { // sub
          const a = o.a, x = o.e;
          if (AUX.has(a) && AUX.has(x)) add("aux", "«" + a + "» o'rniga «" + x + "» kerak (yordamchi fe'l).");
          else if (AUX.has(x) && !AUX.has(a)) add("aux", "Bu yerda yordamchi fe'l «" + x + "» kerak.");
          else if (sameVerb(a, x) && a !== x) {
            const ta = ftype(a), tx = ftype(x);
            if (tx === "s" || (ta === "s" && tx === "base")) add("s", ta === "s" && tx === "base" ? (o.pa ? "«" + x + "» bo'lishi kerak: yordamchi fe'ldan (do / does / did / will) keyin fe'l oddiy shaklda (V1) turadi, -s qo'shilmaydi." : "«" + x + "» bo'lishi kerak: I / you / we / they bilan fe'lga -s qo'shilmaydi.") : "«" + x + "» bo'lishi kerak: he / she / it bilan fe'lga -s (-es) qo'shiladi.");
            else if (tx === "ing") add("verb", "«" + x + "» bo'lishi kerak: bu zamonda fe'l -ing shaklida keladi.");
            else if (tx === "v23") add("verb", "«" + x + "» bo'lishi kerak: bu yerda fe'lning o'tgan / 3-shakli kerak.");
            else add("verb", "«" + x + "» bo'lishi kerak: bu yerda fe'l oddiy shaklda (V1) turadi.");
          } else if (a.length >= 3 && x.length >= 4 && lev(a, x)[a.length][x.length] <= 2) add("spell", "Imlo xatosi: «" + a + "» emas, «" + x + "».");
          else add("words", "«" + a + "» o'rniga «" + x + "» bo'lishi kerak.");
        }
      }
    }
    if (!msgs.length) add("words", "Gap namunadan farq qiladi.");
    return { ok: false, best: shown, msgs: msgs.slice(0, 4), tags: Array.from(new Set(msgs.map(m => m.tag))) };
  }
  g.GC = { expand, check, TAGS, variants };
})(typeof window !== "undefined" ? window : global);
