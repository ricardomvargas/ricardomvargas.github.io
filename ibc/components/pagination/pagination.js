// Pagination (guidelines 6.11). Builds the markup for a page list; the caller
// decides what a page link points to and handles clicks.

/**
 * Page numbers to show: always the first and last page, and the current page
 * with one neighbour on each side. `null` marks a gap ("…").
 * @param {number} current 1-based current page
 * @param {number} total number of pages
 * @returns {(number|null)[]}
 */
export function pageRange(current, total) {
  const pages = [];
  for (let page = 1; page <= total; page += 1) {
    const isEdge = page === 1 || page === total;
    const isNear = Math.abs(page - current) <= 1;
    if (isEdge || isNear) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== null) {
      pages.push(null);
    }
  }
  return pages;
}

/**
 * Renders the pagination into `nav` (a <nav class="pagination"> element).
 * @param {HTMLElement} nav
 * @param {{ current: number, total: number, href: (page: number) => string }} options
 */
export function renderPagination(nav, { current, total, href }) {
  nav.hidden = total <= 1;
  if (total <= 1) {
    nav.replaceChildren();
    return;
  }

  const list = document.createElement("ul");
  list.className = "pagination__list";

  list.append(stepItem("Previous", current - 1, current === 1, href, "prev"));

  for (const page of pageRange(current, total)) {
    const item = document.createElement("li");
    if (page === null) {
      item.className = "pagination__item pagination__item--gap";
      item.innerHTML = '<span class="pagination__gap" aria-hidden="true">…</span>';
    } else {
      item.className = "pagination__item pagination__item--number";
      const link = document.createElement("a");
      link.className = "pagination__link";
      link.href = href(page);
      link.dataset.page = String(page);
      link.textContent = String(page);
      link.setAttribute("aria-label", `Page ${page}`);
      if (page === current) link.setAttribute("aria-current", "page");
      item.append(link);
    }
    list.append(item);
  }

  const status = document.createElement("li");
  status.className = "pagination__item pagination__item--status";
  status.innerHTML = `<span class="pagination__status">Page ${current} of ${total}</span>`;
  list.append(status);

  list.append(stepItem("Next", current + 1, current === total, href, "next"));

  nav.replaceChildren(list);
}

function stepItem(label, page, disabled, href, rel) {
  const item = document.createElement("li");
  item.className = `pagination__item pagination__item--${rel}`;
  const arrow = rel === "prev" ? "←" : "→";
  if (disabled) {
    item.innerHTML = `<span class="pagination__link pagination__link--disabled" aria-disabled="true">${
      rel === "prev" ? `${arrow} ${label}` : `${label} ${arrow}`
    }</span>`;
    return item;
  }
  const link = document.createElement("a");
  link.className = "pagination__link";
  link.href = href(page);
  link.rel = rel;
  link.dataset.page = String(page);
  link.textContent = rel === "prev" ? `${arrow} ${label}` : `${label} ${arrow}`;
  item.append(link);
  return item;
}
