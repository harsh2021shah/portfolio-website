"use client";
import BookButton from "@/components/BookButton";
import Logo from "@/components/Logo";
import { nav } from "@/lib/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.slice(0, -1));

  return (
    <header className={`main-header menu-absolute ${sticky ? "fixed-header" : ""}`}>
      <div className="header-upper">
        <div className="container container-1620 clearfix">
          <div className="header-inner rel d-flex align-items-center">
            <div className="logo-outer">
              <div className="logo">
                <Logo />
              </div>
            </div>
            <div className="nav-outer clearfix mx-auto">
              <nav className="main-menu navbar-expand-lg" aria-label="Main">
                <div className="navbar-header">
                  <div className="mobile-logo my-15">
                    <Logo />
                  </div>
                  <button
                    type="button"
                    className="navbar-toggle"
                    aria-label="Menu"
                    aria-expanded={open}
                    aria-controls="main-menu"
                    onClick={() => setOpen(!open)}
                  >
                    <span className="icon-bar" />
                    <span className="icon-bar" />
                    <span className="icon-bar" />
                  </button>
                </div>
                <div
                  id="main-menu"
                  className={`navbar-collapse collapse clearfix ${open ? "show" : ""}`}
                >
                  <ul className="navigation clearfix" onClick={() => setOpen(false)}>
                    {nav.map(({ label, href }) => (
                      <li key={href} className={isCurrent(href) ? "current" : ""}>
                        <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}>
                          {label}
                        </Link>
                      </li>
                    ))}
                    <li className="d-lg-none">
                      <BookButton className="" />
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
            <div className="menu-btns d-none d-lg-block">
              <BookButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
