// Desktop dropdown panels in the site header (guidelines 6.1 and 6.2).
// Opens on click, closes on Esc, outside click, or when another one opens.

const header = document.querySelector(".site-header");

if (header) {
  const triggers = [...header.querySelectorAll("[data-dropdown-trigger]")];
  const backdrop = header.querySelector(".site-header__backdrop");

  const panelFor = (trigger) => document.getElementById(trigger.getAttribute("aria-controls"));

  const close = (trigger) => {
    trigger.setAttribute("aria-expanded", "false");
    panelFor(trigger)?.classList.remove("nav-dropdown--open");
  };

  const closeAll = () => {
    triggers.forEach(close);
    backdrop?.classList.remove("site-header__backdrop--visible");
  };

  const open = (trigger) => {
    closeAll();
    trigger.setAttribute("aria-expanded", "true");
    panelFor(trigger)?.classList.add("nav-dropdown--open");
    backdrop?.classList.add("site-header__backdrop--visible");
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      isOpen ? closeAll() : open(trigger);
    });
  });

  backdrop?.addEventListener("click", closeAll);

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeAll();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openTrigger = triggers.find((t) => t.getAttribute("aria-expanded") === "true");
    if (openTrigger) {
      closeAll();
      openTrigger.focus();
    }
  });

  // Panels are desktop only; close them if the viewport shrinks below lg.
  window.matchMedia("(min-width: 980px)").addEventListener("change", (event) => {
    if (!event.matches) closeAll();
  });
}
