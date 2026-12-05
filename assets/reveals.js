"use strict";

if ("IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.setAttribute("data-entered", "");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -5% 0px" });

  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}
