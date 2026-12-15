import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="error-area pt-185 rpt-130 pb-130 rpb-100 rel z-1 text-center">
      <div className="container">
        <div className="error-content">
          <div className="section-title mb-40">
            <h1>404</h1>
            <h2>This Page Can’t Be Found</h2>
          </div>
          <Link className="theme-btn" href="/">
            Go to Home Page <Icon name="angle-right" />
          </Link>
        </div>
      </div>
      <BgLines />
    </section>
  );
}
