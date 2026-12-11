(() => {
  const bar = document.querySelector(".topbar");
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".navlinks");

  const setScrollState = () => {
    if (bar) bar.classList.toggle("scrolled", window.scrollY > 12);
  };
  setScrollState();
  window.addEventListener("scroll", setScrollState, { passive: true });

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".hero-photo,.about-photo").forEach((photo) => {
    const frame = photo.closest(".hero-core,.about-visual");
    const showPhoto = () => frame && frame.classList.add("has-photo");
    if (photo.complete) {
      if (photo.naturalWidth > 0) showPhoto();
      else photo.hidden = true;
    }
    photo.addEventListener("load", showPhoto);
    photo.addEventListener("error", () => { photo.hidden = true; });
  });
})();
