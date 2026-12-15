import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import Screenshot from "@/components/Screenshot";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import { projects } from "@/lib/content";
import Link from "next/link";

export const metadata = {
  title: "Services",
  description:
    "Web apps, AI tools, automation, websites, CRM and marketing, from the first idea to a live product.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Services" />
      <section className="what-i-do-area pt-25 rpt-0 pb-130 rpb-100 rel z-1">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-6">
              <div className="what-i-do-images rmb-55">
                <div className="first-image">
                  <Screenshot project={projects[0]} eager />
                </div>
                <div className="last-image">
                  <Screenshot project={projects[3]} eager />
                </div>
                <div className="icon first">
                  <Icon name="asterisk" />
                </div>
                <div className="icon last">
                  <Icon name="asterisk" />
                </div>
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="what-i-do-content">
                <div className="section-title mb-40">
                  <span className="sub-title mb-15">What I Do</span>
                  <h2>
                    The Product and <span>Everything Around It</span>
                  </h2>
                  <p>
                    I can help with the app itself, the website that explains
                    it, the automation behind it and the marketing that brings
                    people in.
                  </p>
                </div>
                <ul className="list-style-two pb-50">
                  <li>5+ years of experience</li>
                  <li>Hands-on with AI agents</li>
                  <li>Remote work with US and UK clients</li>
                </ul>
                <Link className="theme-btn" href="/projects/">
                  See the Projects <Icon name="angle-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <BgLines />
      </section>
      <Services className="bgc-black" />
      <Steps />
    </>
  );
}
