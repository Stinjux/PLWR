/* Fidel Domotique — interactions et animations au défilement */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Titres révélés mot par mot ---------- */
  $$(".split-words").forEach(function (el) {
    var i = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "w";
            var inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1) { walk(child); }
      });
    };
    walk(el);
  });

  /* ---------- Révélation au défilement ---------- */
  var revealEls = $$("[data-reveal], .split-words, .pillar");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Délais en cascade pour les grilles */
  $$("[data-stagger]").forEach(function (group) {
    var step = parseFloat(group.getAttribute("data-stagger")) || 0.08;
    $$("[data-reveal]", group).forEach(function (el, idx) { el.style.setProperty("--d", (idx % 8) * step + "s"); });
  });

  /* ---------- Compteurs ---------- */
  var counters = $$("[data-count]");
  var runCounter = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var start = parseFloat(el.getAttribute("data-from") || 0);
    if (reduceMotion) { el.textContent = target; return; }
    var dur = 1600, t0 = null;
    var tick = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (target - start) * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else { counters.forEach(runCounter); }

  /* ---------- En-tête, barre de progression, parallaxe, timeline ---------- */
  var header = $(".site-header");
  var progress = $(".scroll-progress");
  var mobileCta = $(".mobile-cta");
  var parallaxEls = $$("[data-parallax]");
  var processList = $(".process");
  var processItems = processList ? $$("li", processList) : [];
  var ticking = false;

  var onScroll = function () {
    var y = window.scrollY || window.pageYOffset;
    var h = doc.scrollHeight - window.innerHeight;
    if (header && !header.classList.contains("site-header--solid")) header.classList.toggle("is-solid", y > 40);
    if (progress) progress.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    if (mobileCta) mobileCta.classList.toggle("is-visible", y > 500 && (h - y) > 260);

    if (!reduceMotion) {
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.2;
        var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
        el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
      });
    }

    if (processList) {
      var pr = processList.getBoundingClientRect();
      var p = Math.min(Math.max((window.innerHeight * 0.75 - pr.top) / (pr.height + window.innerHeight * 0.25), 0), 1);
      processList.style.setProperty("--p", p.toFixed(3));
      processItems.forEach(function (li, idx) { li.classList.toggle("is-active", p >= (idx + 0.3) / processItems.length); });
    }
    ticking = false;
  };
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Navigation mobile ---------- */
  var toggle = $(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
      });
    });
  }
  $$(".nav-drop").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentNode; var open = li.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      $$(".has-dropdown.is-open").forEach(function (li) { li.classList.remove("is-open"); });
      if (document.body.classList.contains("nav-open") && toggle) toggle.click();
    }
  });

  /* ---------- Carrousel horizontal ---------- */
  $$("[data-showcase]").forEach(function (wrap) {
    var track = $(".showcase", wrap);
    $$("[data-dir]", wrap).forEach(function (b) {
      b.addEventListener("click", function () {
        var item = $(".show-item", track);
        var w = item ? item.getBoundingClientRect().width + 22 : 360;
        track.scrollBy({ left: w * parseInt(b.getAttribute("data-dir"), 10), behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  });

  /* ---------- Filtres de projets ---------- */
  var filterBtns = $$(".filter-btn");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      $$(".project").forEach(function (p) {
        var show = f === "tous" || (p.getAttribute("data-sector") || "").indexOf(f) > -1;
        p.classList.toggle("is-hidden", !show);
        if (show) { p.classList.remove("is-in"); void p.offsetWidth; p.classList.add("is-in"); }
      });
    });
  });

  /* ---------- Visionneuse d'images ---------- */
  var lb = $(".lightbox");
  if (lb) {
    var lbImg = $("img", lb), lbCap = $("figcaption", lb), group = [], cur = 0, lastFocus = null;
    var show = function (i) {
      cur = (i + group.length) % group.length;
      var it = group[cur];
      lbImg.src = it.getAttribute("data-full");
      lbImg.alt = it.getAttribute("data-alt") || "";
      lbCap.textContent = it.getAttribute("data-caption") || "";
      var multi = group.length > 1;
      $(".lb-prev", lb).hidden = !multi; $(".lb-next", lb).hidden = !multi;
    };
    var open = function (el) {
      var g = el.getAttribute("data-group");
      group = g ? $$('[data-full][data-group="' + g + '"]') : [el];
      lastFocus = el; show(group.indexOf(el)); lb.classList.add("is-open"); document.body.style.overflow = "hidden";
      $(".lb-close", lb).focus();
    };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-full]");
      if (t) { e.preventDefault(); open(t); }
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { show(cur - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* =========================================================
     Formulaires (soumission en ligne + contact)
     ========================================================= */
  var validateField = function (field) {
    var input = $("input, select, textarea", field);
    if (!input) return true;
    var ok = input.checkValidity();
    if (input.type === "email" && input.value) ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value);
    field.classList.toggle("has-error", !ok);
    return ok;
  };
  var validateScope = function (scope) {
    var ok = true, first = null;
    $$(".field", scope).forEach(function (f) {
      var input = $("input, select, textarea", f);
      if (input && (input.required || input.value)) { if (!validateField(f)) { ok = false; first = first || input; } }
    });
    $$("[data-required-group]", scope).forEach(function (g) {
      var any = $$("input:checked", g).length > 0;
      g.classList.toggle("has-error", !any);
      if (!any) { ok = false; first = first || $("input", g); }
    });
    if (first) first.focus();
    return ok;
  };

  var serialize = function (form) {
    var data = {};
    $$("input, select, textarea", form).forEach(function (el) {
      if (!el.name || el.disabled) return;
      if ((el.type === "checkbox" || el.type === "radio") && !el.checked) return;
      var v = el.type === "checkbox" && el.value === "on" ? "Oui" : el.value;
      if (data[el.name]) data[el.name] += ", " + v; else data[el.name] = v;
    });
    return data;
  };

  var submitForm = function (form) {
    var endpoint = form.getAttribute("data-endpoint");
    var btn = $("[type=submit]", form);
    var alertBox = $(".form-alert", form);
    var data = serialize(form);
    if (data._honey) return; // robot
    var label = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Envoi en cours…';
    alertBox && alertBox.classList.remove("is-visible");

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.body.success) === "false") throw new Error("send");
        form.hidden = true;
        var status = form.parentNode.querySelector(".form-status");
        if (status) {
          status.classList.add("is-visible"); status.setAttribute("tabindex", "-1"); status.focus({ preventScroll: true });
          var top = form.parentNode.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
        }
        if (window.gtag) window.gtag("event", "generate_lead", { form_id: form.id });
      })
      .catch(function () {
        btn.disabled = false; btn.innerHTML = label;
        if (alertBox) {
          var to = form.getAttribute("data-mailto");
          var body = Object.keys(data).filter(function (k) { return k.charAt(0) !== "_"; }).map(function (k) { return k + " : " + data[k]; }).join("\n");
          var href = "mailto:" + to + "?subject=" + encodeURIComponent(data._subject || "Demande") + "&body=" + encodeURIComponent(body);
          alertBox.innerHTML = "L’envoi n’a pas fonctionné. Vous pouvez nous écrire directement à " +
            '<a href="' + href + '">' + to + "</a> — votre demande sera préremplie.";
          alertBox.classList.add("is-visible");
        }
      });
  };

  $$("form[data-endpoint]").forEach(function (form) {
    form.setAttribute("novalidate", "");
    $$(".field input, .field select, .field textarea", form).forEach(function (input) {
      input.addEventListener("blur", function () { if (input.value || input.required) validateField(input.closest(".field")); });
      input.addEventListener("input", function () { var f = input.closest(".field"); if (f.classList.contains("has-error")) validateField(f); });
    });

    var steps = $$(".step", form);
    var bar = $$(".steps-bar li", form.parentNode);
    var current = 0;
    var goTo = function (n) {
      steps[current].classList.remove("is-current");
      current = n;
      steps[current].classList.add("is-current");
      bar.forEach(function (li, i) { li.classList.toggle("is-current", i === current); li.classList.toggle("is-done", i < current); });
      var top = form.parentNode.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      var focusEl = $("h2", steps[current]); if (focusEl) { focusEl.setAttribute("tabindex", "-1"); focusEl.focus({ preventScroll: true }); }
    };
    $$("[data-next]", form).forEach(function (b) {
      b.addEventListener("click", function () { if (validateScope(steps[current])) goTo(current + 1); });
    });
    $$("[data-prev]", form).forEach(function (b) { b.addEventListener("click", function () { goTo(current - 1); }); });

    /* Services suggérés selon le secteur choisi */
    var sectorInputs = $$('input[name="Secteur"]', form);
    var updateServices = function () {
      var checked = $('input[name="Secteur"]:checked', form);
      var s = checked ? checked.getAttribute("data-key") : "";
      $$("[data-for]", form).forEach(function (chip) {
        var show = !s || chip.getAttribute("data-for").split(" ").indexOf(s) > -1 || chip.getAttribute("data-for") === "tous";
        chip.hidden = !show;
        if (!show) $("input", chip).checked = false;
      });
    };
    sectorInputs.forEach(function (r) { r.addEventListener("change", function () { updateServices(); var g = r.closest("[data-required-group]"); if (g) g.classList.remove("has-error"); }); });

    /* Présélection via ?secteur=industriel */
    var params = new URLSearchParams(window.location.search);
    var pre = params.get("secteur");
    if (pre) { var pr = $('input[name="Secteur"][data-key="' + pre + '"]', form); if (pr) pr.checked = true; }
    if (sectorInputs.length) updateServices();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var scope = steps.length ? steps[current] : form;
      if (!validateScope(scope)) return;
      submitForm(form);
    });
  });

  /* Année courante */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
