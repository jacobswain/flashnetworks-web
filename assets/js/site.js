// Static-site behavior for the Flash design system's marketing components (no React at runtime):
// the header's scrolled state, the mobile menu dialog, and the contact form's mailto hand-off.
(function () {
  var root = document.documentElement;

  // Header: data-scrolled after 48px, as MarketingHeader does.
  var header = document.querySelector(".fl-mk-header");
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 48) header.setAttribute("data-scrolled", "");
    else header.removeAttribute("data-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu: a native modal <dialog>, filled from <template id="site-menu">.
  var toggle = document.querySelector(".fl-mk-header__toggle");
  var dialog = document.querySelector("dialog.fl-mk-menu");
  var tpl = document.getElementById("site-menu");
  if (toggle && dialog && tpl && dialog.showModal) {
    var close = function () {
      if (dialog.open) dialog.close();
    };
    dialog.addEventListener("close", function () {
      dialog.innerHTML = "";
      root.classList.remove("fl-mk-menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    });
    toggle.addEventListener("click", function () {
      dialog.innerHTML = "";
      dialog.appendChild(tpl.content.cloneNode(true));
      dialog.showModal();
      root.classList.add("fl-mk-menu-open");
      toggle.setAttribute("aria-expanded", "true");
      var btn = dialog.querySelector("[data-menu-close]");
      if (btn) btn.focus();
    });
    dialog.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-menu-close]") || t.closest("a")) close();
    });
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (mq) {
      if (mq.matches) close();
    });
  }

  // Sections fade up as they scroll into view (CSS skips this when reduced motion is set).
  var reveal = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
    // Safety net: if the observer never reports (a paused or headless view), show everything.
    setTimeout(function () {
      if (!document.querySelector("[data-reveal].is-in")) reveal.forEach(function (el) { el.classList.add("is-in"); });
    }, 2500);
  } else {
    reveal.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Contact form: a static site can't post, so Send opens the visitor's email app.
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var name = (f.fname.value + " " + f.lname.value).trim();
      var lines = [f.message.value, "", name, f.email.value];
      if (f.station && f.station.value) lines.push(f.station.value);
      window.location.href =
        "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent("Website inquiry from " + name) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      var note = form.querySelector(".contact-form__note");
      if (note) note.hidden = false;
    });
  }
})();
