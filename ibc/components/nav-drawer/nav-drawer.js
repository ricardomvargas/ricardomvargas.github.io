// Side drawer (guidelines 6.3): open/close, Esc, focus trap, scroll lock.

const drawer = document.querySelector(".nav-drawer");
const openButtons = [...document.querySelectorAll("[data-drawer-open]")];

if (drawer) {
  const panel = drawer.querySelector(".nav-drawer__panel");
  const closeButton = drawer.querySelector(".nav-drawer__close");
  const backdrop = drawer.querySelector(".nav-drawer__backdrop");
  let lastTrigger = null;

  const focusables = () =>
    [...panel.querySelectorAll("a[href], button, summary, input, [tabindex]:not([tabindex='-1'])")].filter(
      (el) => el.offsetParent !== null,
    );

  const setOpen = (isOpen) => {
    drawer.classList.toggle("nav-drawer--open", isOpen);
    drawer.inert = !isOpen;
    document.documentElement.classList.toggle("is-scroll-locked", isOpen);
    openButtons.forEach((button) => button.setAttribute("aria-expanded", String(isOpen)));
  };

  const open = (trigger) => {
    lastTrigger = trigger;
    setOpen(true);
    closeButton.focus();
  };

  const close = () => {
    setOpen(false);
    lastTrigger?.focus();
  };

  drawer.inert = true;
  openButtons.forEach((button) => button.addEventListener("click", () => open(button)));
  closeButton.addEventListener("click", close);
  backdrop.addEventListener("click", close);

  drawer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key !== "Tab") return;

    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
