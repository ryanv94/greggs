(function () {
  "use strict";
  var T = window.TRIP;
  var $ = function (id) { return document.getElementById(id); };
  var gbp = function (n) { return "£" + Math.round(n).toLocaleString("en-GB"); };

  /* Safe element builder: text goes in via textContent, never innerHTML. */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  /* ---------- state ---------- */
  var state = {
    out: store("out") || "fri",         // fri = leave 1 Oct, sat = leave 2 Oct
    ret: store("ret") || "fri",         // fri = fly home night of 22 Oct, sat = 23 Oct
    filter: "all"
  };

  /* ---------- hero ---------- */
  function renderHero() {
    var facts = [["15", "nights aboard"], ["8", "ports"], ["5", "countries and regions"], ["4", "travellers"]];
    facts.forEach(function (f) { $("facts").appendChild(h("div", { class: "fact" }, [h("b", { text: f[0] }), h("span", { text: f[1] })])); });
    var dep = new Date(T.departure), now = new Date();
    var days = Math.ceil((dep - now) / 86400000);
    $("countdown").textContent = days > 0 ? days + " days until we fly (Fri 1 Oct 2027)" : "Bon voyage!";
  }

  /* ---------- overview ---------- */
  function renderOverview() {
    [["confirmed", T.confirmed], ["tobook", T.toBook]].forEach(function (p) {
      p[1].forEach(function (r) { $(p[0]).appendChild(h("li", {}, [h("b", { text: r[0] }), h("span", { text: r[1] })])); });
    });
  }

  /* ---------- itinerary ---------- */
  function buildDays() {
    var out = state.out === "fri", ret = state.ret === "fri";
    var pre = [];
    if (out) pre.push({ dow: "Fri", dnum: 1, type: "pre", title: "Fly Glasgow to Tokyo", time: "Overnight", status: "open", text: "Depart Glasgow, one stop. Lands Sat 2 Oct. See the flight options below." });
    else pre.push({ dow: "Sat", dnum: 2, type: "pre", title: "Fly Glasgow to Tokyo", time: "Overnight", status: "open", text: "Depart Glasgow, one stop. Lands Sun 3 Oct." });
    if (out) pre.push({ dow: "Sat", dnum: 2, type: "pre", title: "Land in Tokyo, check in", time: "", status: "open", guide: "tokyo", text: "Limousine Bus to the hotel. Easy dinner and an early night." });
    pre.push({ dow: "Sun", dnum: 3, type: "pre", title: out ? "Tokyo: open day" : "Land in Tokyo, ease in", time: "", status: "open", guide: "tokyo", text: out ? "Open: Sensō-ji, Kappabashi and Tsukiji Outer Market?" : "Check in, wander, early night." });
    pre.push({ dow: "Mon", dnum: 4, type: "pre", title: "Tokyo: open day", time: "", status: "open", guide: "tokyo", text: "Open: Meiji Jingu, Shibuya, Golden Gai? Stationery at Itoya and Loft?" });
    pre.push({ dow: "Tue", dnum: 5, type: "pre", title: "Tokyo Disney day", time: "", status: "open", guide: "tokyo", text: "DisneySea or Disneyland, still to pick. Tickets about 4 months ahead." });
    var post = [];
    post.push({ dow: "Fri", dnum: 22, type: "post", title: ret ? "Singapore, then the night flight home" : "Singapore: second day", time: "", status: "open", guide: "singapore", text: ret ? "Check out, last sights, Changi Jewel, then a late flight home." : "A second full day: Botanic Gardens, Little India, a spa or a treat." });
    post.push(ret
      ? { dow: "Sat", dnum: 23, type: "post", title: "Arrive home", time: "", status: "info", text: "Back in Scotland." }
      : { dow: "Sat", dnum: 23, type: "post", title: "Last morning, then the flight home", time: "", status: "open", guide: "singapore", text: "Changi Jewel before an evening or night flight." });
    if (!ret) post.push({ dow: "Sun", dnum: 24, type: "post", title: "Arrive home", time: "", status: "info", text: "Back in Scotland." });
    var fixed = T.days.map(function (d) { return Object.assign({ dnum: +d.d.slice(-2) }, d); });
    return pre.concat(fixed, post);
  }

  var FILTERS = [["all", "Everything"], ["port", "Ports"], ["sea", "Sea days"], ["booked", "Booked"], ["open", "Still to decide"]];
  function renderFilters() {
    var box = $("filters"); box.textContent = "";
    FILTERS.forEach(function (f) {
      box.appendChild(h("button", { class: "chip", "aria-pressed": String(state.filter === f[0]), text: f[1], onclick: function () { state.filter = f[0]; renderFilters(); renderDays(); } }));
    });
  }
  function matches(d) {
    switch (state.filter) {
      case "port": return d.type === "port";
      case "sea": return d.type === "sea";
      case "booked": return d.status === "booked";
      case "open": return d.status === "open";
      default: return true;
    }
  }
  function renderDays() {
    var ol = $("days"); ol.textContent = "";
    buildDays().filter(matches).forEach(function (d) {
      var head = h("div", { class: "dhead" }, [
        h("span", { class: "date", text: d.dow + " " + d.dnum + " Oct" }),
        h("span", { class: "dtitle", text: d.title }),
        d.status === "booked" ? h("span", { class: "badge booked", text: "Booked" }) : (d.status === "open" ? h("span", { class: "badge open", text: "To plan" }) : null),
        d.time ? h("span", { class: "dtime", text: d.time }) : null
      ]);
      var body = h("div", { class: "dbody" }, [h("div", { text: d.text })]);
      if (d.guide) body.appendChild(h("div", {}, [h("a", { href: "#ports", text: "Open port guide", onclick: function () { selectPort(d.guide); } })]));
      var li = h("li", { class: "day " + d.type }, []);
      var btn = h("button", { type: "button", "aria-expanded": "false", onclick: function () {
        var open = li.classList.toggle("open"); btn.setAttribute("aria-expanded", String(open));
      } }, [head, body]);
      li.appendChild(btn);
      ol.appendChild(li);
    });
  }
  function renderToggles() {
    function seg(id, key, opts) {
      var box = $(id); box.textContent = "";
      opts.forEach(function (o) {
        box.appendChild(h("button", { type: "button", "aria-pressed": String(state[key] === o[0]), text: o[1], onclick: function () {
          state[key] = o[0]; store(key, o[0]); renderToggles(); renderDays(); updateBudget();
        } }));
      });
    }
    seg("seg-out", "out", [["fri", "Fly out Fri 1 Oct (4 nights Tokyo)"], ["sat", "Fly out Sat 2 Oct (3 nights Tokyo)"]]);
    seg("seg-ret", "ret", [["fri", "Home Fri 22 night (1 Singapore night)"], ["sat", "Home Sat 23 (2 Singapore nights)"]]);
  }

  /* ---------- map ---------- */
  var STOPS = [
    ["Tokyo (Ariake)", "Wed 6 Oct, board at lunchtime", 35.64, 139.79],
    ["Shimizu", "Thu 7 Oct, 7am–5pm", 35.01, 138.5],
    ["Osaka / Kyoto", "Fri 8 – Sat 9 Oct", 34.65, 135.43],
    ["Keelung (Taipei)", "Tue 12 Oct, 8am–9pm", 25.13, 121.74],
    ["Hong Kong", "Thu 14 Oct, 6:30am–8pm", 22.3, 114.17],
    ["Chân Mây (Hoi An)", "Sat 16 Oct, 8am–8pm", 16.3, 108.07],
    ["Phước An (Ho Chi Minh City)", "Mon 18 Oct, 7am–7pm", 10.55, 107.0],
    ["Singapore", "Thu 21 Oct, disembark 6am", 1.27, 103.82]
  ];
  function renderMap() {
    STOPS.forEach(function (s) { $("portlist").appendChild(h("li", {}, [s[0] + " ", h("span", { text: s[1] })])); });
    if (!window.L) { $("routemap").textContent = "The map needs an internet connection to load."; return; }
    var map = L.map("routemap", { scrollWheelZoom: false }).setView([20, 120], 4);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 10, attribution: "Tiles &copy; Esri" }).addTo(map);
    var pts = STOPS.map(function (s) { return [s[2], s[3]]; });
    L.polyline(pts, { color: "#0f766e", weight: 3, dashArray: "6 6" }).addTo(map);
    STOPS.forEach(function (s, i) {
      var m = L.circleMarker([s[2], s[3]], { radius: 8, color: "#0f1b33", weight: 2, fillColor: "#2dd4bf", fillOpacity: 1 }).addTo(map);
      var pop = document.createElement("div");
      var b = document.createElement("b"); b.textContent = (i + 1) + ". " + s[0];
      pop.appendChild(b); pop.appendChild(document.createElement("br")); pop.appendChild(document.createTextNode(s[1]));
      m.bindPopup(pop);
    });
    var fit = function () { map.invalidateSize(); map.fitBounds(L.latLngBounds(pts).pad(0.15)); };
    fit(); window.addEventListener("load", fit);
  }

  /* ---------- ports ---------- */
  var PORT_ORDER = ["tokyo", "shimizu", "osaka", "keelung", "hongkong", "hoian", "saigon", "singapore", "onboard"];
  var currentPort = "tokyo";
  function selectPort(id) { currentPort = id; renderPorts(); }
  function list(title, items, cls) {
    if (!items || !items.length) return null;
    return h("div", {}, [h("h3", { text: title }), h("ul", { class: cls || "" }, items.map(function (t) { return h("li", { text: t }); }))]);
  }
  function renderPorts() {
    var tabs = $("port-tabs"); tabs.textContent = "";
    PORT_ORDER.forEach(function (id) {
      var g = T.guides[id];
      tabs.appendChild(h("button", { class: "tab", role: "tab", "aria-selected": String(id === currentPort), text: g.name.replace(/ \(.*\)/, ""), onclick: function () { selectPort(id); } }));
    });
    var g = T.guides[currentPort], body = $("port-body"); body.textContent = "";
    body.appendChild(h("div", { class: "head" }, [h("h3", { text: g.name }), h("span", { class: "meta", text: [g.when, g.hours].filter(Boolean).join(" · ") })]));
    var a = [list("Already planned", g.fixed), list("Wishlist", g.wish), list("From the deck", g.deck)];
    var b = [list("Suggested extras", g.extras), list("Eat and drink", g.eat), list("Tips", g.tips)];
    body.appendChild(h("div", { class: "grid2" }, [h("div", {}, a), h("div", {}, b)]));
    if (g.jthought) body.appendChild(h("div", { class: "jt", text: "Gregor: " + g.jthought }));
  }

  /* ---------- travel ---------- */
  function flightCard(f, outbound) {
    var meta = [f.via, f.legs, f.to, f.stop].filter(Boolean).join(" · ");
    var url = outbound
      ? "https://www.google.com/travel/flights?q=" + encodeURIComponent("Flights from GLA to Tokyo on 2027-10-01 one way")
      : "https://www.google.com/travel/flights?q=" + encodeURIComponent("Flights from Singapore to GLA on 2027-10-22 one way");
    return h("div", { class: "card" }, [
      h("h3", { text: f.name }), h("p", { class: "meta", text: meta }),
      h("ul", { class: "pros" }, f.pros.map(function (t) { return h("li", { text: t }); })),
      h("ul", { class: "cons" }, f.cons.map(function (t) { return h("li", { text: t }); })),
      h("p", {}, [h("a", { href: url, target: "_blank", rel: "noopener", text: "Search on Google Flights" })])
    ]);
  }
  function renderTravel() {
    T.outbound.forEach(function (f) { $("out-flights").appendChild(flightCard(f, true)); });
    T.returning.forEach(function (f) { $("ret-flights").appendChild(flightCard(f, false)); });
    T.tokyoHotels.forEach(function (x) {
      $("tokyo-hotels").appendChild(h("div", { class: "card" }, [
        h("h3", {}, [x.name, h("span", { class: "tag", text: x.tag })]),
        h("p", { class: "meta", text: x.est + " · " + x.rooms + " · " + x.e }),
        h("ul", { class: "pros" }, x.pros.map(function (t) { return h("li", { text: t }); })),
        h("ul", { class: "cons" }, x.cons.map(function (t) { return h("li", { text: t }); }))
      ]));
    });
    T.sgTiers.forEach(function (x) {
      $("sg-hotels").appendChild(h("div", { class: "card" }, [h("h3", {}, [x.name, h("span", { class: "tag", text: x.label })]), h("p", { text: x.text })]));
    });
  }

  /* ---------- budget ---------- */
  var B = {
    outbound: 4000, ret: 1600, tokyo: 1200, sg: 400, transfers: 250, activities: 2000, spend: 500
  };
  var CRUISE = 11329, COMMITTED = 11700;
  var FIELDS = [
    ["outbound", "Outbound flights (all four)", 2000, 7000, 100, "Deck target £4,000"],
    ["ret", "Return flights (all four)", 800, 5000, 100, "Deck target £1,600; guide £820–£1,050 pp"],
    ["tokyo", "Tokyo hotels (2 rooms)", 800, 2200, 50, "Deck target £1,200"],
    ["sg", "Singapore hotels (2 rooms)", 200, 700, 50, "Tier 1 ~£200, 2 ~£300, 3 ~£400"],
    ["transfers", "Transfers buffer", 100, 600, 50, "Scotland £100, Tokyo £100, Singapore £50 (+ buffer)"],
    ["activities", "Activities pot", 1000, 4000, 100, "£2,000 budget, ~£400 spent on Vietnam tours"],
    ["spend", "Spending money per person", 0, 1500, 50, "Not part of the deck's £21k. This is my placeholder."]
  ];
  var SEGS = [
    ["Cruise (fare, gratuities, all-inclusive)", "#0f1b33", function () { return CRUISE; }],
    ["Flights", "#6d28d9", function () { return B.outbound + B.ret; }],
    ["Hotels", "#0f766e", function () { return B.tokyo + B.sg; }],
    ["Transfers", "#b45309", function () { return B.transfers; }],
    ["Activities", "#2563eb", function () { return B.activities; }],
    ["Spending money (all four)", "#94a3b8", function () { return B.spend * 4; }]
  ];
  var valEls = {};
  function renderBudgetInputs() {
    var box = $("budget-inputs");
    box.appendChild(h("h3", { text: "Your numbers" }));
    FIELDS.forEach(function (f) {
      var val = h("span", { class: "val", text: gbp(B[f[0]]) });
      valEls[f[0]] = val;
      var inp = h("input", { type: "range", id: "b-" + f[0], min: f[2], max: f[3], step: f[4], value: B[f[0]] });
      inp.addEventListener("input", function () { B[f[0]] = +inp.value; updateBudget(); });
      box.appendChild(h("div", { class: "field" }, [h("label", { for: "b-" + f[0] }, [f[1], val]), inp, h("span", { class: "hint", text: f[5] })]));
    });
  }
  function updateBudget() {
    Object.keys(valEls).forEach(function (k) { valEls[k].textContent = gbp(B[k]); });
    var trip = SEGS.slice(0, 5).reduce(function (s, x) { return s + x[2](); }, 0);
    var all = trip + B.spend * 4;
    var stats = $("budget-stats"); stats.textContent = "";
    [["Trip total", gbp(trip), gbp(trip / 4) + " each (no spending money)", "dark"],
     ["With spending money", gbp(all), gbp(all / 4) + " each", ""],
     ["Still to commit", gbp(trip - COMMITTED), gbp((trip - COMMITTED) / 4) + " each", ""]].forEach(function (s) {
      stats.appendChild(h("div", { class: "stat " + s[3] }, [h("b", { text: s[1] }), h("small", { text: s[0] + " · " + s[2] })]));
    });
    var bar = $("budget-bar"), leg = $("budget-legend"); bar.textContent = ""; leg.textContent = "";
    SEGS.forEach(function (s) {
      var v = s[2](); if (v <= 0) return;
      var seg = h("i", { title: s[0] + ": " + gbp(v) }); seg.style.width = (v / all * 100) + "%"; seg.style.background = s[1]; bar.appendChild(seg);
      var sw = h("span", { class: "sw" }); sw.style.background = s[1];
      leg.appendChild(h("li", {}, [sw, h("span", { text: s[0] }), h("span", { class: "amt", text: gbp(v) + " · " + Math.round(v / all * 100) + "%" })]));
    });
  }

  /* ---------- decisions ---------- */
  var votes = store("votes") || {};
  var me = store("who") || "";
  function msg(t) { $("votemsg").textContent = t; if (t) setTimeout(function () { if ($("votemsg").textContent === t) $("votemsg").textContent = ""; }, 5000); }
  function renderWho() {
    var sel = $("who"); sel.textContent = "";
    sel.appendChild(h("option", { value: "", text: "Choose…" }));
    T.people.forEach(function (p) { sel.appendChild(h("option", { value: p, text: p })); });
    sel.value = me;
    sel.onchange = function () { me = sel.value; store("who", me); renderDecisions(); };
  }
  function renderDecisions() {
    var box = $("decs"); box.textContent = "";
    T.decisions.forEach(function (d) {
      var card = h("div", { class: "card dec" }, [h("h3", { text: d.title }), h("p", { text: d.q })]);
      d.options.forEach(function (o) {
        var mine = me && votes[me] && votes[me][d.id] === o[0];
        var voters = T.people.filter(function (p) { return votes[p] && votes[p][d.id] === o[0]; });
        var btn = h("button", { class: "opt", type: "button", "aria-pressed": String(!!mine), text: o[1], onclick: function () {
          if (!me) { msg("Choose who you are first."); $("who").focus(); return; }
          votes[me] = votes[me] || {};
          if (votes[me][d.id] === o[0]) delete votes[me][d.id]; else votes[me][d.id] = o[0];
          store("votes", votes); renderDecisions();
        } });
        if (voters.length) btn.appendChild(h("div", { class: "voters" }, voters.map(function (p) { return h("span", { class: "voter", text: p }); })));
        card.appendChild(btn);
      });
      box.appendChild(card);
    });
  }
  function shareVotes() {
    if (!me) { msg("Choose who you are first."); return; }
    var payload = btoa(JSON.stringify({ n: me, v: votes[me] || {} }));
    var url = location.href.split("#")[0] + "#v=" + payload;
    var done = function () { msg("Link copied. Send it to the others."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt("Copy this link:", url); });
    else prompt("Copy this link:", url);
  }
  function importVotes() {
    var m = location.hash.match(/^#v=([A-Za-z0-9+/=]+)$/);
    if (!m) return;
    try {
      var data = JSON.parse(atob(m[1]));
      if (T.people.indexOf(data.n) < 0) return;
      var clean = {};
      T.decisions.forEach(function (d) {
        var pick = data.v && data.v[d.id];
        if (pick && d.options.some(function (o) { return o[0] === pick; })) clean[d.id] = pick;
      });
      votes[data.n] = clean; store("votes", votes);
      history.replaceState(null, "", location.pathname + location.search + "#decisions");
      setTimeout(function () { msg("Added " + data.n + "'s votes to your board."); }, 0);
    } catch (e) { /* ignore malformed links */ }
  }

  /* ---------- checklist ---------- */
  function renderChecklist() {
    var checks = store("checks") || {};
    T.checklist.forEach(function (g) {
      var card = h("div", { class: "card cl" }, [h("h3", { text: g[0] })]);
      g[1].forEach(function (it) {
        var cb = h("input", { type: "checkbox", id: "c-" + it[0] }); cb.checked = !!checks[it[0]];
        cb.addEventListener("change", function () { checks[it[0]] = cb.checked; store("checks", checks); });
        card.appendChild(h("label", { for: "c-" + it[0] }, [cb, h("span", { text: it[1] })]));
      });
      $("checklist").appendChild(card);
    });
  }

  /* ---------- nav highlight ---------- */
  function navSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = {}; document.querySelectorAll("#navlinks a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); }); links[e.target.id].classList.add("on");
      } });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  }

  /* ---------- go ---------- */
  importVotes();
  renderHero(); renderOverview(); renderToggles(); renderFilters(); renderDays();
  renderMap(); renderPorts(); renderTravel();
  renderBudgetInputs(); updateBudget();
  renderWho(); renderDecisions(); renderChecklist(); navSpy();
  $("share").addEventListener("click", shareVotes);
  $("clearvotes").addEventListener("click", function () {
    if (confirm("Clear every vote stored in this browser?")) { votes = {}; store("votes", votes); renderDecisions(); }
  });
})();
