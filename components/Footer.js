import BgLines from "@/components/BgLines";
import BookButton from "@/components/BookButton";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import { nav, site } from "@/lib/site";
import Link from "next/link";

const links = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "Behance", href: site.behance },
  { label: "ZonuLabs", href: site.zonulabs },
];

const Footer = () => (
  <footer className="main-footer rel z-1">
    <div className="footer-top-wrap bgc-black pt-100 pb-75">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 col-md-12">
            <div className="footer-widget widget_logo">
              <div className="footer-logo mb-20">
                <Logo />
              </div>
              <p>Helping you plan, build and launch a product of your own.</p>
            </div>
          </div>
          <div className="col-lg-5 col-md-7">
            <div className="footer-widget widget_nav_menu">
              <h6 className="footer-title">Quick Links</h6>
              <ul>
                {nav.slice(1).map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/about/#faqs">FAQs</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-5">
            <div className="footer-widget widget_contact_info">
              <h6 className="footer-title">Have an Idea?</h6>
              <ul className="mb-20">
                <li>
                  <Icon name="pin" /> {site.location}
                </li>
              </ul>
              <BookButton />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="footer-bottom pt-20 pb-5 rpt-25">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="copyright-text">
              <p>
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </p>
            </div>
          </div>
          <div className="col-lg-6 text-lg-end">
            <ul className="footer-bottom-nav">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a href="#top" className="scroll-top d-inline-block" aria-label="Back to top">
          <Icon name="arrow-up" />
        </a>
      </div>
      <BgLines />
    </div>
  </footer>
);

export default Footer;
