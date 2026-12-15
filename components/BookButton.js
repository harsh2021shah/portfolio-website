import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import Link from "next/link";

// Opens Calendly once the link is set in lib/site.js, the contact page until then.
const BookButton = ({ className = "theme-btn", children = "Book a Call" }) => {
  const label = (
    <>
      {children} <Icon name="angle-right" />
    </>
  );
  return site.calendlyUrl ? (
    <a className={className} href={site.calendlyUrl} target="_blank" rel="noopener">
      {label}
    </a>
  ) : (
    <Link className={className} href="/contact/">
      {label}
    </Link>
  );
};

export default BookButton;
