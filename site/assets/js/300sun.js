// 300sun — small, no dependencies.
(function () {
  var html = document.documentElement;
  var es = html.lang === "es";
  var PHONE = "34615858017";

  // Travel advisor links (?ref=agency-name), remembered while the visitor browses the site
  var ref = (location.search.match(/[?&]ref=([a-z0-9-]{2,40})/i) || [])[1];
  try { if (ref) sessionStorage.setItem("ref", ref); else ref = sessionStorage.getItem("ref"); } catch (e) {}
  if (ref && !/^[a-z0-9-]{2,40}$/i.test(ref)) ref = null;

  // Header border once you leave the top
  var top = document.querySelector(".top");
  function onScroll() { if (top) top.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Photos not uploaded yet: keep the frame, show the caption instead of a broken image
  document.querySelectorAll("figure[data-caption] img").forEach(function (img) {
    function empty() { img.closest("figure").classList.add("empty"); }
    if (img.complete && img.naturalWidth === 0) empty();
    img.addEventListener("error", empty);
  });

  // Fade things in as they reach the screen
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rise").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".rise").forEach(function (el) { el.classList.add("in"); });
  }

  // Valencia climate: average high / low per month (approximate, from AEMET normals for Valencia, rounded)
  var CLIMATE = [[16, 7], [17, 8], [19, 10], [21, 12], [24, 15], [27, 19], [30, 22], [30, 22], [28, 20], [25, 16], [20, 11], [17, 8]];
  var MONTHS = es
    ? ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
    : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function climateLine(d) {
    var c = CLIMATE[d.getMonth()];
    return es
      ? "<span>Media en " + MONTHS[d.getMonth()] + " <b>" + c[0] + "° / " + c[1] + "°</b></span>"
      : "<span>Average in " + MONTHS[d.getMonth()] + " <b>" + c[0] + "° / " + c[1] + "°</b></span>";
  }

  // Today's sun in Valencia (sunrise equation, good to about a minute)
  var sunEl = document.getElementById("sun-today");
  if (sunEl) {
    var LAT = 39.4699, LNG = -0.3763, rad = Math.PI / 180;
    var jd = Date.now() / 864e5 + 2440587.5;
    var n = Math.round(jd - 2451545 + 0.0008);
    var Jstar = n - LNG / 360;
    var M = (357.5291 + 0.98560028 * Jstar) % 360;
    var C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
    var L = (M + C + 180 + 102.9372) % 360;
    var Jt = 2451545 + Jstar + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
    var dec = Math.asin(Math.sin(L * rad) * Math.sin(23.4397 * rad));
    var w0 = Math.acos((Math.sin(-0.833 * rad) - Math.sin(LAT * rad) * Math.sin(dec)) / (Math.cos(LAT * rad) * Math.cos(dec))) / rad;
    function toDate(j) { return new Date((j - 2440587.5) * 864e5); }
    var rise = toDate(Jt - w0 / 360), set = toDate(Jt + w0 / 360);
    var fmt = function (d) { return d.toLocaleTimeString(es ? "es-ES" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }); };
    var mins = Math.round((set - rise) / 6e4);
    var light = Math.floor(mins / 60) + " h " + String(mins % 60).padStart(2, "0") + " min";
    sunEl.innerHTML = es
      ? "<span>Hoy en Valencia</span><span>Amanece <b>" + fmt(rise) + "</b></span><span>Anochece <b>" + fmt(set) + "</b></span><span><b>" + light + "</b> de luz</span>"
      : "<span>Today in Valencia</span><span>Sunrise <b>" + fmt(rise) + "</b></span><span>Sunset <b>" + fmt(set) + "</b></span><span><b>" + light + "</b> of daylight</span>";
    sunEl.innerHTML += climateLine(new Date());
  }

  // Service buttons pre-select the form
  document.querySelectorAll("[data-service]").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = document.querySelector("form.ask select[name=service]");
      if (sel) sel.value = a.getAttribute("data-service");
    });
  });

  // Enquiry form → WhatsApp with everything already written
  var form = document.querySelector("form.ask");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = form.elements;
      var details = [
        (es ? "Me interesa: " : "Interested in: ") + f.service.options[f.service.selectedIndex].text,
        f.date.value && (es ? "Fecha: " : "Date: ") + f.date.value,
        f.people.value && (es ? "Personas: " : "People: ") + f.people.value,
        f.ship.value && (es ? "Barco / alojamiento: " : "Ship / hotel: ") + f.ship.value
      ].filter(Boolean).join("\n");
      var msg = (es ? "Hola 300sun, os escribo desde la web." : "Hi 300sun, I found you on your website.") +
        "\n\n" + details + (f.notes.value ? "\n\n" + f.notes.value : "") + "\n\n— " + f.name.value;
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }

  // Plan your walk (/plan/) → WhatsApp with the answers as a short summary for the guide.
  // Every question carries its summary name in data-q; scales (1–5) go on one line.
  var plan = document.querySelector("form.plan");
  if (plan) {
    plan.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var lines = [], scales = [];
      plan.querySelectorAll("[data-q]").forEach(function (q) {
        var v = q.tagName === "FIELDSET"
          ? Array.prototype.map.call(q.querySelectorAll("input:checked"), function (i) { return i.value; }).join(", ")
          : q.value.trim();
        if (!v) return;
        if (q.classList.contains("scale")) scales.push(q.getAttribute("data-q") + " " + v);
        else lines.push(q.getAttribute("data-q") + ": " + v);
      });
      if (scales.length) lines.push("\n" + plan.getAttribute("data-scales") + "\n" + scales.join("\n"));
      var notes = plan.elements.notes.value.trim();
      var msg = plan.getAttribute("data-hello") + "\n\n" + lines.join("\n") +
        (notes ? "\n\n" + notes : "") + "\n\n— " + plan.elements.name.value.trim();
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  }

  // Walk bookings — Cal.com event link ("username/event-slug").
  // Leave empty until the Cal.com account exists; the WhatsApp fallback shows instead.
  var CAL_LINK = "300-sun/old-town-walk";
  var privacyHref = es ? "/es/legal/#cookies" : "/legal/#cookies";

  // Nothing from Cal.com loads until the visitor asks for it (privacy: no third-party requests or cookies before that)
  var calLoaded = false;
  function loadCal(frame, minutes) {
    if (calLoaded) return;
    calLoaded = true;
    frame.innerHTML = "";
    frame.classList.add("is-open");
    // Cal.com's standard embed loader
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    Cal("init", "walk", { origin: "https://cal.com" });
    // Pass the ad's utm_* tags on to Cal.com so each booking shows where it came from
    var utm = location.search.match(/utm_[a-z]+=[^&]*/g) || [];
    // Always Valencia time: otherwise Cal.com converts to the visitor's zone and a 9:00 walk reads 3:00am in New York
    utm.push("cal.tz=Europe/Madrid");
    // Advisor bookings: tag them and write the agency in the notes
    if (ref) {
      var r = ref.toLowerCase();
      utm = utm.filter(function (p) { return !/^utm_(source|campaign)=/.test(p); });
      utm.push("utm_source=advisor", "utm_campaign=" + r, "notes=" + encodeURIComponent("Referred by travel advisor: " + r));
    }
    // The length picked on our side opens the calendar on that length (Cal.com event with 3 / 4 / 6 h)
    if (minutes) utm.push("duration=" + minutes);
    Cal.ns.walk("inline", { elementOrSelector: "#" + frame.id, calLink: CAL_LINK + (utm.length ? "?" + utm.join("&") : ""), config: { layout: "month_view", theme: "light", hideEventTypeDetails: "true" } });
    // Site colours inside the calendar: paper ground, ink for the chosen day, sun for today
    Cal.ns.walk("ui", { theme: "light", layout: "month_view", hideEventTypeDetails: true, cssVarsPerTheme: { light: {
      "cal-brand": "#1a1a1a", "cal-brand-emphasis": "#000000", "cal-brand-text": "#f5f5f3",
      "cal-bg": "#f5f5f3", "cal-bg-muted": "#ecebe6", "cal-bg-subtle": "#ecebe6", "cal-bg-emphasis": "#d9d7d0",
      "cal-border": "#d9d7d0", "cal-border-subtle": "#d9d7d0", "cal-border-booker": "#d9d7d0",
      "cal-text": "#1a1a1a", "cal-text-emphasis": "#1a1a1a", "cal-text-subtle": "#5b5a56", "cal-text-muted": "#5b5a56"
    } } });
  }

  // Weather for the next 14 days above the booking calendar (Open-Meteo, free, no cookies).
  // Like Cal.com, it's only requested once the visitor opens the calendar.
  var SKY = { 0: ["Sunny", "Sol"], 1: ["Mostly sunny", "Casi despejado"], 2: ["Some cloud", "Algo nublado"], 3: ["Cloudy", "Nublado"],
    45: ["Fog", "Niebla"], 48: ["Fog", "Niebla"], 51: ["Drizzle", "Llovizna"], 53: ["Drizzle", "Llovizna"], 55: ["Drizzle", "Llovizna"],
    61: ["Rain", "Lluvia"], 63: ["Rain", "Lluvia"], 65: ["Heavy rain", "Lluvia fuerte"], 80: ["Showers", "Chubascos"],
    81: ["Showers", "Chubascos"], 82: ["Heavy showers", "Chubascos fuertes"], 95: ["Storms", "Tormenta"], 96: ["Storms", "Tormenta"], 99: ["Storms", "Tormenta"] };
  var wxLoaded = false;
  function loadWeather(box) {
    if (!box || wxLoaded || !window.fetch) return;
    wxLoaded = true;
    fetch("https://api.open-meteo.com/v1/forecast?latitude=39.47&longitude=-0.376&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FMadrid&forecast_days=14")
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) {
        var d = j.daily, days = "";
        for (var i = 0; i < d.time.length; i++) {
          var day = new Date(d.time[i] + "T12:00:00");
          var label = day.toLocaleDateString(es ? "es-ES" : "en-GB", { weekday: "short", day: "numeric" });
          var sky = (SKY[d.weather_code[i]] || ["Mixed", "Variable"])[es ? 1 : 0];
          var rain = d.precipitation_probability_max[i];
          days += "<li><span class=\"d\">" + label + "</span><b>" + Math.round(d.temperature_2m_max[i]) + "°</b><span class=\"lo\">" +
            Math.round(d.temperature_2m_min[i]) + "°</span><span class=\"s\">" + sky + "</span>" +
            (rain >= 30 ? "<span class=\"r\">" + rain + "%</span>" : "") + "</li>";
        }
        var later = new Date(); later.setDate(later.getDate() + 14);
        var c = CLIMATE[later.getMonth()];
        box.innerHTML = "<p class=\"wx-title\">" + (es ? "El tiempo en Valencia, próximos 14 días" : "Weather in Valencia, next 14 days") + "</p>" +
          "<ol class=\"wx-days\">" + days + "</ol><p class=\"wx-note\">" +
          (es ? "¿Más adelante? En " + MONTHS[later.getMonth()] + " suele hacer " + c[0] + "° de máxima y " + c[1] + "° de mínima. Previsión de Open-Meteo."
              : "Further ahead? In " + MONTHS[later.getMonth()] + " it’s usually " + c[0] + "° by day and " + c[1] + "° at night. Forecast from Open-Meteo.") + "</p>";
        box.hidden = false;
      })
      .catch(function () { wxLoaded = false; });
  }

  // /walk/: pick the length (3 h is already picked), press Book now, the calendar takes over the page
  var buy = document.querySelector(".buy[data-walk]");
  if (buy) {
    var minutes = 180;
    var pills = buy.querySelectorAll(".pills button");
    var priceEls = document.querySelectorAll("b[data-price]");
    var sumEl = document.querySelector("[data-summary]");
    pills.forEach(function (b) {
      b.addEventListener("click", function () {
        pills.forEach(function (o) { o.setAttribute("aria-checked", o === b ? "true" : "false"); });
        minutes = +b.getAttribute("data-min");
        priceEls.forEach(function (el) { el.textContent = b.getAttribute("data-price"); });
      });
    });
    var calFrame = document.getElementById("cal-walk");
    function startBooking() {
      if (!CAL_LINK) {
        location.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(buy.getAttribute("data-hello") + " " + (minutes / 60) + " h");
        return;
      }
      var picked = buy.querySelector('.pills [aria-checked="true"]');
      if (sumEl && picked) sumEl.textContent = picked.getAttribute("data-label") + " · " + picked.getAttribute("data-price");
      document.body.classList.add("booking-open");
      window.scrollTo(0, 0);
      loadCal(calFrame, minutes);
      loadWeather(document.querySelector("[data-weather]"));
    }
    document.querySelectorAll("[data-book]").forEach(function (b) { b.addEventListener("click", startBooking); });
    // Coming from a "Book now" on another page (/walk/?book): go straight to the calendar
    if (/[?&]book\b/.test(location.search)) startBooking();
    // "Change": back to the page. Cal.com keeps its first length, so a new length reloads the calendar.
    document.querySelectorAll("[data-unbook]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.body.classList.remove("booking-open");
        calLoaded = false;
        calFrame.innerHTML = "";
        calFrame.classList.remove("is-open");
      });
    });
  }

  // Paella and groups: a short form that opens WhatsApp with the booking already written
  document.querySelectorAll("form[data-wa]").forEach(function (f) {
    var out = f.querySelector(".stepper output"), hidden = f.querySelector("input[name=people]");
    var each = +f.getAttribute("data-each") || 0;
    var totals = document.querySelectorAll("[data-total]");
    function setPeople(n) {
      var min = +hidden.min || 1, max = +hidden.max || 99;
      n = Math.max(min, Math.min(max, n));
      hidden.value = n; out.textContent = n;
      if (each) totals.forEach(function (t) { t.textContent = (es ? (n * each) + " €" : "€" + n * each); });
    }
    if (out) {
      f.querySelectorAll(".stepper button").forEach(function (b) {
        b.addEventListener("click", function () { setPeople(+hidden.value + (+b.getAttribute("data-step"))); });
      });
      setPeople(+hidden.value);
    }
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var lines = [];
      f.querySelectorAll("[data-q]").forEach(function (q) { if ((q.type === "radio" || q.type === "checkbox") && !q.checked) return; if (q.value.trim()) lines.push(q.getAttribute("data-q") + ": " + q.value.trim()); });
      if (ref) lines.push("Advisor: " + ref);
      var msg = f.getAttribute("data-wa") + (lines.length ? "\n\n" + lines.join("\n") : "");
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  });

  // Button feedback: a short spinner after a tap, so people see something happened.
  // (The empty touchstart listener makes :active work on iPhone.)
  document.addEventListener("touchstart", function () {}, { passive: true });
  function busy(b) { if (!b) return; b.classList.add("is-loading"); setTimeout(function () { b.classList.remove("is-loading"); }, 1200); }
  document.querySelectorAll("a.btn.book").forEach(function (a) { a.addEventListener("click", function () { busy(a); }); });
  document.querySelectorAll("form[data-wa]").forEach(function (f) {
    f.addEventListener("submit", function (ev) { busy(ev.submitter || f.querySelector("button[type=submit]")); });
  });

  // Phones: a bar with the price and the button stays at the bottom until the real box is on screen
  // (Nicolás, 2026-11-05: the button is always there, on every page, wherever you scroll)
  if (document.querySelector(".sticky-cta")) document.body.classList.add("has-sticky");

  // Presentation mode: P to toggle, arrows / space to move, Esc to leave
  var slides = function () { return Array.prototype.slice.call(document.querySelectorAll(".hero, section.block, .foot")); };
  var hint = document.createElement("div");
  hint.className = "present-hint";
  hint.textContent = es ? "Modo presentación · ← → · Esc para salir" : "Presentation · ← → · Esc to exit";
  document.body.appendChild(hint);

  function setPresent(on) {
    html.classList.toggle("present", on);
    if (on) { hint.classList.add("show"); setTimeout(function () { hint.classList.remove("show"); }, 2600); }
  }
  function go(dir) {
    var s = slides(), y = window.scrollY + 4, i = 0;
    for (var k = 0; k < s.length; k++) if (s[k].offsetTop <= y) i = k;
    var next = s[Math.max(0, Math.min(s.length - 1, i + dir))];
    next.scrollIntoView({ behavior: "smooth" });
  }
  document.addEventListener("keydown", function (e) {
    var t = e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "p" || e.key === "P") { setPresent(!html.classList.contains("present")); return; }
    if (!html.classList.contains("present")) return;
    if (e.key === "Escape") setPresent(false);
    else if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); go(-1); }
  });
  document.querySelectorAll("[data-present]").forEach(function (b) {
    b.addEventListener("click", function () { setPresent(true); window.scrollTo(0, 0); });
  });
  if (/[?&]present\b/.test(location.search)) setPresent(true);
})();
