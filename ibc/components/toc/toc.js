// Table of contents: toggle on phones, highlight the section in view.

document.querySelectorAll(".toc").forEach((toc) => {
  const toggle = toc.querySelector(".toc__toggle");
  const links = [...toc.querySelectorAll(".toc__link")];

  const setOpen = (isOpen) => {
    toc.classList.toggle("toc--open", isOpen);
    toggle?.setAttribute("aria-expanded", String(isOpen));
  };

  toggle?.addEventListener("click", () => setOpen(!toc.classList.contains("toc--open")));

  // Close the phone list after picking an item.
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  const targets = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.hash === `#${id}`;
      link.classList.toggle("toc__link--active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  // The active item is the last section whose top has passed the upper third of the screen.
  const update = () => {
    const line = window.innerHeight / 3;
    let current = targets[0];
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top <= line) current = target;
    });
    if (current) setActive(current.id);
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );
  update();
});
