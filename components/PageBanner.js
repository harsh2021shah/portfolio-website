import BgLines from "@/components/BgLines";
import Link from "next/link";

const PageBanner = ({ title, parent }) => (
  <section className="page-banner-area pt-200 rpt-140 pb-100 rpb-60 rel z-1 text-center">
    <div className="container">
      <div className="banner-inner text-white">
        <h1 className="page-title">{title}</h1>
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb justify-content-center">
            <li className="breadcrumb-item">
              <Link href="/">Home</Link>
            </li>
            {parent && (
              <li className="breadcrumb-item">
                <Link href={parent.href}>{parent.label}</Link>
              </li>
            )}
            <li className="breadcrumb-item active" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <BgLines />
  </section>
);

export default PageBanner;
