(() => {
  const REMOTE_ORIGIN = "https://cuberto.com";
  const tried = new WeakSet();

  const toRemoteUrl = (value) => {
    if (!value) return null;
    if (/^(data:|blob:|javascript:|mailto:|tel:)/i.test(value)) return null;
    if (/^https?:\/\//i.test(value)) return null;
    if (value.startsWith("//")) return `https:${value}`;

    const clean = value.startsWith("/") ? value : `/${value.replace(/^\.?\//, "")}`;
    return `${REMOTE_ORIGIN}${clean}`;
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
})();
