import Icon from "@/components/Icon";
import { site } from "@/lib/site";
import Link from "next/link";

const Logo = () => (
  <Link href="/" className="logo-text" aria-label={`${site.name}, home`}>
    <Icon name="asterisk" /> {site.name}
  </Link>
);

export default Logo;
