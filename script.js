/* ==========================================================================
   African Widows Relief Foundation (AWRF)
   Interactive Behaviors — africanwidowsrelief.org
   ========================================================================== */

(() => {
  "use strict";

  const CONTACT_PHONE = "2348081467724";
  const CONTACT_EMAIL = "contact@africanwidowsrelief.org";

  // Official 2026 Calendar supplied by AWRF
  const EVENTS_2026 = [
    { date: "2026-01-25", month: "Jan", day: "25", title: "January End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-02-22", month: "Feb", day: "22", title: "February End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-03-29", month: "Mar", day: "29", title: "March End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-04-26", month: "Apr", day: "26", title: "April End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-05-24", month: "May", day: "24", title: "May End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-06-23", month: "Jun", day: "23", title: "International Widows Day", time: "Annual Observance · Special Programme", type: "special" },
    { date: "2026-07-26", month: "Jul", day: "26", title: "July End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-08-23", month: "Aug", day: "23", title: "August End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-09-27", month: "Sep", day: "27", title: "September End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-10-25", month: "Oct", day: "25", title: "October End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-11-22", month: "Nov", day: "22", title: "November End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" },
    { date: "2026-12-27", month: "Dec", day: "27", title: "December End of Month Event", time: "4th Sunday · 12:00 noon", type: "monthly" }
  ];

  // Utility: Toast notification
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Sticky header shadow
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  }, { passive: true });

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copyright year
  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, currentYear));
  }

  // Render 2026 Events Calendar
  const eventsGrid = document.getElementById("eventsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const heroNextTitle = document.getElementById("heroNextTitle");
  const heroNextMeta = document.getElementById("heroNextMeta");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function parseLocalDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  const enrichedEvents = EVENTS_2026.map((ev) => {
    const evDate = parseLocalDate(ev.date);
    return {
      ...ev,
      dateObj: evDate,
      isPast: evDate < today
    };
  });

  const nextEvent = enrichedEvents.find((ev) => !ev.isPast) || null;

  if (nextEvent) {
    nextEvent.isNext = true;
    const formattedDate = nextEvent.dateObj.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    if (heroNextTitle) heroNextTitle.textContent = nextEvent.title;
    if (heroNextMeta) heroNextMeta.textContent = `${formattedDate} · ${nextEvent.type === "special" ? "Special Annual Programme" : "12:00 noon"}`;
  } else if (heroNextTitle && heroNextMeta) {
    heroNextTitle.textContent = "Monthly 4th Sunday Gatherings";
    heroNextMeta.textContent = "Held every 4th Sunday at 12:00 noon · Call for 2027 dates";
  }

  function renderEvents(filter = "all") {
    if (!eventsGrid) return;
    let items = enrichedEvents;

    if (filter === "upcoming") {
      items = enrichedEvents.filter((ev) => !ev.isPast);
    } else if (filter === "special") {
      items = enrichedEvents.filter((ev) => ev.type === "special");
    }

    if (items.length === 0) {
      eventsGrid.innerHTML = `
        <div class="events-note" style="grid-column: 1 / -1; margin-top: 0;">
          <span>All scheduled 2026 dates have passed. Contact us on <strong>+234 808 146 7724</strong> for our upcoming monthly 4th Sunday gathering.</span>
        </div>
      `;
      return;
    }

    eventsGrid.innerHTML = items
      .map((ev) => {
        const classes = ["event-card"];
        let badge = "Monthly";

        if (ev.type === "special") {
          classes.push("is-special");
          badge = "Special Event";
        }
        if (ev.isNext) {
          classes.push("is-next");
          badge = "Next Up";
        } else if (ev.isPast) {
          classes.push("is-past");
          badge = ev.type === "special" ? "Special · Past" : "Completed";
        }

        return `
          <article class="${classes.join(" ")}">
            <div class="event-date-box">
              <span class="event-month">${ev.month}</span>
              <span class="event-day">${ev.day}</span>
              <span class="event-year">2026</span>
            </div>
            <div>
              <span class="event-status">${badge}</span>
              <h3>${ev.title}</h3>
              <div class="event-meta">${ev.time}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderEvents("all");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderEvents(btn.dataset.filter || "all");
    });
  });

  // Copy to Clipboard buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-label") || "Text";
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      showToast(`${label} copied: ${value}`);

      if (btn.classList.contains("copy-btn")) {
        const labelSpan = btn.querySelector("span");
        const original = labelSpan ? labelSpan.textContent : "Copy";
        btn.classList.add("copied");
        if (labelSpan) labelSpan.textContent = "Copied!";
        setTimeout(() => {
          btn.classList.remove("copied");
          if (labelSpan) labelSpan.textContent = original;
        }, 1800);
      }
    });
  });

  // Interactive Partnership Selector
  const sponsorOptions = document.querySelectorAll(".sponsor-option");
  const pledgeSummary = document.getElementById("pledgeSummary");
  const pledgeWhatsApp = document.getElementById("pledgeWhatsApp");
  const pledgeEmail = document.getElementById("pledgeEmail");
  const selectedOptions = new Set();

  function updatePledgeLinks() {
    if (!pledgeSummary || !pledgeWhatsApp || !pledgeEmail) return;
    const list = Array.from(selectedOptions);

    if (list.length === 0) {
      pledgeSummary.textContent =
        "Select any support area above to prepare a quick message for our team, or reach out directly to discuss custom partnerships and grants.";
      pledgeWhatsApp.href = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(
        "Hello AWRF, I would like to partner with your foundation."
      )}`;
      pledgeEmail.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        "Partnership Inquiry - African Widows Relief Foundation"
      )}`;
      return;
    }

    const joined = list.join(", ");
    pledgeSummary.innerHTML = `Selected (${list.length}): <strong>${joined}</strong>`;

    const message = `Hello African Widows Relief Foundation, I would like to support your mission through: ${joined}. Please share how I can partner with you.`;
    pledgeWhatsApp.href = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(message)}`;
    pledgeEmail.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Partnership / Sponsorship Inquiry - AWRF"
    )}&body=${encodeURIComponent(message)}`;
  }

  sponsorOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const option = btn.dataset.option;
      if (!option) return;
      if (selectedOptions.has(option)) {
        selectedOptions.delete(option);
        btn.classList.remove("selected");
      } else {
        selectedOptions.add(option);
        btn.classList.add("selected");
      }
      updatePledgeLinks();
    });
  });

  // Contact Form -> Email or WhatsApp
  const contactForm = document.getElementById("contactForm");
  const sendFormWhatsApp = document.getElementById("sendFormWhatsApp");

  function getFormMessage() {
    const name = (document.getElementById("senderName")?.value || "").trim();
    const contact = (document.getElementById("senderPhone")?.value || "").trim();
    const topic = (document.getElementById("inquiryTopic")?.value || "General Inquiry").trim();
    const message = (document.getElementById("senderMessage")?.value || "").trim();
    return {
      name,
      contact,
      topic,
      message,
      full: `Name: ${name}\nContact: ${contact}\nTopic: ${topic}\n\n${message}`
    };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormMessage();
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `[AWRF Website] ${data.topic} - ${data.name}`
      )}&body=${encodeURIComponent(data.full)}`;
      window.location.href = mailto;
      showToast("Opening your email app...");
    });
  }

  if (sendFormWhatsApp) {
    sendFormWhatsApp.addEventListener("click", () => {
      if (contactForm && !contactForm.reportValidity()) return;
      const data = getFormMessage();
      const waUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(
        `Hello AWRF,\n${data.full}`
      )}`;
      window.open(waUrl, "_blank", "noopener");
      showToast("Opening WhatsApp...");
    });
  }

  // Official Flyer Modal
  const flyerModal = document.getElementById("flyerModal");
  const openFlyerBtn = document.getElementById("openFlyerBtn");
  const closeFlyerBtn = document.getElementById("closeFlyerBtn");

  function closeModal() {
    if (!flyerModal) return;
    flyerModal.classList.remove("open");
    flyerModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openFlyerBtn && flyerModal) {
    openFlyerBtn.addEventListener("click", () => {
      flyerModal.classList.add("open");
      flyerModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeFlyerBtn?.focus();
    });
  }

  if (closeFlyerBtn) {
    closeFlyerBtn.addEventListener("click", closeModal);
  }

  if (flyerModal) {
    flyerModal.addEventListener("click", (e) => {
      if (e.target === flyerModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && flyerModal?.classList.contains("open")) {
      closeModal();
    }
  });

  // Scroll Reveal Observer
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
})();
