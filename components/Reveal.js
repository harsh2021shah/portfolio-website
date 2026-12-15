"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Plays the theme's scroll animations. Only elements below the fold are hidden
// first, so the page stays readable without JavaScript.
const Reveal = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.replace("wow-wait", "wow-run");
        observer.unobserve(target);
      }
    });
    for (const el of document.querySelectorAll(".wow:not(.wow-run)")) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("wow-wait");
        observer.observe(el);
      }
    }
    return () => {
      observer.disconnect();
      document
        .querySelectorAll(".wow-wait")
        .forEach((el) => el.classList.remove("wow-wait"));
    };
  }, [pathname]);

  return null;
};

export default Reveal;
