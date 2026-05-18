(() => {
  const REMOTE_ORIGIN = "https://cuberto.com";
  const tried = new WeakSet();

  const toRemoteUrl = (value) => {
    if (!value) return null;
    if (/^(data:|blob:|javascript:|mailto:|tel:)/i.test(value)) return null;
    if (/^https?:\/\//i.test(value)) return null;
    if (value.startsWith("//")) return `https:${value}`;

    try {
      const base = new URL(window.location.pathname, REMOTE_ORIGIN).href;
      return new URL(value, base).href;
    } catch (e) {
      const clean = value.startsWith("/") ? value : `/${value.replace(/^(\.\.\/|\.\/)+/, "")}`;
      return `${REMOTE_ORIGIN}${clean}`;
    }
  };

  const swapToRemote = (el, attr) => {
    if (!el || tried.has(el)) return;
    const current = el.getAttribute(attr);
    const remote = toRemoteUrl(current);
    if (!remote) return;

    tried.add(el);
    el.setAttribute(attr, remote);
    if (el.tagName === "VIDEO") {
      el.load();
    }
  };

  document.addEventListener(
    "error",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.tagName === "IMG" || target.tagName === "SOURCE") {
        swapToRemote(target, "src");
        return;
      }

      if (target.tagName === "VIDEO") {
        swapToRemote(target, "poster");
        const source = target.querySelector("source");
        if (source) {
          swapToRemote(source, "src");
        } else {
          swapToRemote(target, "src");
        }
      }
    },
    true
  );

  // Scroll Restoration Logic
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'auto';
  }

  window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('scrollPos_' + window.location.pathname, window.scrollY);
  });

  window.addEventListener('load', () => {
    const pos = sessionStorage.getItem('scrollPos_' + window.location.pathname);
    if (pos) {
      setTimeout(() => {
        window.scrollTo(0, parseInt(pos, 10));
      }, 100);
    }
  });

  // Force Full Page Reload for all valid links to bypass broken SPA router
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]:not([href^="#"]):not([href^="javascript:"]):not([href^="mailto:"]):not([href^="tel:"])');
    if (link && link.href) {
      e.preventDefault();
      e.stopPropagation();
      
      if (link.target === '_blank') {
        window.open(link.href, '_blank');
      } else {
        window.location.href = link.href;
      }
    }
  }, true);
})();
