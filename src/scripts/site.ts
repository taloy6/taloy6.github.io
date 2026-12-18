/**
 * Client behaviour for the Gwern-style layout:
 *
 *   1. theme switch (auto / light / dark), persisted in localStorage
 *   2. margin-note layout: place each sidenote next to its reference and stack
 *      neighbours so they never overlap
 *   3. hover popups for links to other notes (data from /popups.json)
 *   4. table-of-contents highlighting while scrolling
 *
 * Everything degrades to a readable page without JavaScript.
 */

type PopupEntry = { title: string; description: string; date: string };

const THEME_KEY = "gw-theme";
const WIDE_QUERY = "(min-width: 1480px)";

/* -------------------------------------------------------------------------
   Theme
   ------------------------------------------------------------------------- */

function setupTheme(): void {
  const root = document.documentElement;
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    "#gw-toolbar [data-theme-choice]",
  );
  if (buttons.length === 0) return;

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const resolve = (choice: string): string =>
    choice === "auto" ? (media.matches ? "dark" : "light") : choice;

  const apply = (choice: string): void => {
    root.dataset.theme = resolve(choice);
    root.dataset.themeChoice = choice;
    buttons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === choice),
      );
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const choice = button.dataset.themeChoice ?? "auto";
      try {
        localStorage.setItem(THEME_KEY, choice);
      } catch {
        /* private mode: the choice simply won't persist */
      }
      apply(choice);
    });
  });

  media.addEventListener("change", () => {
    if ((root.dataset.themeChoice ?? "auto") === "auto") apply("auto");
  });

  apply(root.dataset.themeChoice ?? "auto");
}

/* -------------------------------------------------------------------------
   Sidenotes
   ------------------------------------------------------------------------- */

function layoutSidenotes(): void {
  const grafs = document.querySelectorAll<HTMLElement>(
    "#markdownBody .graf.has-sidenote",
  );
  if (grafs.length === 0) return;

  if (!window.matchMedia(WIDE_QUERY).matches) {
    grafs.forEach((graf) => {
      graf.querySelectorAll<HTMLElement>(".sidenote").forEach((note) => {
        note.style.removeProperty("--sidenote-top");
      });
    });
    return;
  }

  let cursor = Number.NEGATIVE_INFINITY;

  grafs.forEach((graf) => {
    const grafRect = graf.getBoundingClientRect();

    graf.querySelectorAll<HTMLElement>(".sidenote").forEach((note) => {
      const refId = note.dataset.ref;
      const anchor = refId ? document.getElementById(refId) : null;
      const anchorRect = (anchor ?? graf).getBoundingClientRect();

      let top = anchorRect.top - grafRect.top - 4;
      const height = note.offsetHeight;
      const absoluteTop = grafRect.top + top;

      // Keep at least 8px of air between neighbouring notes.
      if (absoluteTop < cursor + 8) {
        top = cursor + 8 - grafRect.top;
      }

      top = Math.max(-4, top);
      note.style.setProperty("--sidenote-top", `${Math.round(top)}px`);
      cursor = grafRect.top + top + height;
    });
  });
}

function setupSidenotes(): void {
  let frame = 0;
  const schedule = (): void => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      layoutSidenotes();
    });
  };

  layoutSidenotes();
  window.addEventListener("resize", schedule, { passive: true });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(schedule).catch(() => undefined);
  }

  const main = document.querySelector("main");
  if (main && "ResizeObserver" in window) {
    new ResizeObserver(schedule).observe(main);
  }

  window.addEventListener("load", schedule);
}

/* -------------------------------------------------------------------------
   Hover popups
   ------------------------------------------------------------------------- */

async function loadPopupData(): Promise<Record<string, PopupEntry> | null> {
  try {
    const response = await fetch("/popups.json");
    if (!response.ok) return null;
    return (await response.json()) as Record<string, PopupEntry>;
  } catch {
    return null;
  }
}

function setupPopups(): void {
  if (window.matchMedia("(hover: none)").matches) return;

  const candidates = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'),
  ).filter((link) => {
    const href = link.getAttribute("href") ?? "";
    return href !== "/" && !link.hasAttribute("data-popup-ignore");
  });

  if (candidates.length === 0) return;

  let data: Record<string, PopupEntry> | null = null;
  let popup: HTMLElement | null = null;
  let showingFor: HTMLAnchorElement | null = null;
  let showTimer = 0;
  let hideTimer = 0;

  const ensurePopup = (): HTMLElement => {
    if (popup) return popup;
    popup = document.createElement("div");
    popup.id = "gw-popup";
    popup.setAttribute("role", "tooltip");
    popup.setAttribute("aria-hidden", "true");
    document.body.appendChild(popup);

    popup.addEventListener("mouseenter", () => window.clearTimeout(hideTimer));
    popup.addEventListener("mouseleave", () => {
      hideTimer = window.setTimeout(hide, 160);
    });
    return popup;
  };

  const hide = (): void => {
    window.clearTimeout(showTimer);
    showingFor = null;
    if (!popup) return;
    popup.classList.remove("visible");
    popup.setAttribute("aria-hidden", "true");
  };

  const place = (element: HTMLElement, link: HTMLAnchorElement): void => {
    const rect = link.getBoundingClientRect();
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const margin = 10;

    let left = rect.left + window.scrollX;
    left = Math.min(
      left,
      window.scrollX + document.documentElement.clientWidth - width - margin,
    );
    left = Math.max(left, window.scrollX + margin);

    const below = rect.bottom + window.scrollY + 8;
    const fitsBelow =
      rect.bottom + height + 16 < document.documentElement.clientHeight;
    const top = fitsBelow ? below : rect.top + window.scrollY - height - 8;

    element.style.left = `${Math.round(left)}px`;
    element.style.top = `${Math.round(Math.max(top, window.scrollY + margin))}px`;
  };

  const show = (link: HTMLAnchorElement, entry: PopupEntry): void => {
    const element = ensurePopup();
    element.innerHTML = "";

    const bar = document.createElement("div");
    bar.className = "popup-title-bar";

    const title = document.createElement("span");
    title.className = "popup-title";
    title.textContent = entry.title;
    bar.appendChild(title);

    if (entry.date) {
      const date = document.createElement("span");
      date.textContent = entry.date;
      bar.appendChild(date);
    }

    if (entry.description) {
      const body = document.createElement("div");
      body.className = "popup-body";
      const paragraph = document.createElement("p");
      paragraph.textContent = entry.description;
      body.appendChild(paragraph);
      element.append(bar, body);
    } else {
      element.append(bar);
    }
    element.classList.add("visible");
    element.setAttribute("aria-hidden", "false");
    place(element, link);
  };

  const resolveKey = (link: HTMLAnchorElement): string => {
    const url = new URL(link.getAttribute("href") ?? "/", location.origin);
    return url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  };

  const prepare = (): void => {
    if (!data) return;
    candidates.forEach((link) => {
      const key = resolveKey(link);
      if (data && key in data && key !== location.pathname) {
        link.dataset.popup = "true";
      }
    });
  };

  loadPopupData().then((result) => {
    data = result;
    prepare();
  });

  document.addEventListener("mouseover", (event) => {
    const link = (event.target as Element | null)?.closest?.(
      'a[href^="/"]',
    ) as HTMLAnchorElement | null;
    if (!link) return;
    if (!data) return;

    const key = resolveKey(link);
    const entry = data[key];
    if (!entry || key === location.pathname) return;

    window.clearTimeout(hideTimer);
    window.clearTimeout(showTimer);
    showTimer = window.setTimeout(() => {
      showingFor = link;
      show(link, entry);
    }, 220);
  });

  document.addEventListener("mouseout", (event) => {
    const link = (event.target as Element | null)?.closest?.(
      'a[href^="/"]',
    ) as HTMLAnchorElement | null;
    if (!link || link !== showingFor) return;
    const related = (event as MouseEvent).relatedTarget as Element | null;
    if (related && popup && popup.contains(related)) return;
    hideTimer = window.setTimeout(hide, 140);
  });

  window.addEventListener("scroll", hide, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
}

/* -------------------------------------------------------------------------
   Table of contents
   ------------------------------------------------------------------------- */

function setupToc(): void {
  const toc = document.getElementById("TOC");
  if (!toc) return;

  const links = Array.from(
    toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
  );
  if (links.length === 0) return;

  const targets = links
    .map((link) => {
      const id = decodeURIComponent((link.getAttribute("href") ?? "").slice(1));
      const heading = document.getElementById(id);
      return heading ? { link, heading } : null;
    })
    .filter(
      (value): value is { link: HTMLAnchorElement; heading: HTMLElement } =>
        Boolean(value),
    );

  let active: HTMLAnchorElement | null = null;

  const update = (): void => {
    const line = window.innerHeight * 0.2;
    let current: (typeof targets)[number] | null = null;

    for (const target of targets) {
      if (target.heading.getBoundingClientRect().top <= line) current = target;
    }

    const next = current ? current.link : null;
    if (next === active) return;
    active?.classList.remove("active");
    active?.removeAttribute("aria-current");
    active = next;
    active?.classList.add("active");
    active?.setAttribute("aria-current", "true");
  };

  let frame = 0;
  const schedule = (): void => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  update();
}

/* ------------------------------------------------------------------------- */

function boot(): void {
  setupTheme();
  setupSidenotes();
  setupPopups();
  setupToc();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
